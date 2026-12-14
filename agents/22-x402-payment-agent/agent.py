#!/usr/bin/env python3
"""x402 payment agent — call a pay-per-request API, and pay for it only when the server asks.

An x402 endpoint answers an unpaid request with HTTP 402 and a challenge describing what it wants paid. This agent
reads that challenge, picks a settlement option it can actually pay, signs an EIP-3009 transfer through the official
[`x402`](https://pypi.org/project/x402/) SDK, retries, and reports the settlement the SERVER returns.

Run the demo with no wallet, no network and no money:

    python3 agent.py --demo              # mock server: real 402 challenge, real parse, nothing paid
    python3 agent.py --demo --live       # the same flow against https://api.gentechlabs.net (no payment)

Pay for real (the key is loaded by a module YOU write, never by this file):

    X402_SIGNER_MODULE=mywallet python3 agent.py --pay https://api.gentechlabs.net/v1/market/price/ETH

WHAT THIS AGENT REFUSES TO DO, each rule the inverse of a documented failure:

  * It never calls a request "paid" just because it succeeded. A payment is reported only when the server returns a
    settlement response that decodes, says `success: true` as a boolean, and names a well-formed transaction hash.
  * It never turns a parse failure into "this endpoint is free". A malformed challenging header raises.
  * It never prints a dry run as if money moved. `--demo` says NOT PAID.
  * It never opens a key file and never reads a key from the environment.
"""
from __future__ import annotations

import argparse
import base64
import binascii
import json
import os
import re
import sys
from typing import Any

import requests

DEFAULT_BASE = os.environ.get("X402_BASE_URL", "https://api.gentechlabs.net")
TIMEOUT = 30
# A CAP, NOT A GUESS. Without one, any positive amount in a challenge gets paid — a hostile or buggy endpoint could ask
# for the moon. Default 1 USDC; raise it deliberately with X402_MAX_AMOUNT (minor units).
MAX_AMOUNT = int(os.environ.get("X402_MAX_AMOUNT", "1000000"))

# THE ONLY PAYMENT CAPABILITY THIS FILE HAS. ExactEvmScheme on Base is the single client it can construct, so the
# allowlist and the SDK configuration are both derived from this one map — a chain cannot be half-added.
SCHEME_FOR_NETWORK = {"eip155:8453": "exact"}
SUPPORTED_NETWORKS = tuple(SCHEME_FOR_NETWORK)
SUPPORTED_SCHEMES = ("exact",)

# Recognised assets (by contract address) and their decimals. An asset not listed here is shown in raw minor units
# with that said out loud, never silently divided by 10^6.
KNOWN_ASSETS = {
    ("eip155:8453", "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913"): (6, "USDC"),
}

_TX_RE = re.compile(r"^0x[0-9a-fA-F]{64}$")


# ── headers ──────────────────────────────────────────────────────────────────────────────────────────────────────
def _hdr(headers: dict[str, str], name: str) -> str | None:
    """Case-insensitive header lookup. HTTP header names are case-insensitive and a dict keeps the sender's casing."""
    lname = name.lower()
    for k, v in headers.items():
        if k.lower() == lname:
            return v
    return None


def parse_challenge(headers: dict[str, str]) -> dict[str, Any] | None:
    """Decode the `payment-required` header (x402 v2: base64 JSON).

    Returns None when the header is absent. Raises when it is PRESENT but unreadable — a parse failure must never
    read as "no payment needed".
    """
    raw = _hdr(headers, "payment-required") or _hdr(headers, "x-payment-required")
    if not raw:
        if _hdr(headers, "payment-required") is not None or _hdr(headers, "x-payment-required") is not None:
            raise ValueError("payment-required header present but EMPTY — refusing to read that as 'no payment'")
        return None
    try:
        dec = json.loads(base64.b64decode(raw + "=" * (-len(raw) % 4), validate=True).decode())
    except (ValueError, TypeError, binascii.Error) as e:
        raise ValueError(f"malformed payment-required header ({type(e).__name__}) — not treating this as free") from e
    if not isinstance(dec, dict):
        raise ValueError(f"payment-required decodes to {type(dec).__name__}, not an object")
    if not isinstance(dec.get("accepts"), list):
        raise ValueError("payment-required has no `accepts` list")
    bad = [i for i, a in enumerate(dec["accepts"]) if not isinstance(a, dict)]
    if bad:
        raise ValueError(f"accepts entries {bad} are not objects")
    return dec


