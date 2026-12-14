# x402 payment agent

Calls an API that charges per request. The endpoint answers an unpaid call with **HTTP 402** and a challenge
describing what it wants paid; this agent reads the challenge, chooses a settlement option on a chain and in an asset
it will pay for (Base + USDC), pays through the official [`x402`](https://pypi.org/project/x402/) client SDK, and
reports the settlement the **server** returns.

**One limit, stated plainly:** the SDK fetches its own challenge inside its request, so this agent can validate what
it *intends* to pay but cannot see the challenge the SDK finally settles. A server that served a different challenge on
the second request could be paid for something this file never validated. That is why the settlement response is
checked rather than taken on faith.

There is no model and no framework here. It is a payment client: plain HTTP, one dependency for signing.

## Quick start

**No wallet, no network, no money** — the whole 402 → parse → decide flow against a built-in mock server:

```bash
pip install -r requirements.txt
python3 agent.py --demo
```

```
OUTCOME not_paid (http 402)
WOULD PAY eip155:8453 · 0.003000 USDC → payTo 0x0000000000000000000000000000000000000001
DETAIL  DRY RUN — no payment was made
```

**Against a real gateway, still paying nothing** — `--live` swaps the mock for the real endpoint:

```bash
python3 agent.py --demo --live
```

```
OUTCOME not_paid (http 402)
WOULD PAY eip155:8453 · 0.003000 USDC → payTo 0x7ebff188f2Eba16518C02864589b1403a5d1296a
DETAIL  DRY RUN — no payment was made
```

## Paying for real

The signing key is supplied by a module **you** write. This folder never opens a key file and never reads a key from
the environment.

```python
# mywallet.py — your file, your key custody
from eth_account import Account
def get_signer():
    return Account.from_key(open("/path/to/keyfile").read().strip())
```

```bash
X402_SIGNER_MODULE=mywallet python3 agent.py --pay https://api.gentechlabs.net/v1/market/price/ETH
```

```
OUTCOME paid (http 200)
SETTLEMENT {"network": "eip155:8453", "payer": "0xc0A1f229a0CE65F576DC2fd885109cB3eEAf64a0", "success": true, "transaction": "0xa3fe23f2a36841185c026ba985061a54d4a57963b95a8f149e75b6806cb1d975"}
CHAIN   chain_verified=false
DETAIL  server reports success=true, tx 0xa3fe23f2a36841185c026ba985061a54d4a57963b95a8f149e75b6806cb1d975. NOT chain-verified by this agent — check the receipt
BODY    {"symbol":"ETH","price":1448.25,"source":"coingecko"}
```

That transcript is a **recorded run** from one real paid call, made 2026-12-11. It is shipped as this README block and
nothing else — there is no `captures/` file and no test fixture in this folder, because `CONTRIBUTION.md` allows exactly
five files here. So treat it as a dated record and check the transaction rather than taking the block on faith — the
`curl` below returns the real receipt. Checked 2026-12-14: `status: 0x1`, block `69031854`, to the USDC contract
`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`. It cannot be reproduced without spending money.

### What `paid` means

`paid` requires **all four** of: a **2xx** status, a decodable settlement object, `success` that is a **boolean** `true`, and
a transaction hash matching `0x` + 64 hex. This agent does **not** verify the receipt, the payer or the amount, and it
says so: `chain_verified=false`. Check the hash yourself:

```bash
curl -X POST https://mainnet.base.org -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"eth_getTransactionReceipt","params":["0xa3fe23f2a36841185c026ba985061a54d4a57963b95a8f149e75b6806cb1d975"]}'
```

## What it refuses to do

| the easy lie | what happens instead |
|---|---|
| call a 2xx response a successful payment | a 2xx without a settlement header is `unpriced` — a cache, a free tier or a misrouted call, not a payment |
| report "settled" after hashing a string | a payment needs a server settlement with a well-formed tx hash |
| read a malformed challenge as "this endpoint is free" | the dry run raises on a malformed or empty header; the paid path reports `unverified` and pays nothing |
| assume every asset has USDC's six decimals | decimals come from the challenge or a recognised asset, else the raw amount is shown and said to be raw |
| pay a chain or an asset it cannot | `unpayable`, decided before any signing happens |
| pay an amount that is zero, negative or unreadable | only a positive integer minor-unit amount is payable |
| pay over plain HTTP, including after a redirect | refused before anything is signed; `X402_ALLOW_HTTP=1` is the explicit opt-out for a local test endpoint |

## Requirements

- A chain the agent can sign for. The only scheme registered is **`exact` on Base** (`eip155:8453`); a challenge
  that offers nothing on Base is `unpayable`.
- An endpoint speaking **x402 v2** (a base64 JSON `payment-required` header).

## Files

| file | what |
|---|---|
| `agent.py` | the whole agent, including the mock server used by `--demo` |
| `requirements.txt` | pinned dependencies |
| `.env.example` | the environment variables, with placeholders and no key slot |
| `metadata.yaml` | catalogue metadata |

Exactly five files, as `CONTRIBUTION.md` requires.

**License.** MIT, under the repository root [`LICENSE`](../../LICENSE) — no licence file sits inside the folder because
the five-file rule leaves no room for one, and nothing here is under a different licence. The pinned dependencies are
Apache-2.0 (`requests` 2.34.2, `x402` 2.30.0) and MIT (`eth-account` 0.14.0), as published on PyPI.

## Runtime

Measured on a fresh clone, 2026-12-14, three runs, no network: median **0.62 s**, max 0.63 s (`--demo`, mock server).

| run | median | max |
|---|---|---|
| `--demo` (mock, offline) | **0.62 s** | 0.63 s |

That is a dated measurement, not a threshold any test enforces: this folder ships no test runner, because the five-file
rule leaves no room for one. Re-measure it yourself with `time python3 agent.py --demo` — a cold interpreter or a slow
box will move the number.