def choose_accept(accepts: list[dict], prefer_network: str = "eip155:8453") -> dict | None:
    """Pick a settlement option we can ACTUALLY pay: the scheme registered FOR THAT NETWORK, plus a payTo and amount."""
    def ok(a: dict) -> bool:
        # The ASSET is checked too: the README says USDC, so paying anything else here would make that a lie.
        # Only a recognised asset on a supported network qualifies; anything else is `unpayable`.
        # "can ACTUALLY pay" means the fields are well-formed, not merely present: a POSITIVE integer minor-unit
        # amount (zero would be a free call reported as a settlement), a payTo that is a full address, and the
        # recognised asset on a supported network.
        amt = a.get("amount")
        try:
            # positive AND within the cap the caller set. `isdigit` also rejects floats/negatives.
            amt_ok = (isinstance(amt, (str, int)) and str(amt).strip().isdigit()
                      and 0 < int(amt) <= MAX_AMOUNT)
        except (TypeError, ValueError):
            amt_ok = False
        pay = a.get("payTo")
        pay_ok = isinstance(pay, str) and re.fullmatch(r"0x[0-9a-fA-F]{40}", pay.strip()) is not None
        net = a.get("network")
        if not isinstance(net, str):        # an array/object here raised TypeError on dict.get (Sourcery 2026-12-11)
            return False
        return (SCHEME_FOR_NETWORK.get(net) == a.get("scheme")
                and a.get("scheme") in SUPPORTED_SCHEMES
                and (net, str(a.get("asset", "")).lower()) in KNOWN_ASSETS
                and pay_ok
                and amt_ok)
    for a in accepts:
        if a.get("network") == prefer_network and ok(a):
            return a
    for a in accepts:
        if ok(a):
            return a
    return None


def describe_accept(a: dict) -> str:
    """One line for a settlement option. Decimals belong to the ASSET, so they come from the challenge, from a
    recognised asset, or are stated as unknown — never assumed."""
    raw = a.get("amount", "0")
    _extra = a.get("extra")
    extra = _extra if isinstance(_extra, dict) else {}     # a null/list here raised AttributeError (Sourcery)
    dec = extra.get("decimals")
    name = extra.get("name", "") or "minor units"
    known = KNOWN_ASSETS.get((a.get("network"), str(a.get("asset", "")).lower()))
    if known:
        # a KNOWN asset's decimals come from us, not from the challenge: a wrong `extra.decimals` would misstate the
        # price by orders of magnitude (Sourcery 2026-12-11)
        dec, name = known
    try:
        if isinstance(dec, int) and dec >= 0:
            from decimal import Decimal
            amount = f"{Decimal(int(raw)) / (Decimal(10) ** dec):.{dec}f}"
        else:
            amount, name = f"{raw} {name} (minor units, decimals not stated)", ""
    except (TypeError, ValueError):
        return (f"{a.get('network')} · UNREADABLE AMOUNT ({raw!r}) — this line is not a price → "
                f"payTo {a.get('payTo')}")
    return f"{a.get('network')} · {amount} {name} → payTo {a.get('payTo')}".replace("  ", " ")


# ── the decision about a paid response ──────────────────────────────────────────────────────────────────────────
def interpret_paid_response(status: int, headers: dict[str, str], body: str) -> dict[str, Any]:
    """What a response to a payment-attempted request actually means, as a pure function so it can be tested.

    `paid` requires ALL of: a 2xx status, a decodable settlement object, `success` that IS boolean true, and a
    transaction hash matching 0x + 64 hex. Anything else is `unverified`. A 200 with no settlement header is
    `unpriced` — a cache, a free tier or a misrouted request, none of which is a payment.
    """
    raw = _hdr(headers, "payment-response") or _hdr(headers, "x-payment-response")
    present = _hdr(headers, "payment-response") is not None or _hdr(headers, "x-payment-response") is not None
    if not (200 <= status < 300):
        # 4xx/5xx after a payment attempt is a failure; any 2xx is a success status and gets examined below.
        return {"outcome": "error", "status": status, "body": body, "detail": "request failed after payment attempt"}
    if not raw:
        if present:
            return {"outcome": "unverified", "status": status, "body": body,
                    "detail": "payment-response header present but EMPTY — cannot confirm a payment"}
        return {"outcome": "unpriced", "status": status, "body": body,
                "detail": f"{status} without a payment-response header — not a payment"}
    try:
        dec = json.loads(base64.b64decode(raw + "=" * (-len(raw) % 4), validate=True).decode())
    except (ValueError, TypeError, binascii.Error):
        return {"outcome": "unverified", "status": status, "body": body, "settlement_header": raw,
                "detail": "settlement header present but not decodable — cannot confirm a payment"}
    if not isinstance(dec, dict):
        return {"outcome": "unverified", "status": status, "body": body, "settlement_header": raw,
                "detail": f"settlement decodes to {type(dec).__name__}, not an object"}
    if dec.get("success") is not True:
        return {"outcome": "unverified", "status": status, "body": body, "settlement": dec,
                "detail": f"settlement success is {dec.get('success')!r}, not boolean true — NOT a payment"}
    tx = dec.get("transaction") or dec.get("txHash") or dec.get("tx_hash")
    if not isinstance(tx, str) or not _TX_RE.match(tx):
        return {"outcome": "unverified", "status": status, "body": body, "settlement": dec,
                "detail": f"settlement names no well-formed transaction hash ({tx!r})"}
    return {"outcome": "paid", "status": status, "body": body, "settlement": dec, "transaction": tx,
            "chain_verified": False,
            "detail": f"server reports success=true, tx {tx}. NOT chain-verified by this agent — check the receipt"}


def exit_code_for(outcome: str) -> int:
    """0 only for `paid` or a deliberate, labelled dry run (`not_paid`); 1 when no payment is evidenced; 2 usage."""
    if outcome in ("paid", "not_paid"):
        return 0
    return 2 if outcome == "usage" else 1


def _short(resp: Any, n: int = 300) -> str:
    """A capped read. `resp.text` buffers the WHOLE body first; slicing afterwards still lets a huge response exhaust
    memory, so read from the stream with a byte limit instead (Sourcery 2026-12-11)."""
    try:
        raw = resp.raw.read(n * 4, decode_content=True) if hasattr(resp, "raw") else b""
        if raw:
            return raw.decode("utf-8", "replace")[:n].replace("\n", " ")
        return (resp.text or "")[:n].replace("\n", " ")
    except Exception:                                            # noqa: BLE001
        return "(unreadable body)"


# ── the call ────────────────────────────────────────────────────────────────────────────────────────────────────
def _require_https(url: str) -> str | None:
    """A paid request over plain HTTP leaks the payment. Refuse, unless the caller opted out explicitly for a local
    test endpoint (X402_ALLOW_HTTP=1), and say so in the result."""
    if url.lower().startswith("https://"):
        return None
    if url.lower().startswith("http://") and os.environ.get("X402_ALLOW_HTTP") == "1":
        return None
    return f"refusing to pay over {url.split(':')[0]}:// — HTTPS is required (set X402_ALLOW_HTTP=1 for a local test)"


def call(url: str, signer: Any | None = None, transport: Any | None = None) -> dict[str, Any]:
    """GET url and report an OUTCOME, never a claim: paid | unverified | not_paid | unpayable | unpriced | error.

    `unpayable` is detected on the dry run, where the challenge is parsed. On the paid path the challenge goes to the
    SDK; nothing about that SDK's own failure behaviour is measured here — only that an exception surfaces as `error`
    and never as `paid`.
    """
    if transport is not None:
        # TEST SEAM: exercises the decision and refusal paths with no network and no spend. It bypasses the SDK.
        try:
            st, hdrs, body = transport(url, signer)
        except Exception as e:                                    # noqa: BLE001
            return {"outcome": "error", "status": 0, "body": "", "detail": f"transport raised {type(e).__name__}: {e}"}
        if signer is not None:
            return interpret_paid_response(st, hdrs, body)
        if st >= 400 and st != 402:
            return {"outcome": "error", "status": st, "body": body,
                    "detail": f"HTTP {st} — not 'no payment required'"}
        if st != 402:
            return {"outcome": "unpriced", "status": st, "body": body, "detail": "endpoint did not ask for payment"}
        ch = parse_challenge(hdrs)
        if ch is None:
            return {"outcome": "unpriced", "status": 402, "detail": "402 with no payment-required header"}
        a = choose_accept(ch.get("accepts", []))
        if a is None:
            return {"outcome": "unpayable", "status": 402, "detail": "no option this agent can pay"}
        return {"outcome": "not_paid", "status": 402, "challenge": ch, "would_pay": describe_accept(a),
                "detail": "DRY RUN — no payment was made"}

    if signer is None:
        try:
            r = requests.get(url, timeout=TIMEOUT, headers={"Accept": "application/json"})
        except Exception as e:                                    # noqa: BLE001
            return {"outcome": "error", "status": 0, "body": "", "detail": f"request failed: {type(e).__name__}: {e}"}
        if r.status_code >= 400 and r.status_code != 402:
            # A CLIENT ERROR IS NOT A PRICE (Sourcery 2026-12-11): 401/403/429 mean "you may not", not "this is free".
            return {"outcome": "error", "status": r.status_code, "body": _short(r),
                    "detail": f"HTTP {r.status_code} — this is NOT 'no payment required'"}
        if r.status_code != 402:
            return {"outcome": "unpriced", "status": r.status_code, "body": _short(r),
                    "detail": "endpoint answered without asking for payment"}
        ch = parse_challenge(dict(r.headers))
        if ch is None:
            return {"outcome": "unpriced", "status": 402, "detail": "402 with no payment-required header"}
        a = choose_accept(ch.get("accepts", []))
        if a is None:
            offered = ", ".join(x.get("network", "?") for x in ch.get("accepts", [])) or "none"
            return {"outcome": "unpayable", "status": 402,
                    "detail": f"endpoint offers {offered}; this agent pays only {', '.join(SUPPORTED_NETWORKS)}"}
        return {"outcome": "not_paid", "status": 402, "challenge": ch, "would_pay": describe_accept(a),
                "detail": "DRY RUN — no payment was made"}

    # THE PAID PATH MUST ENFORCE WHAT THE README PROMISES, AND MUST FAIL CLOSED (audited 2026-12-11 twice).
    #
    # The first version probed once, validated, then let the SDK fetch its OWN challenge and pay that — so a challenge
    # that changed between the two requests was never re-checked, and a non-402 probe skipped validation entirely.
    # Now: the probe GATES whether the SDK is invoked at all, and anything other than a 402 is refused rather than
    # assumed safe. It does NOT guarantee the option settled is the one validated — the SDK fetches its own challenge
    # inside its GET, so a server serving two different challenges could still be paid for the second. That residual
    # gap is named below rather than closed, because closing it needs an SDK hook this agent does not have.
    _insecure = _require_https(url)
    if _insecure:
        return {"outcome": "error", "status": 0, "body": "", "detail": _insecure}
    try:
        probe = requests.get(url, timeout=TIMEOUT, headers={"Accept": "application/json"})
    except Exception as e:                                        # noqa: BLE001
        return {"outcome": "error", "status": 0, "body": "", "detail": f"pre-payment probe failed: {type(e).__name__}: {e}"}
    # A REDIRECT IS A URL TOO (Sourcery 2026-12-11, re-checked 2026-12-14): the first version checked only the URL it
    # was handed, so an HTTPS endpoint that answered `302 → http://…` passed the guard and the payment went out in the
    # clear. Check where the probe actually LANDED, not where it started.
    if _require_https(probe.url or url):
        return {"outcome": "error", "status": probe.status_code, "body": _short(probe),
                "detail": f"probe ended on plain HTTP ({probe.url}) after a redirect — refusing to pay: "
                          f"the payment would be sent unencrypted"}
    if probe.status_code != 402:
        # A 5xx or 4xx probe is a FAILURE, not "free" (Sourcery 2026-12-11). Only a clean non-402 2xx means the
        # endpoint simply has nothing to charge for.
        if not (200 <= probe.status_code < 300):
            return {"outcome": "error", "status": probe.status_code, "body": _short(probe),
                    "detail": f"pre-payment probe returned HTTP {probe.status_code} — not 'no payment required'"}
        return {"outcome": "unpriced", "status": probe.status_code, "body": _short(probe),
                "detail": "endpoint did not ask for payment on the pre-payment probe — no payment attempted"}
    try:
        ch = parse_challenge(dict(probe.headers))
    except ValueError as e:
        # a malformed challenge on the PAID path must be a reported refusal, not a traceback (measured 2026-12-11)
        return {"outcome": "unverified", "status": 402, "body": _short(probe),
                "detail": f"unreadable challenge on the paid path — refusing to pay blind ({e})"}
    if ch is None:
        return {"outcome": "unverified", "status": 402,
                "detail": "402 without a readable challenge — refusing to pay blind"}
    chosen = choose_accept(ch.get("accepts", []))
    if chosen is None:
        return {"outcome": "unpayable", "status": 402,
                "detail": "no settlement option this agent will pay (scheme, network and asset are all checked)"}

    try:
        from x402 import x402ClientConfig, SchemeRegistration
        from x402.http.clients import wrapRequestsWithPaymentFromConfig
        from x402.mechanisms.evm.exact import ExactEvmScheme
        cfg = x402ClientConfig(schemes=[
            SchemeRegistration(network=net, client=ExactEvmScheme(signer=signer))
            for net, scheme in SCHEME_FOR_NETWORK.items() if scheme == "exact"
        ])
        sess = wrapRequestsWithPaymentFromConfig(requests.Session(), cfg)
        r = sess.get(url, timeout=TIMEOUT)
        # RESIDUAL GAP, STATED: the SDK fetches its own challenge inside `sess.get`, so if the server serves a
        # DIFFERENT challenge on that second request, this file cannot see it. What it can do is refuse to proceed
        # unless the response it receives is a well-formed settlement — which interpret_paid_response does below.
    except Exception as e:                                        # noqa: BLE001
        return {"outcome": "error", "status": 0, "body": "", "detail": f"paid request failed: {type(e).__name__}: {e}"}
    return interpret_paid_response(r.status_code, dict(r.headers), _short(r))


# ── demo: a mock server you can run with no wallet and no network ────────────────────────────────────────────────
def mock_server(**overrides: Any):
    """A callable transport that behaves like an x402 endpoint: 402 first, 200 with a settlement after "payment".

    An earlier submission of this agent was closed with the request: "We would consider a resubmission with real x402
    client code, a mock server, and honest output." This mock is that second item, and it doubles as the test harness.
    Nothing here touches a real network.
    """
    challenge = {"x402Version": 2, "resource": {"url": "https://example.invalid/v1/market/price/ETH"},
                 "accepts": [{"scheme": "exact", "network": "eip155:8453", "amount": "3000",
                              "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
                              "payTo": "0x0000000000000000000000000000000000000001",
                              "extra": {"name": "USD Coin", "decimals": 6}}]}
    challenge.update(overrides.get("challenge", {}))
    header = base64.b64encode(json.dumps(challenge).encode()).decode().rstrip("=")
    settle = {"network": "eip155:8453", "payer": "0x0000000000000000000000000000000000000002",
              "success": True, "transaction": "0x" + "12" * 32}
    settle.update(overrides.get("settlement", {}))
    settle_header = base64.b64encode(json.dumps(settle).encode()).decode().rstrip("=")

    def transport(url: str, signer: Any | None):
        if signer is None:
            return 402, {"payment-required": header}, '{"error":"payment required"}'
        return 200, {"payment-response": settle_header}, '{"symbol":"ETH","price":1234.56,"source":"mock"}'
    return transport


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Call an x402 pay-per-request API.")
    ap.add_argument("--demo", action="store_true", help="mock server: real 402 parsing, nothing paid")
    ap.add_argument("--live", action="store_true", help="with --demo: use the real gateway instead of the mock")
    ap.add_argument("--pay", metavar="URL", help="pay for real; needs X402_SIGNER_MODULE")
    a = ap.parse_args(argv)

    if a.pay:
        mod = os.environ.get("X402_SIGNER_MODULE", "")
        if not mod:
            print("X402_SIGNER_MODULE must name a python module exposing get_signer().")
            print("This agent never opens a key file and never reads a key from the environment.")
            return 2
        import importlib
        try:
            signer = importlib.import_module(mod).get_signer()
        except Exception as e:                                    # noqa: BLE001
            print(f"could not load a signer from {mod!r}: {type(e).__name__}: {e}")
            return 2
        if signer is None:
            # A caller asked to PAY and supplied no signer. Treating that as a dry run printed NOT PAID and exited 0,
            # which reads as "nothing to pay" rather than "you forgot your key" (Sourcery 2026-12-11).
            print(f"{mod!r}.get_signer() returned None — --pay cannot proceed without a signer")
            return 1
        res = call(a.pay, signer=signer)
    elif a.demo:
        url = DEFAULT_BASE + "/v1/market/price/ETH"
        res = call(url) if a.live else call(url, transport=mock_server())
    else:
        print(__doc__)
        return 0

    print(f"OUTCOME {res['outcome']} (http {res.get('status')})")
    if res.get("would_pay"):
        print(f"WOULD PAY {res['would_pay']}")
    if res.get("settlement"):
        print(f"SETTLEMENT {json.dumps(res['settlement'])}")
    if "chain_verified" in res:
        print(f"CHAIN   chain_verified={str(res['chain_verified']).lower()}")
    print(f"DETAIL  {res.get('detail', '')}")
    if res.get("body"):
        print(f"BODY    {res['body']}")
    return exit_code_for(res["outcome"])


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
