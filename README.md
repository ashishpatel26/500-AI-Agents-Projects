# 500+ AI Agent Projects & Use Cases

<div align="center">

<a href="https://trendshift.io/repositories/14410"><img src="https://trendshift.io/api/badge/trendshift/repositories/14410/daily" width="250" height="55" alt="Trendshift: #1 Repository of the Day"></a>

[![GitHub Stars](https://img.shields.io/github/stars/ashishpatel26/500-AI-Agents-Projects?style=for-the-badge&color=yellow)](https://github.com/ashishpatel26/500-AI-Agents-Projects/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/ashishpatel26/500-AI-Agents-Projects?style=for-the-badge&color=blue)](https://github.com/ashishpatel26/500-AI-Agents-Projects/network/members)
[![Contributors](https://img.shields.io/github/contributors/ashishpatel26/500-AI-Agents-Projects?style=for-the-badge&color=green)](https://github.com/ashishpatel26/500-AI-Agents-Projects/graphs/contributors)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=for-the-badge)](CONTRIBUTION.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-red?style=for-the-badge)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/ashishpatel26/500-AI-Agents-Projects?style=for-the-badge)](https://github.com/ashishpatel26/500-AI-Agents-Projects/commits/main)

**The most comprehensive collection of AI agent projects, use cases, and working implementations.**

[🚀 Quick Start](#-quick-start) • [🗺️ Browse Agents](#-browse-by-framework) • [🏭 By Industry](#-industry-use-cases) • [🤝 Contribute](#-contributing) • [📊 Frameworks Compared](#-framework-comparison)

</div>

---

<p align="center">
  <a href="#-industry-use-cases"><img src="images/ai-agent-use-cases.svg" width="100%" alt="Awesome AI agent use cases: animated poster of 24 industries, from healthcare and finance to DevOps and social media"></a>
</p>

## What is this?

A curated collection of **500+ AI agent projects** — production examples, tutorials, and working code spanning every major framework (LangGraph, CrewAI, AutoGen, Agno) and industry (Healthcare, Finance, Education, Cybersecurity, and more).

**Who it's for:**
- 🧑‍💻 **Developers** building their first or next AI agent
- 🔬 **Researchers** surveying the agent landscape
- 🏢 **Teams** evaluating frameworks for production use
- 🎓 **Students** learning agent architectures from real examples

---

## ⚡ Quick Start

Pick a framework and run an agent in under 5 minutes:

```bash
# Clone the repo
git clone https://github.com/ashishpatel26/500-AI-Agents-Projects.git
cd 500-AI-Agents-Projects

# Run any agent from the agents/ directory
cd agents/01-web-research-agent
pip install -r requirements.txt
cp .env.example .env        # add your API key
python agent.py
```

> All agents in `agents/` are self-contained with their own `requirements.txt` and `.env.example`. No monorepo setup needed.

---

## 🗺️ Navigation Guide

| I want to... | Go to |
|---|---|
| Run a working agent right now | [`agents/`](agents/) |
| Browse by AI framework | [Framework-wise Use Cases](#-browse-by-framework) |
| Browse by industry | [Industry Use Cases](#-industry-use-cases) |
| Find a business problem to solve | [Enterprise use case library](#-enterprise-use-case-library): 245 use cases in 25 industries |
| Understand which framework to use | [Framework Comparison](#-framework-comparison) |
| Add my own agent | [Contributing](CONTRIBUTION.md) |
| Learn with a course | [`crewai_mcp_course/`](crewai_mcp_course/) |
| Learn the concepts visually | [Agentic AI Visual Guide](https://github.com/ashishpatel26/agentic-ai-visual-guide): 128 topics, one picture each |

---

## 📊 Framework Comparison

Choosing a framework? Here's when to use each:

| Framework | Best For | Complexity | Multi-Agent | Streaming | Local LLM |
|---|---|---|---|---|---|
| **LangGraph** | Stateful workflows, RAG pipelines, complex graphs | ⭐⭐⭐ | ✅ | ✅ | ✅ |
| **CrewAI** | Role-based teams, business automation, rapid prototyping | ⭐⭐ | ✅ | ✅ | ✅ |
| **AutoGen** | Code generation, research, self-healing workflows | ⭐⭐⭐ | ✅ | ✅ | ✅ |
| **Agno** | Lightweight single agents, tool integration, fast iteration | ⭐ | ✅ | ✅ | ✅ |
| **LlamaIndex** | Document Q&A, enterprise RAG, data pipelines | ⭐⭐ | ⚠️ | ✅ | ✅ |

**Quick decision guide:**
- Just starting out → **Agno** or **CrewAI**
- Need stateful graphs + RAG → **LangGraph**
- Building code-writing / research agents → **AutoGen**
- Enterprise document pipelines → **LlamaIndex**

---

## 🏭 Industry Use Cases

Pick an industry to jump to its open-source projects, or open its enterprise use cases.

<table align="center">
  <tr>
    <td align="center" width="140"><a href="#industry-healthcare"><img src="images/industries/healthcare.svg" width="84" alt=""><br><b>Healthcare</b></a><br><a href="industries/healthcare-providers-payers.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-finance"><img src="images/industries/finance.svg" width="84" alt=""><br><b>Finance</b></a><br><a href="industries/banking-lending.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-education"><img src="images/industries/education.svg" width="84" alt=""><br><b>Education</b></a><br><a href="industries/education-research.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-customer-service"><img src="images/industries/customer-service.svg" width="84" alt=""><br><b>Customer Service</b></a></td>
    <td align="center" width="140"><a href="#industry-retail"><img src="images/industries/retail.svg" width="84" alt=""><br><b>Retail</b></a><br><a href="industries/retail-ecommerce.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-transportation"><img src="images/industries/transportation.svg" width="84" alt=""><br><b>Transportation</b></a><br><a href="industries/automotive-aerospace.md">10 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="140"><a href="#industry-manufacturing"><img src="images/industries/manufacturing.svg" width="84" alt=""><br><b>Manufacturing</b></a><br><a href="industries/manufacturing.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-real-estate"><img src="images/industries/real-estate.svg" width="84" alt=""><br><b>Real Estate</b></a><br><a href="industries/real-estate.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-agriculture"><img src="images/industries/agriculture.svg" width="84" alt=""><br><b>Agriculture</b></a><br><a href="industries/agriculture-food.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-energy"><img src="images/industries/energy.svg" width="84" alt=""><br><b>Energy</b></a><br><a href="industries/energy-utilities.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-entertainment"><img src="images/industries/entertainment.svg" width="84" alt=""><br><b>Entertainment</b></a><br><a href="industries/media-entertainment-gaming.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-legal"><img src="images/industries/legal.svg" width="84" alt=""><br><b>Legal</b></a><br><a href="industries/legal-compliance.md">10 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="140"><a href="#industry-human-resources"><img src="images/industries/human-resources.svg" width="84" alt=""><br><b>Human Resources</b></a><br><a href="industries/hr-workforce.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-hospitality"><img src="images/industries/hospitality.svg" width="84" alt=""><br><b>Hospitality</b></a><br><a href="industries/hospitality-travel.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-gaming"><img src="images/industries/gaming.svg" width="84" alt=""><br><b>Gaming</b></a><br><a href="industries/media-entertainment-gaming.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-cybersecurity"><img src="images/industries/cybersecurity.svg" width="84" alt=""><br><b>Cybersecurity</b></a><br><a href="industries/cybersecurity.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-e-commerce"><img src="images/industries/e-commerce.svg" width="84" alt=""><br><b>E-commerce</b></a><br><a href="industries/retail-ecommerce.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-supply-chain"><img src="images/industries/supply-chain.svg" width="84" alt=""><br><b>Supply Chain</b></a><br><a href="industries/logistics-supply-chain.md">10 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="140"><a href="#industry-software-development"><img src="images/industries/software-development.svg" width="84" alt=""><br><b>Software Development</b></a><br><a href="industries/software-devops.md">8 use cases</a></td>
    <td align="center" width="140"><a href="#industry-data-science"><img src="images/industries/data-science.svg" width="84" alt=""><br><b>Data Science</b></a></td>
    <td align="center" width="140"><a href="#industry-travel"><img src="images/industries/travel.svg" width="84" alt=""><br><b>Travel</b></a><br><a href="industries/hospitality-travel.md">10 use cases</a></td>
    <td align="center" width="140"><a href="#industry-construction"><img src="images/industries/construction.svg" width="84" alt=""><br><b>Construction</b></a><br><a href="industries/construction-engineering.md">9 use cases</a></td>
    <td align="center" width="140"><a href="#industry-devops"><img src="images/industries/devops.svg" width="84" alt=""><br><b>DevOps</b></a><br><a href="industries/software-devops.md">8 use cases</a></td>
    <td align="center" width="140"><a href="#industry-social-media"><img src="images/industries/social-media.svg" width="84" alt=""><br><b>Social Media</b></a></td>
  </tr>
</table>

<p align="center">
  <img src="images/industry-mind-map.svg" width="100%" alt="Animated mind map: what AI agents do in each of 24 industries, with an example project">
</p>

### 📚 Enterprise use case library

**245 real business problems in 25 industries** where AI agents fit. Open an industry to see its use cases. Each write-up covers today's workflow, the evidence, an agent design and any open-source project we found.

<details>
<summary><img src="images/industries/finance.svg" width="28" align="center" alt=""> <b>Accounting &amp; Tax</b>: 10 use cases</summary>

1. [Audit testing of journal entries and estimates](industries/accounting-tax.md#1-audit-testing-of-journal-entries-and-estimates)
1. [Pillar Two (GloBE) data collection and top-up tax computation](industries/accounting-tax.md#2-pillar-two-globe-data-collection-and-top-up-tax-computation)
1. [IRS notice triage and response preparation](industries/accounting-tax.md#3-irs-notice-triage-and-response-preparation)
1. [Month-end close and intercompany reconciliation](industries/accounting-tax.md#4-month-end-close-and-intercompany-reconciliation)
1. [US sales-tax exemption-certificate and nexus compliance](industries/accounting-tax.md#5-us-sales-tax-exemption-certificate-and-nexus-compliance)
1. [Accounts payable invoice exception handling (three-way match)](industries/accounting-tax.md#6-accounts-payable-invoice-exception-handling-three-way-match)
1. [Revenue-recognition contract review (ASC 606 / IFRS 15)](industries/accounting-tax.md#7-revenue-recognition-contract-review-asc-606--ifrs-15)
1. [Transfer pricing documentation (master file, local file, intercompany agreements)](industries/accounting-tax.md#8-transfer-pricing-documentation-master-file-local-file-intercompany-agreements)
1. [ESG / CSRD sustainability data assurance](industries/accounting-tax.md#9-esg--csrd-sustainability-data-assurance)
1. [SOX 404 control testing evidence collection](industries/accounting-tax.md#10-sox-404-control-testing-evidence-collection)

</details>

<details>
<summary><img src="images/industries/agriculture.svg" width="28" align="center" alt=""> <b>Agriculture &amp; Food</b>: 10 use cases</summary>

1. [Crop insurance claim adjustment and loss verification](industries/agriculture-food.md#1-crop-insurance-claim-adjustment-and-loss-verification)
1. [FSMA 204 traceability recordkeeping and trace-back](industries/agriculture-food.md#2-fsma-204-traceability-recordkeeping-and-trace-back)
1. [Pesticide-label-compliant scouting and treatment advisory](industries/agriculture-food.md#3-pesticide-label-compliant-scouting-and-treatment-advisory)
1. [Allergen and label compliance on formulation or ingredient change](industries/agriculture-food.md#4-allergen-and-label-compliance-on-formulation-or-ingredient-change)
1. [EU Deforestation Regulation due-diligence and plot geolocation verification](industries/agriculture-food.md#5-eu-deforestation-regulation-due-diligence-and-plot-geolocation-verification)
1. [FSVP importer supplier verification](industries/agriculture-food.md#6-fsvp-importer-supplier-verification)
1. [Organic certification review and inspection follow-up](industries/agriculture-food.md#7-organic-certification-review-and-inspection-follow-up)
1. [Environmental monitoring program (Listeria) corrective action](industries/agriculture-food.md#8-environmental-monitoring-program-listeria-corrective-action)
1. [Recall execution and effectiveness checks](industries/agriculture-food.md#9-recall-execution-and-effectiveness-checks)
1. [FDA Form 483 and warning-letter response drafting](industries/agriculture-food.md#10-fda-form-483-and-warning-letter-response-drafting)

</details>

<details>
<summary><img src="images/industries/transportation.svg" width="28" align="center" alt=""> <b>Automotive &amp; Aerospace</b>: 10 use cases</summary>

1. [Warranty claim analysis, fraud screening and supplier recovery](industries/automotive-aerospace.md#1-warranty-claim-analysis-fraud-screening-and-supplier-recovery)
1. [Recall root-cause investigation and Part 573 report drafting](industries/automotive-aerospace.md#2-recall-root-cause-investigation-and-part-573-report-drafting)
1. [Aircraft maintenance records (MRO) compliance review](industries/automotive-aerospace.md#3-aircraft-maintenance-records-mro-compliance-review)
1. [AS9100 nonconformance and MRB disposition support](industries/automotive-aerospace.md#4-as9100-nonconformance-and-mrb-disposition-support)
1. [Type-approval and homologation dossier assembly (EU 2018/858, UNECE)](industries/automotive-aerospace.md#5-type-approval-and-homologation-dossier-assembly-eu-2018858-unece)
1. [Supplier PPAP package review](industries/automotive-aerospace.md#6-supplier-ppap-package-review)
1. [Airworthiness directive and service bulletin applicability](industries/automotive-aerospace.md#7-airworthiness-directive-and-service-bulletin-applicability)
1. [First Article Inspection (AS9102) review](industries/automotive-aerospace.md#8-first-article-inspection-as9102-review)
1. [Parts traceability and suspect-unapproved-parts screening](industries/automotive-aerospace.md#9-parts-traceability-and-suspect-unapproved-parts-screening)
1. [Software certification evidence review (DO-178C traceability)](industries/automotive-aerospace.md#10-software-certification-evidence-review-do-178c-traceability)

</details>

<details>
<summary><img src="images/industries/finance.svg" width="28" align="center" alt=""> <b>Banking &amp; Lending</b>: 10 use cases</summary>

1. [AML transaction-monitoring alert investigation and SAR narrative drafting](industries/banking-lending.md#1-aml-transaction-monitoring-alert-investigation-and-sar-narrative-drafting)
1. [Sanctions screening alert disposition (name-match adjudication)](industries/banking-lending.md#2-sanctions-screening-alert-disposition-name-match-adjudication)
1. [Beneficial-ownership and KYC refresh for legal-entity customers](industries/banking-lending.md#3-beneficial-ownership-and-kyc-refresh-for-legal-entity-customers)
1. [Mortgage loan file underwriting and condition clearing](industries/banking-lending.md#4-mortgage-loan-file-underwriting-and-condition-clearing)
1. [Commercial credit memo and financial-spreading preparation](industries/banking-lending.md#5-commercial-credit-memo-and-financial-spreading-preparation)
1. [Loan covenant compliance monitoring](industries/banking-lending.md#6-loan-covenant-compliance-monitoring)
1. [Trade finance documentary-credit examination (letters of credit)](industries/banking-lending.md#7-trade-finance-documentary-credit-examination-letters-of-credit)
1. [Regulatory reporting data reconciliation and submission review (call report, FR Y-9C/Y-14)](industries/banking-lending.md#8-regulatory-reporting-data-reconciliation-and-submission-review-call-report-fr-y-9cy-14)
1. [Card and deposit dispute / chargeback handling (Reg E and Reg Z)](industries/banking-lending.md#9-card-and-deposit-dispute--chargeback-handling-reg-e-and-reg-z)
1. [Customer complaint triage and root-cause analysis (CFPB / UDAAP)](industries/banking-lending.md#10-customer-complaint-triage-and-root-cause-analysis-cfpb--udaap)

</details>

<details>
<summary><img src="images/industries/finance.svg" width="28" align="center" alt=""> <b>Capital Markets &amp; Asset Management</b>: 9 use cases</summary>

1. [Trade break and settlement-fail resolution](industries/capital-markets-asset-management.md#1-trade-break-and-settlement-fail-resolution)
1. [Fund NAV reconciliation and pricing-exception review](industries/capital-markets-asset-management.md#2-fund-nav-reconciliation-and-pricing-exception-review)
1. [Institutional counterparty and fund KYC onboarding](industries/capital-markets-asset-management.md#3-institutional-counterparty-and-fund-kyc-onboarding)
1. [Fund shareholder-report and prospectus compliance review](industries/capital-markets-asset-management.md#4-fund-shareholder-report-and-prospectus-compliance-review)
1. [Best-execution review and TCA exception analysis](industries/capital-markets-asset-management.md#5-best-execution-review-and-tca-exception-analysis)
1. [Trade and communications surveillance alert review](industries/capital-markets-asset-management.md#6-trade-and-communications-surveillance-alert-review)
1. [Transaction-reporting break remediation (EMIR REFIT / MiFIR)](industries/capital-markets-asset-management.md#7-transaction-reporting-break-remediation-emir-refit--mifir)
1. [Collateral and margin dispute resolution (UMR/VM)](industries/capital-markets-asset-management.md#8-collateral-and-margin-dispute-resolution-umrvm)
1. [Corporate actions event processing and entitlement checks](industries/capital-markets-asset-management.md#9-corporate-actions-event-processing-and-entitlement-checks)

</details>

<details>
<summary><img src="images/industries/construction.svg" width="28" align="center" alt=""> <b>Construction &amp; Engineering</b>: 9 use cases</summary>

1. [Building permit plan-check and resubmittal cycles](industries/construction-engineering.md#1-building-permit-plan-check-and-resubmittal-cycles)
1. [RFI and submittal triage across drawings, specs and contracts](industries/construction-engineering.md#2-rfi-and-submittal-triage-across-drawings-specs-and-contracts)
1. [Delay and entitlement analysis for construction claims](industries/construction-engineering.md#3-delay-and-entitlement-analysis-for-construction-claims)
1. [Site safety observation and incident triage](industries/construction-engineering.md#4-site-safety-observation-and-incident-triage)
1. [Quantity takeoff and bid estimate from drawings](industries/construction-engineering.md#5-quantity-takeoff-and-bid-estimate-from-drawings)
1. [Pay application and lien-waiver compliance review](industries/construction-engineering.md#6-pay-application-and-lien-waiver-compliance-review)
1. [Davis-Bacon certified payroll review](industries/construction-engineering.md#7-davis-bacon-certified-payroll-review)
1. [Change-order pricing and entitlement review](industries/construction-engineering.md#8-change-order-pricing-and-entitlement-review)
1. [Closeout, as-built and O&M documentation turnover](industries/construction-engineering.md#9-closeout-as-built-and-om-documentation-turnover)

</details>

<details>
<summary><img src="images/industries/cybersecurity.svg" width="28" align="center" alt=""> <b>Cybersecurity</b>: 10 use cases</summary>

1. [SOC alert triage and investigation](industries/cybersecurity.md#1-soc-alert-triage-and-investigation)
1. [Edge-device and exploited-CVE patch prioritisation](industries/cybersecurity.md#2-edge-device-and-exploited-cve-patch-prioritisation)
1. [Multi-regime regulatory incident reporting (DORA / NIS2 / SEC)](industries/cybersecurity.md#3-multi-regime-regulatory-incident-reporting-dora--nis2--sec)
1. [Detection engineering: threat intel to working SIEM rules](industries/cybersecurity.md#4-detection-engineering-threat-intel-to-working-siem-rules)
1. [SBOM/VEX exploitability triage](industries/cybersecurity.md#5-sbomvex-exploitability-triage)
1. [User-reported phishing triage](industries/cybersecurity.md#6-user-reported-phishing-triage)
1. [Cloud misconfiguration (CSPM) finding remediation](industries/cybersecurity.md#7-cloud-misconfiguration-cspm-finding-remediation)
1. [Access recertification (user entitlement reviews)](industries/cybersecurity.md#8-access-recertification-user-entitlement-reviews)
1. [Threat-intel-driven threat hunting](industries/cybersecurity.md#9-threat-intel-driven-threat-hunting)
1. [Customer security questionnaire and due-diligence response](industries/cybersecurity.md#10-customer-security-questionnaire-and-due-diligence-response)

</details>

<details>
<summary><img src="images/industries/education.svg" width="28" align="center" alt=""> <b>Education &amp; Research</b>: 10 use cases</summary>

1. [Systematic-review screening and data extraction](industries/education-research.md#1-systematic-review-screening-and-data-extraction)
1. [Research-integrity screening (paper mills, image/data manipulation)](industries/education-research.md#2-research-integrity-screening-paper-mills-imagedata-manipulation)
1. [Special-education IEP drafting and compliance tracking](industries/education-research.md#3-special-education-iep-drafting-and-compliance-tracking)
1. [Federal student-aid verification and improper-payment detection](industries/education-research.md#4-federal-student-aid-verification-and-improper-payment-detection)
1. [Grant peer-review logistics (reviewer matching, conflicts)](industries/education-research.md#5-grant-peer-review-logistics-reviewer-matching-conflicts)
1. [Transfer-credit evaluation and articulation](industries/education-research.md#6-transfer-credit-evaluation-and-articulation)
1. [Clery Act annual security report compilation](industries/education-research.md#7-clery-act-annual-security-report-compilation)
1. [IRB protocol pre-review and completeness checks](industries/education-research.md#8-irb-protocol-pre-review-and-completeness-checks)
1. [Sponsored-research proposal and post-award compliance checks](industries/education-research.md#9-sponsored-research-proposal-and-post-award-compliance-checks)
1. [Accreditation self-study evidence compilation](industries/education-research.md#10-accreditation-self-study-evidence-compilation)

</details>

<details>
<summary><img src="images/industries/energy.svg" width="28" align="center" alt=""> <b>Energy &amp; Utilities</b>: 10 use cases</summary>

1. [Generator interconnection study screening and queue management](industries/energy-utilities.md#1-generator-interconnection-study-screening-and-queue-management)
1. [NEPA environmental review drafting and consistency checking for energy infrastructure](industries/energy-utilities.md#2-nepa-environmental-review-drafting-and-consistency-checking-for-energy-infrastructure)
1. [Lead service line inventory resolution and replacement planning](industries/energy-utilities.md#3-lead-service-line-inventory-resolution-and-replacement-planning)
1. [Utility wildfire mitigation plan evidence assembly](industries/energy-utilities.md#4-utility-wildfire-mitigation-plan-evidence-assembly)
1. [NERC CIP compliance evidence collection and gap review](industries/energy-utilities.md#5-nerc-cip-compliance-evidence-collection-and-gap-review)
1. [Rate case filing support and regulatory data-request response](industries/energy-utilities.md#6-rate-case-filing-support-and-regulatory-data-request-response)
1. [Distributed energy resource (DER) interconnection application review](industries/energy-utilities.md#7-distributed-energy-resource-der-interconnection-application-review)
1. [Nuclear corrective action program condition-report screening](industries/energy-utilities.md#8-nuclear-corrective-action-program-condition-report-screening)
1. [Power plant emissions (CEMS) data validation and Part 75 quarterly reporting](industries/energy-utilities.md#9-power-plant-emissions-cems-data-validation-and-part-75-quarterly-reporting)
1. [Transmission and pipeline right-of-way permit and easement tracking](industries/energy-utilities.md#10-transmission-and-pipeline-right-of-way-permit-and-easement-tracking)

</details>

<details>
<summary><img src="images/industries/legal.svg" width="28" align="center" alt=""> <b>Government &amp; Public Safety</b>: 10 use cases</summary>

1. [FOIA / public-records request processing and redaction](industries/government-public-safety.md#1-foia--public-records-request-processing-and-redaction)
1. [SNAP eligibility casework and payment-error prevention](industries/government-public-safety.md#2-snap-eligibility-casework-and-payment-error-prevention)
1. [Unemployment-insurance fraud and improper-payment triage](industries/government-public-safety.md#3-unemployment-insurance-fraud-and-improper-payment-triage)
1. [NEPA environmental-review document preparation](industries/government-public-safety.md#4-nepa-environmental-review-document-preparation)
1. [VA disability claims evidence review](industries/government-public-safety.md#5-va-disability-claims-evidence-review)
1. [Body-worn-camera footage review and redaction for public-records release](industries/government-public-safety.md#6-body-worn-camera-footage-review-and-redaction-for-public-records-release)
1. [Rulemaking public-comment analysis](industries/government-public-safety.md#7-rulemaking-public-comment-analysis)
1. [Authorization-to-operate (RMF/FedRAMP) package preparation](industries/government-public-safety.md#8-authorization-to-operate-rmffedramp-package-preparation)
1. [Personnel-vetting investigation preparation](industries/government-public-safety.md#9-personnel-vetting-investigation-preparation)
1. [Medicaid renewal (ex parte) and procedural-denial prevention](industries/government-public-safety.md#10-medicaid-renewal-ex-parte-and-procedural-denial-prevention)

</details>

<details>
<summary><img src="images/industries/healthcare.svg" width="28" align="center" alt=""> <b>Healthcare Providers &amp; Payers</b>: 10 use cases</summary>

1. [Provider-side prior-authorization packet assembly and submission](industries/healthcare-providers-payers.md#1-provider-side-prior-authorization-packet-assembly-and-submission)
1. [Hospital claim-denial analysis and appeal drafting](industries/healthcare-providers-payers.md#2-hospital-claim-denial-analysis-and-appeal-drafting)
1. [Discharge medication reconciliation](industries/healthcare-providers-payers.md#3-discharge-medication-reconciliation)
1. [Payer utilization-management case review assist](industries/healthcare-providers-payers.md#4-payer-utilization-management-case-review-assist)
1. [Coding and clinical documentation integrity (CDI) audit](industries/healthcare-providers-payers.md#5-coding-and-clinical-documentation-integrity-cdi-audit)
1. [Provider credentialing and payer enrollment](industries/healthcare-providers-payers.md#6-provider-credentialing-and-payer-enrollment)
1. [Provider directory validation](industries/healthcare-providers-payers.md#7-provider-directory-validation)
1. [HEDIS / quality measure chart abstraction and gap closure](industries/healthcare-providers-payers.md#8-hedis--quality-measure-chart-abstraction-and-gap-closure)
1. [Claims payment integrity and pre-payment review](industries/healthcare-providers-payers.md#9-claims-payment-integrity-and-pre-payment-review)
1. [Medicare Advantage appeals and grievances case handling](industries/healthcare-providers-payers.md#10-medicare-advantage-appeals-and-grievances-case-handling)

</details>

<details>
<summary><img src="images/industries/hospitality.svg" width="28" align="center" alt=""> <b>Hospitality &amp; Travel</b>: 10 use cases</summary>

1. [Airline irregular operations (IROPS) passenger rebooking](industries/hospitality-travel.md#1-airline-irregular-operations-irops-passenger-rebooking)
1. [EU261/UK261 and DOT compensation claim adjudication](industries/hospitality-travel.md#2-eu261uk261-and-dot-compensation-claim-adjudication)
1. [Short-term rental registration compliance (EU 2024/1028)](industries/hospitality-travel.md#3-short-term-rental-registration-compliance-eu-20241028)
1. [Baggage irregularity tracing and claims (WorldTracer)](industries/hospitality-travel.md#4-baggage-irregularity-tracing-and-claims-worldtracer)
1. [BSP settlement and agency debit memo (ADM) dispute handling](industries/hospitality-travel.md#5-bsp-settlement-and-agency-debit-memo-adm-dispute-handling)
1. [Aviation emissions MRV (EU ETS / CORSIA)](industries/hospitality-travel.md#6-aviation-emissions-mrv-eu-ets--corsia)
1. [Multi-site food-safety compliance and inspection remediation](industries/hospitality-travel.md#7-multi-site-food-safety-compliance-and-inspection-remediation)
1. [Corporate travel policy compliance and expense reconciliation](industries/hospitality-travel.md#8-corporate-travel-policy-compliance-and-expense-reconciliation)
1. [OTA virtual-card chargeback and dispute response for hotels](industries/hospitality-travel.md#9-ota-virtual-card-chargeback-and-dispute-response-for-hotels)
1. [Border-system disruption planning (EU Entry/Exit System)](industries/hospitality-travel.md#10-border-system-disruption-planning-eu-entryexit-system)

</details>

<details>
<summary><img src="images/industries/human-resources.svg" width="28" align="center" alt=""> <b>HR &amp; Workforce</b>: 10 use cases</summary>

1. [Hiring-decision bias monitoring across the applicant funnel](industries/hr-workforce.md#1-hiring-decision-bias-monitoring-across-the-applicant-funnel)
1. [Automated employment decision tool (AEDT) compliance monitoring](industries/hr-workforce.md#2-automated-employment-decision-tool-aedt-compliance-monitoring)
1. [Public-sector time-to-hire orchestration](industries/hr-workforce.md#3-public-sector-time-to-hire-orchestration)
1. [Form I-9 audit and remediation](industries/hr-workforce.md#4-form-i-9-audit-and-remediation)
1. [Payroll and wage-and-hour error auditing](industries/hr-workforce.md#5-payroll-and-wage-and-hour-error-auditing)
1. [Pay-equity analysis and EU Pay Transparency reporting](industries/hr-workforce.md#6-pay-equity-analysis-and-eu-pay-transparency-reporting)
1. [Discrimination charge response and workplace investigation case management](industries/hr-workforce.md#7-discrimination-charge-response-and-workplace-investigation-case-management)
1. [OSHA injury recordkeeping and electronic submission](industries/hr-workforce.md#8-osha-injury-recordkeeping-and-electronic-submission)
1. [Worker-classification (contractor vs employee) review](industries/hr-workforce.md#9-worker-classification-contractor-vs-employee-review)
1. [Leave (FMLA) and ADA accommodation case administration](industries/hr-workforce.md#10-leave-fmla-and-ada-accommodation-case-administration)

</details>

<details>
<summary><img src="images/industries/cybersecurity.svg" width="28" align="center" alt=""> <b>Insurance</b>: 10 use cases</summary>

1. [Claims fraud (SIU) investigation support](industries/insurance.md#1-claims-fraud-siu-investigation-support)
1. [Claims first notice of loss (FNOL) intake and triage](industries/insurance.md#2-claims-first-notice-of-loss-fnol-intake-and-triage)
1. [Subrogation identification and recovery](industries/insurance.md#3-subrogation-identification-and-recovery)
1. [Reinsurance bordereaux preparation and reconciliation](industries/insurance.md#4-reinsurance-bordereaux-preparation-and-reconciliation)
1. [Commercial underwriting submission intake and triage](industries/insurance.md#5-commercial-underwriting-submission-intake-and-triage)
1. [Catastrophe claim surge handling](industries/insurance.md#6-catastrophe-claim-surge-handling)
1. [Bodily-injury claim demand-package review](industries/insurance.md#7-bodily-injury-claim-demand-package-review)
1. [Rate and form filing preparation (SERFF)](industries/insurance.md#8-rate-and-form-filing-preparation-serff)
1. [Commercial premium audit](industries/insurance.md#9-commercial-premium-audit)
1. [Coverage verification and reservation-of-rights drafting](industries/insurance.md#10-coverage-verification-and-reservation-of-rights-drafting)

</details>

<details>
<summary><img src="images/industries/legal.svg" width="28" align="center" alt=""> <b>Legal &amp; Compliance</b>: 10 use cases</summary>

1. [GDPR data subject access request (DSAR) fulfilment](industries/legal-compliance.md#1-gdpr-data-subject-access-request-dsar-fulfilment)
1. [Post-signature contract obligation tracking and value leakage](industries/legal-compliance.md#2-post-signature-contract-obligation-tracking-and-value-leakage)
1. [Privilege review in e-discovery](industries/legal-compliance.md#3-privilege-review-in-e-discovery)
1. [Regulatory change management and obligation mapping](industries/legal-compliance.md#4-regulatory-change-management-and-obligation-mapping)
1. [Third-party / vendor privacy and security due diligence (GDPR Art. 28, DORA)](industries/legal-compliance.md#5-third-party--vendor-privacy-and-security-due-diligence-gdpr-art-28-dora)
1. [Contract review against a negotiation playbook](industries/legal-compliance.md#6-contract-review-against-a-negotiation-playbook)
1. [Litigation hold issuance and preservation tracking](industries/legal-compliance.md#7-litigation-hold-issuance-and-preservation-tracking)
1. [Trademark and patent prosecution docketing and deadline management](industries/legal-compliance.md#8-trademark-and-patent-prosecution-docketing-and-deadline-management)
1. [Regulatory examination and subpoena response assembly](industries/legal-compliance.md#9-regulatory-examination-and-subpoena-response-assembly)
1. [Outside counsel invoice review against billing guidelines](industries/legal-compliance.md#10-outside-counsel-invoice-review-against-billing-guidelines)

</details>

<details>
<summary><img src="images/industries/supply-chain.svg" width="28" align="center" alt=""> <b>Logistics &amp; Supply Chain</b>: 10 use cases</summary>

1. [Customs tariff (HTS) classification for import entries](industries/logistics-supply-chain.md#1-customs-tariff-hts-classification-for-import-entries)
1. [Freight invoice audit and accessorial-charge dispute](industries/logistics-supply-chain.md#2-freight-invoice-audit-and-accessorial-charge-dispute)
1. [UFLPA supply-chain tracing for detained shipments](industries/logistics-supply-chain.md#3-uflpa-supply-chain-tracing-for-detained-shipments)
1. [Ocean demurrage and detention (D&D) invoice validation and dispute](industries/logistics-supply-chain.md#4-ocean-demurrage-and-detention-dd-invoice-validation-and-dispute)
1. [Freight cargo loss-and-damage claims handling](industries/logistics-supply-chain.md#5-freight-cargo-loss-and-damage-claims-handling)
1. [Importer Security Filing (ISF) and entry document reconciliation](industries/logistics-supply-chain.md#6-importer-security-filing-isf-and-entry-document-reconciliation)
1. [Restricted-party and export-control screening alert adjudication](industries/logistics-supply-chain.md#7-restricted-party-and-export-control-screening-alert-adjudication)
1. [Dangerous goods shipping-document compliance check](industries/logistics-supply-chain.md#8-dangerous-goods-shipping-document-compliance-check)
1. [Carrier onboarding and fraud vetting](industries/logistics-supply-chain.md#9-carrier-onboarding-and-fraud-vetting)
1. [Duty drawback claim preparation](industries/logistics-supply-chain.md#10-duty-drawback-claim-preparation)

</details>

<details>
<summary><img src="images/industries/manufacturing.svg" width="28" align="center" alt=""> <b>Manufacturing &amp; Industrial</b>: 10 use cases</summary>

1. [Maintenance troubleshooting and work-order drafting from manuals, CMMS history and sensor data](industries/manufacturing.md#1-maintenance-troubleshooting-and-work-order-drafting-from-manuals-cmms-history-and-sensor-data)
1. [CAPA investigation and effectiveness checks (regulated plants)](industries/manufacturing.md#2-capa-investigation-and-effectiveness-checks-regulated-plants)
1. [Supplier embedded-emissions data collection for EU CBAM declarations](industries/manufacturing.md#3-supplier-embedded-emissions-data-collection-for-eu-cbam-declarations)
1. [Electronic component obsolescence and last-time-buy decisions](industries/manufacturing.md#4-electronic-component-obsolescence-and-last-time-buy-decisions)
1. [Tariff classification (HS code) and origin determination](industries/manufacturing.md#5-tariff-classification-hs-code-and-origin-determination)
1. [Supplier corrective action (SCAR / 8D) review and escalation](industries/manufacturing.md#6-supplier-corrective-action-scar--8d-review-and-escalation)
1. [Product material compliance (REACH SVHC, RoHS, SCIP) across supplier declarations](industries/manufacturing.md#7-product-material-compliance-reach-svhc-rohs-scip-across-supplier-declarations)
1. [Engineering change order (ECO) impact analysis across BOM, inventory and compliance](industries/manufacturing.md#8-engineering-change-order-eco-impact-analysis-across-bom-inventory-and-compliance)
1. [Process safety management of change (MOC) and PHA action tracking](industries/manufacturing.md#9-process-safety-management-of-change-moc-and-pha-action-tracking)
1. [Environmental release reporting (TRI Form R / EPCRA) data assembly and QA](industries/manufacturing.md#10-environmental-release-reporting-tri-form-r--epcra-data-assembly-and-qa)

</details>

<details>
<summary><img src="images/industries/entertainment.svg" width="28" align="center" alt=""> <b>Media, Entertainment &amp; Gaming</b>: 10 use cases</summary>

1. [Music sync rights clearance](industries/media-entertainment-gaming.md#1-music-sync-rights-clearance)
1. [Royalty statement reconciliation and audit](industries/media-entertainment-gaming.md#2-royalty-statement-reconciliation-and-audit)
1. [DSA statements-of-reasons and moderation case handling](industries/media-entertainment-gaming.md#3-dsa-statements-of-reasons-and-moderation-case-handling)
1. [Online game harassment report triage](industries/media-entertainment-gaming.md#4-online-game-harassment-report-triage)
1. [Live-sports piracy detection and takedown](industries/media-entertainment-gaming.md#5-live-sports-piracy-detection-and-takedown)
1. [Subtitle and dubbing localization QC](industries/media-entertainment-gaming.md#6-subtitle-and-dubbing-localization-qc)
1. [Ad campaign delivery reconciliation and invoice dispute](industries/media-entertainment-gaming.md#7-ad-campaign-delivery-reconciliation-and-invoice-dispute)
1. [Guild residuals and production payment compliance](industries/media-entertainment-gaming.md#8-guild-residuals-and-production-payment-compliance)
1. [Online gambling AML and responsible-gambling interventions](industries/media-entertainment-gaming.md#9-online-gambling-aml-and-responsible-gambling-interventions)
1. [Accessibility compliance for video services (EAA)](industries/media-entertainment-gaming.md#10-accessibility-compliance-for-video-services-eaa)

</details>

<details>
<summary><img src="images/industries/human-resources.svg" width="28" align="center" alt=""> <b>Nonprofit &amp; Social Impact</b>: 10 use cases</summary>

1. [Legal-aid intake, triage and referral](industries/nonprofit.md#1-legal-aid-intake-triage-and-referral)
1. [Humanitarian needs assessment and appeal prioritization](industries/nonprofit.md#2-humanitarian-needs-assessment-and-appeal-prioritization)
1. [Homelessness coordinated entry and housing placement](industries/nonprofit.md#3-homelessness-coordinated-entry-and-housing-placement)
1. [Federal-grant compliance and Single Audit readiness](industries/nonprofit.md#4-federal-grant-compliance-and-single-audit-readiness)
1. [Funder reporting and outcomes consolidation](industries/nonprofit.md#5-funder-reporting-and-outcomes-consolidation)
1. [Cash-assistance registration, deduplication and payment reconciliation](industries/nonprofit.md#6-cash-assistance-registration-deduplication-and-payment-reconciliation)
1. [Form 990 preparation and multi-state charity registration](industries/nonprofit.md#7-form-990-preparation-and-multi-state-charity-registration)
1. [UK Gift Aid claim preparation and donor-declaration audit](industries/nonprofit.md#8-uk-gift-aid-claim-preparation-and-donor-declaration-audit)
1. [Partner and vendor due diligence with sanctions screening for international NGOs](industries/nonprofit.md#9-partner-and-vendor-due-diligence-with-sanctions-screening-for-international-ngos)
1. [Foundation cross-border grant due diligence (equivalency determination)](industries/nonprofit.md#10-foundation-cross-border-grant-due-diligence-equivalency-determination)

</details>

<details>
<summary><img src="images/industries/energy.svg" width="28" align="center" alt=""> <b>Oil, Gas &amp; Mining</b>: 10 use cases</summary>

1. [Methane leak detection (LDAR) and super-emitter response](industries/oil-gas-mining.md#1-methane-leak-detection-ldar-and-super-emitter-response)
1. [HSE incident investigation and trend analysis](industries/oil-gas-mining.md#2-hse-incident-investigation-and-trend-analysis)
1. [Well integrity review](industries/oil-gas-mining.md#3-well-integrity-review)
1. [Mineral reserve and resource reporting (S-K 1300 / JORC / NI 43-101)](industries/oil-gas-mining.md#4-mineral-reserve-and-resource-reporting-s-k-1300--jorc--ni-43-101)
1. [Drilling and mining permit application assembly](industries/oil-gas-mining.md#5-drilling-and-mining-permit-application-assembly)
1. [Environmental compliance monitoring and exceedance reporting](industries/oil-gas-mining.md#6-environmental-compliance-monitoring-and-exceedance-reporting)
1. [Royalty and production regulatory reporting reconciliation](industries/oil-gas-mining.md#7-royalty-and-production-regulatory-reporting-reconciliation)
1. [Pipeline integrity: in-line inspection anomaly dig prioritization](industries/oil-gas-mining.md#8-pipeline-integrity-in-line-inspection-anomaly-dig-prioritization)
1. [Process safety: management of change (MOC) and PHA review](industries/oil-gas-mining.md#9-process-safety-management-of-change-moc-and-pha-review)
1. [Orphan, idle well and asset-retirement obligation tracking](industries/oil-gas-mining.md#10-orphan-idle-well-and-asset-retirement-obligation-tracking)

</details>

<details>
<summary><img src="images/industries/healthcare.svg" width="28" align="center" alt=""> <b>Pharma, Biotech &amp; Life Sciences</b>: 10 use cases</summary>

1. [Pharmacovigilance adverse-event case intake and triage](industries/pharma-biotech.md#1-pharmacovigilance-adverse-event-case-intake-and-triage)
1. [Clinical-trial eligibility screening against free-text records](industries/pharma-biotech.md#2-clinical-trial-eligibility-screening-against-free-text-records)
1. [Regulatory submission (eCTD) assembly and consistency check](industries/pharma-biotech.md#3-regulatory-submission-ectd-assembly-and-consistency-check)
1. [Clinical trial site feasibility and selection](industries/pharma-biotech.md#4-clinical-trial-site-feasibility-and-selection)
1. [GxP deviation investigation and CAPA drafting](industries/pharma-biotech.md#5-gxp-deviation-investigation-and-capa-drafting)
1. [Safety literature surveillance](industries/pharma-biotech.md#6-safety-literature-surveillance)
1. [Clinical protocol authoring and amendment impact analysis](industries/pharma-biotech.md#7-clinical-protocol-authoring-and-amendment-impact-analysis)
1. [Clinical data review and query management](industries/pharma-biotech.md#8-clinical-data-review-and-query-management)
1. [Promotional material medical-legal-regulatory (MLR) review](industries/pharma-biotech.md#9-promotional-material-medical-legal-regulatory-mlr-review)
1. [Global regulatory change control and label variation tracking](industries/pharma-biotech.md#10-global-regulatory-change-control-and-label-variation-tracking)

</details>

<details>
<summary><img src="images/industries/real-estate.svg" width="28" align="center" alt=""> <b>Real Estate</b>: 10 use cases</summary>

1. [Commercial lease abstraction and lease-accounting data](industries/real-estate.md#1-commercial-lease-abstraction-and-lease-accounting-data)
1. [Closing wire-fraud and payoff verification](industries/real-estate.md#2-closing-wire-fraud-and-payoff-verification)
1. [Municipal building-permit plan review](industries/real-estate.md#3-municipal-building-permit-plan-review)
1. [Tenant screening accuracy and FCRA dispute handling](industries/real-estate.md#4-tenant-screening-accuracy-and-fcra-dispute-handling)
1. [Mortgage loan file assembly and condition clearing](industries/real-estate.md#5-mortgage-loan-file-assembly-and-condition-clearing)
1. [Title examination and curative-item tracking](industries/real-estate.md#6-title-examination-and-curative-item-tracking)
1. [Fair-housing compliance review of listings and ad campaigns](industries/real-estate.md#7-fair-housing-compliance-review-of-listings-and-ad-campaigns)
1. [Appraisal review and reconsideration-of-value handling](industries/real-estate.md#8-appraisal-review-and-reconsideration-of-value-handling)
1. [CRE rent-roll and T-12 underwriting plus covenant monitoring](industries/real-estate.md#9-cre-rent-roll-and-t-12-underwriting-plus-covenant-monitoring)
1. [Construction-loan draw package review](industries/real-estate.md#10-construction-loan-draw-package-review)

</details>

<details>
<summary><img src="images/industries/retail.svg" width="28" align="center" alt=""> <b>Retail &amp; E-commerce</b>: 10 use cases</summary>

1. [Returns processing and returns-fraud adjudication](industries/retail-ecommerce.md#1-returns-processing-and-returns-fraud-adjudication)
1. [Card-payment chargeback representment](industries/retail-ecommerce.md#2-card-payment-chargeback-representment)
1. [EU GPSR marketplace product-safety compliance](industries/retail-ecommerce.md#3-eu-gpsr-marketplace-product-safety-compliance)
1. [Store inventory shrink and record-accuracy investigation](industries/retail-ecommerce.md#4-store-inventory-shrink-and-record-accuracy-investigation)
1. [Counterfeit and IP notice-and-takedown handling for marketplaces](industries/retail-ecommerce.md#5-counterfeit-and-ip-notice-and-takedown-handling-for-marketplaces)
1. [Vendor deduction and OTIF fine dispute](industries/retail-ecommerce.md#6-vendor-deduction-and-otif-fine-dispute)
1. [Product recall execution and effectiveness tracking](industries/retail-ecommerce.md#7-product-recall-execution-and-effectiveness-tracking)
1. [High-volume seller verification (INFORM Consumers Act)](industries/retail-ecommerce.md#8-high-volume-seller-verification-inform-consumers-act)
1. [Product chemical-restriction and Prop 65 compliance](industries/retail-ecommerce.md#9-product-chemical-restriction-and-prop-65-compliance)
1. [FSMA 204 food traceability record assembly](industries/retail-ecommerce.md#10-fsma-204-food-traceability-record-assembly)

</details>

<details>
<summary><img src="images/industries/software-development.svg" width="28" align="center" alt=""> <b>Software Development &amp; DevOps</b>: 8 use cases</summary>

1. [Legacy COBOL/mainframe migration](industries/software-devops.md#1-legacy-cobolmainframe-migration)
1. [Incident root-cause analysis and postmortem drafting](industries/software-devops.md#2-incident-root-cause-analysis-and-postmortem-drafting)
1. [Vulnerable-dependency / CVE remediation pull requests across a repo estate](industries/software-devops.md#3-vulnerable-dependency--cve-remediation-pull-requests-across-a-repo-estate)
1. [Cloud cost (FinOps) anomaly investigation and rightsizing](industries/software-devops.md#4-cloud-cost-finops-anomaly-investigation-and-rightsizing)
1. [Language and framework upgrade migration (e.g. Java 8 to 17)](industries/software-devops.md#5-language-and-framework-upgrade-migration-eg-java-8-to-17)
1. [Change-request risk review and audit evidence assembly](industries/software-devops.md#6-change-request-risk-review-and-audit-evidence-assembly)
1. [Static-analysis (SAST) finding auto-remediation](industries/software-devops.md#7-static-analysis-sast-finding-auto-remediation)
1. [Policy-aware pull-request review at scale](industries/software-devops.md#8-policy-aware-pull-request-review-at-scale)

</details>

<details>
<summary><img src="images/industries/social-media.svg" width="28" align="center" alt=""> <b>Telecom &amp; Networks</b>: 9 use cases</summary>

1. [Network fault root-cause analysis from alarm storms](industries/telecom.md#1-network-fault-root-cause-analysis-from-alarm-storms)
1. [SIM-swap and port-out fraud authentication](industries/telecom.md#2-sim-swap-and-port-out-fraud-authentication)
1. [Telecom fraud and revenue-assurance investigation (IRSF, Wangiri, bypass)](industries/telecom.md#3-telecom-fraud-and-revenue-assurance-investigation-irsf-wangiri-bypass)
1. [Broadband availability map challenge adjudication](industries/telecom.md#4-broadband-availability-map-challenge-adjudication)
1. [Robocall mitigation filing and traceback response](industries/telecom.md#5-robocall-mitigation-filing-and-traceback-response)
1. [Legal-demand (subpoena and warrant) response processing](industries/telecom.md#6-legal-demand-subpoena-and-warrant-response-processing)
1. [Network change-request validation](industries/telecom.md#7-network-change-request-validation)
1. [Pole-attachment and make-ready application management](industries/telecom.md#8-pole-attachment-and-make-ready-application-management)
1. [Outage-reporting (NORS) determination and filing](industries/telecom.md#9-outage-reporting-nors-determination-and-filing)

</details>

Every write-up says whether its figures are verified. Where we could not confirm a number, we removed it and marked the entry "Unconfirmed". See [everything on one page](INDUSTRY_USECASES.md).

### 🧩 Open-source projects by industry

| Use Case | Industry | Description | Code |
|---|---|---|---|
| **HIA (Health Insights Agent)** | <a id="industry-healthcare"></a><img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Analyses medical reports and provides health insights | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/harshhh28/hia) |
| **AI Health Assistant** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Diagnoses and monitors diseases using patient data | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ahmadvh/AI-Agents-for-Medical-Diagnostics) |
| **MediSuite-AI-Agent** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Health Insurance | Automates hospital / insurance claiming workflow | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ahmedmansour5/MediSuite-Ai-Agent) |
| **Lina Egyptian Medical Chatbot** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Egyptian medical assistant chatbot | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/dina-khalid/Lina-Egyptian-Medical-Chatbot) |
| **MedRAX** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare (Radiology) | Medical reasoning agent for chest X-ray interpretation | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/bowang-lab/MedRAX) |
| **Automated Trading Bot** | <a id="industry-finance"></a><img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Automates stock trading with real-time market analysis | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/MingyuJ666/Stockagent) |
| **Agent Wallet SDK** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Non-custodial smart contract wallet SDK for AI agents with enforced spend limits | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/up2itnow0822/agent-wallet-sdk) |
| **TradingAgents** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Analyst, researcher and trader agents debate market views and decide trades | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/TauricResearch/TradingAgents) |
| **FinRobot** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Agent platform for equity research, financial analysis and report generation | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/AI4Finance-Foundation/FinRobot) |
| **ValueCell** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Community multi-agent platform for investment research and portfolio tasks | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ValueCell-ai/valuecell) |
| **AutoHedge** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Swarm of agents that research, size risk and execute trades as an autonomous hedge fund | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/The-Swarm-Corporation/AutoHedge) |
| **Harvey** | <img src="images/industries/finance.svg" width="40" alt=""><br>Sales | Autonomous sales agent that finds prospects, writes cold emails and runs campaigns | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ethanplusai/harvey) |
| **Virtual AI Tutor** | <a id="industry-education"></a><img src="images/industries/education.svg" width="40" alt=""><br>Education | Provides personalized education tailored to users | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/hqanhh/EduGPT) |
| **Academic Commercialization Agent** | <img src="images/industries/education.svg" width="40" alt=""><br>Technology Transfer | Turns research papers into cited commercialization and tech-transfer assessments | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/shuxiachai/academic-commercialization-agent) |
| **24/7 AI Chatbot** | <a id="industry-customer-service"></a><img src="images/industries/customer-service.svg" width="40" alt=""><br>Customer Service | Handles customer queries around the clock | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/NirDiamant/GenAI_Agents/blob/main/all_agents_tutorials/customer_support_agent_langgraph.ipynb) |
| **Product Recommendation Agent** | <a id="industry-retail"></a><img src="images/industries/retail.svg" width="40" alt=""><br>Retail | Suggests products based on user preferences and history | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/microsoft/RecAI) |
| **Commerce Agents** | <img src="images/industries/retail.svg" width="40" alt=""><br>Retail | Reference blueprints for shopping and merchant agents built with Claude | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/anthropics/commerce-agents) |
| **Self-Driving Delivery Agent** | <a id="industry-transportation"></a><img src="images/industries/transportation.svg" width="40" alt=""><br>Transportation | Optimizes routes and autonomously delivers packages | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/sled-group/driVLMe) |
| **Factory Process Monitoring Agent** | <a id="industry-manufacturing"></a><img src="images/industries/manufacturing.svg" width="40" alt=""><br>Manufacturing | Monitors production lines and ensures quality control | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/yuchenxia/llm4ias) |
| **Property Pricing Agent** | <a id="industry-real-estate"></a><img src="images/industries/real-estate.svg" width="40" alt=""><br>Real Estate | Analyzes market trends to determine property prices | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/AleksNeStu/ai-real-estate-assistant) |
| **Smart Farming Assistant** | <a id="industry-agriculture"></a><img src="images/industries/agriculture.svg" width="40" alt=""><br>Agriculture | Provides insights on crop health and yield predictions | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/mohammed97ashraf/LLM_Agri_Bot) |
| **Energy Demand Forecasting Agent** | <a id="industry-energy"></a><img src="images/industries/energy.svg" width="40" alt=""><br>Energy | Predicts energy usage to optimize grid management | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/yecchen/MIRAI) |
| **Content Personalization Agent** | <a id="industry-entertainment"></a><img src="images/industries/entertainment.svg" width="40" alt=""><br>Entertainment | Recommends personalized media based on preferences | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/crosleythomas/MirrorGPT) |
| **Legal Document Review Assistant** | <a id="industry-legal"></a><img src="images/industries/legal.svg" width="40" alt=""><br>Legal | Automates document review and highlights key clauses | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/firica/legalai) |
| **Recruitment Recommendation Agent** | <a id="industry-human-resources"></a><img src="images/industries/human-resources.svg" width="40" alt=""><br>Human Resources | Suggests best-fit candidates for job openings | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/sentient-engineering/jobber) |
| **NextRole (AI Career Assistant)** | <img src="images/industries/human-resources.svg" width="40" alt=""><br>Human Resources | Tailors a resume to a job description and generates interview prep plus a day-of battlecard via a multi-agent system | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/tam159/next-role) |
| **Virtual Travel Assistant** | <a id="industry-hospitality"></a><img src="images/industries/hospitality.svg" width="40" alt=""><br>Hospitality | Plans travel itineraries based on preferences | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/nirbar1985/ai-travel-agent) |
| **AI Game Companion Agent** | <a id="industry-gaming"></a><img src="images/industries/gaming.svg" width="40" alt=""><br>Gaming | Enhances player experience with real-time assistance | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/onjas-buidl/LLM-agent-game) |
| **Real-Time Threat Detection Agent** | <a id="industry-cybersecurity"></a><img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Identifies potential threats and mitigates attacks | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/NVISOsecurity/cyber-security-llm-agents) |
| **Vibe Hacking Agent** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Autonomous Multi-Agent Based Red Team Testing Service | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/PurpleAILAB/Decepticon) |
| **Agent Memory Guard** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Detects and blocks memory poisoning attacks (OWASP ASI06) in AI agent memory stores | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/OWASP/www-project-agent-memory-guard) |
| **PII Sanitization Agent** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Privacy/Compliance | Redacts PII (emails, phones, national IDs, bank accounts, API keys) from text before it reaches an LLM; fail-closed, multilingual, on-chain proof via TrustBoost | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/teodorofodocrispin-cmyk/TrustBoost-PII-Sanitizer) |
| **AiSOC** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Open-source SOC that fuses alerts and uses LLM agents to triage and investigate against MITRE ATT&CK | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/beenuar/AiSOC) |
| **Pentest Swarm AI** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Swarm of agents covering recon, classification, exploitation and reporting for penetration tests | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Armur-Ai/Pentest-Swarm-AI) |
| **Geo Sleuth** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Geolocation / OSINT | Finds where a photo was taken using map geometry, elevation skylines and satellite imagery | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Oldcircle/geo-sleuth) |
| **E-commerce Personal Shopper Agent** | <a id="industry-e-commerce"></a><img src="images/industries/e-commerce.svg" width="40" alt=""><br>E-commerce | Helps customers find products they'll love | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Hoanganhvu123/ShoppingGPT) |
| **Logistics Optimization Agent** | <a id="industry-supply-chain"></a><img src="images/industries/supply-chain.svg" width="40" alt=""><br>Supply Chain | Plans efficient delivery routes and manages inventory | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/microsoft/OptiGuide) |
| **Citadel** | <a id="industry-software-development"></a><img src="images/industries/software-development.svg" width="40" alt=""><br>Software Development | Orchestrates Claude Code agent fleets with lifecycle hooks, skills, campaign management, and postmortem-driven architecture | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/SethGammon/Citadel) |
| **Membase** | <img src="images/industries/software-development.svg" width="40" alt=""><br>Software Development | Memory layer for AI agents: one persistent memory shared across Claude, ChatGPT, Cursor and custom agents via MCP or Python/TS SDK | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/unibaseio/membase) |
| **AI Data Science Team** | <a id="industry-data-science"></a><img src="images/industries/data-science.svg" width="40" alt=""><br>Data Science | Agents that clean data, engineer features, build models and produce visualizations | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/business-science/ai-data-science-team) |
| **DeepAnalyze** | <img src="images/industries/data-science.svg" width="40" alt=""><br>Data Science | Agentic LLM that autonomously analyzes large datasets end to end | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ruc-datalab/DeepAnalyze) |
| **TimeCopilot** | <img src="images/industries/data-science.svg" width="40" alt=""><br>Forecasting | Agentic forecasting framework built on LLMs and time-series foundation models | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/TimeCopilot/timecopilot) |
| **Azure AI Travel Agents** | <a id="industry-travel"></a><img src="images/industries/travel.svg" width="40" alt=""><br>Travel | Enterprise sample of orchestrated MCP agents that plan trips | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Azure-Samples/azure-ai-travel-agents) |
| **LetsFG** | <img src="images/industries/travel.svg" width="40" alt=""><br>Travel | Agent-native flight and hotel search and booking through MCP, CLI and SDKs | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/LetsFG/LetsFG) |
| **OpenTakeoff** | <a id="industry-construction"></a><img src="images/industries/construction.svg" width="40" alt=""><br>Construction | PDF takeoff for construction and flooring that an AI agent drives over MCP | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Kentucky-ai/opentakeoff) |
| **OpenSRE** | <a id="industry-devops"></a><img src="images/industries/devops.svg" width="40" alt=""><br>DevOps | Agent that investigates incidents and improves CI/CD reliability | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Tracer-Cloud/opensre) |
| **Social Media Agent** | <a id="industry-social-media"></a><img src="images/industries/social-media.svg" width="40" alt=""><br>Social Media | Sources, curates and schedules posts with a human-in-the-loop approval step | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/langchain-ai/social-media-agent) |

---

## 🔧 Browse by Framework

### CrewAI

Role-based multi-agent framework. Great for business automation.

| Use Case | Industry | Description | GitHub |
|---|---|---|---|
| 📧 Email Auto Responder Flow | Communication | Automates email responses based on predefined criteria | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/email_auto_responder_flow) |
| 📝 Meeting Assistant Flow | Productivity | Organizes meetings, scheduling and agenda preparation | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/meeting_assistant_flow) |
| 🔄 Self Evaluation Loop Flow | Human Resources | Facilitates self-assessment for performance reviews | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/self_evaluation_loop_flow) |
| 📈 Lead Score Flow | Sales | Evaluates and scores potential leads to prioritize outreach | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/lead-score-flow) |
| 📊 Marketing Strategy Generator | Marketing | Develops marketing strategies by analyzing market trends | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/marketing_strategy) |
| 📝 Job Posting Generator | Recruitment | Creates job postings by analyzing job requirements | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/job-posting) |
| 🔄 Recruitment Workflow | Recruitment | Streamlines recruitment by automating hiring tasks | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/recruitment) |
| 🔍 Match Profile to Positions | Recruitment | Matches candidate profiles to suitable job positions | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/match_profile_to_positions) |
| 📸 Instagram Post Generator | Social Media | Generates and schedules Instagram posts automatically | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/instagram_post) |
| 🌐 Landing Page Generator | Web Development | Automates creation of landing pages for websites | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/landing_page_generator) |
| 🎮 Game Builder Crew | Game Development | Assists in game development by automating aspects of creation | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/game-builder-crew) |
| 💹 Stock Analysis Tool | Finance | Provides tools for analyzing stock market data | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/stock_analysis) |
| 🗺️ Trip Planner | Travel | Assists in planning trips with itineraries | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/trip_planner) |
| 🎁 Surprise Trip Planner | Travel | Plans surprise trips based on user preferences | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/surprise_trip) |
| 📚 Write a Book with Flows | Creative Writing | Assists authors with structured writing workflows | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/flows/write_a_book_with_flows) |
| 🎬 Screenplay Writer | Creative Writing | Aids in writing screenplays with templates and guidance | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/screenplay_writer) |
| ✅ Markdown Validator | Documentation | Validates Markdown files for proper formatting | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/markdown_validator) |
| 🧠 Meta Quest Knowledge | Knowledge Management | Manages Meta Quest knowledge for information retrieval | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/meta_quest_knowledge) |
| 🤖 NVIDIA Models Integration | AI Integration | Integrates NVIDIA AI models into workflows | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/integrations/nvidia_models) |
| 🗂️ Prep for a Meeting | Productivity | Prepares meeting materials and sets agendas | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/prep-for-a-meeting) |
| 🛠️ Starter Template | Development | Starter template for new CrewAI projects | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/crews/starter_template) |
| 🔗 CrewAI + LangGraph Integration | AI Integration | Integration between CrewAI and LangGraph | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/crewAIInc/crewAI-examples/tree/main/integrations/CrewAI-LangGraph) |

---

### AutoGen

Microsoft's framework for code generation, execution, and multi-agent research.

**Code Generation, Execution, and Debugging**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🤖 Automated Task Solving with Code Gen, Execution & Debugging | Software Development | Demonstrates automated task-solving by generating, executing, and debugging code | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_auto_feedback_from_code_execution) |
| 🧑‍💻 Code Generation and Q&A with Retrieval Augmented Agents | Software Development | Generates code and answers questions using retrieval-augmented methods | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_RetrieveChat) |
| 🧠 Code Generation and Q&A with Qdrant-based Retrieval | Software Development | Utilizes Qdrant for enhanced retrieval-augmented agent performance | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_RetrieveChat_qdrant) |

**Multi-Agent Collaboration**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🤝 Group Chat (3 members, 1 manager) | Collaboration | Demonstrates group task-solving via multi-agent collaboration | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat) |
| 📊 Data Visualization by Group Chat | Data Analysis | Uses multi-agent collaboration to create data visualizations | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_vis) |
| 🧩 Complex Task Solving by Group Chat (6 members) | Collaboration | Solves complex tasks collaboratively with a larger group | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_research) |
| 🧑‍💻 Task Solving with Coding & Planning Agents | Planning & Dev | Combines coding and planning agents for solving tasks | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_planning.ipynb) |
| 📐 Task Solving with Graph Transition Paths | Collaboration | Uses predefined transition paths in a graph for solving tasks | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/docs/notebooks/agentchat_groupchat_finite_state_machine) |
| 🧠 SocietyOfMindAgent Inner-Monologue | Cognitive Sciences | Simulates inner-monologue for problem-solving using group chats | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_society_of_mind) |
| 🔧 Group Chat with Custom Speaker Selection | Collaboration | Implements a custom function for speaker selection | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_customized) |

**Sequential Multi-Agent Chats**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🔄 Sequential Task-Solving (single initiating agent) | Workflow Automation | Automates sequential task-solving with a single initiating agent | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_multi_task_chats) |
| ⏳ Async Sequential Task-Solving | Workflow Automation | Handles asynchronous task-solving in a sequence of chats | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_multi_task_async_chats) |
| 🤝 Sequential Chats with Different Initiating Agents | Workflow Automation | Sequential task-solving with different agents initiating each chat | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchats_sequential_chats) |

**Nested Chats**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🧠 Solving Complex Tasks with Nested Chats | Problem Solving | Uses nested chats to solve hierarchical and complex problems | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nestedchat) |
| 🔄 Sequence of Nested Chats | Problem Solving | Demonstrates sequential task-solving using nested chats | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nested_sequential_chats) |
| 🏭 OptiGuide Supply Chain with Nested Chats | Supply Chain | Solves supply chain optimization using nested chats | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nestedchat_optiguide) |
| ♟️ Conversational Chess with Nested Chats | Gaming | Uses nested chats for playing conversational chess with tools | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_nested_chats_chess) |

**Tools**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🌐 Web Search: Solve Tasks Requiring Web Info | Information Retrieval | Searches the web to gather information for completing tasks | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_web_info.ipynb) |
| 🔧 Use Provided Tools as Functions | Tool Integration | Demonstrates how to use pre-provided tools as callable functions | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_function_call_currency_calculator) |
| 📚 RAG Group Chat | Collaboration | Enables group chat with Retrieval Augmented Generation | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_groupchat_RAG) |
| 🔊 Agent Chat with Whisper | Audio Processing | AI agent for transcription and translation using Whisper | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://microsoft.github.io/autogen/0.2/docs/notebooks/agentchat_video_transcript_translate_with_whisper) |
| 📊 SQL: Natural Language to SQL Query | Database Management | Converts natural language inputs into SQL queries | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_sql_spider.ipynb) |

**Multimodal Agents**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 🎨 Multimodal Agent with DALLE and GPT-4V | Multimedia AI | Combines DALLE and GPT-4V for multimodal agent communication | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_dalle_and_gpt4v.ipynb) |
| 🖌️ Multimodal Agent with Llava | Image Processing | Uses Llava for multimodal agent conversations | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_lmm_llava.ipynb) |
| 🖼️ Multimodal Agent with GPT-4V | Multimedia AI | Leverages GPT-4V for visual and conversational interactions | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_lmm_gpt-4v.ipynb) |

**Observability & Evaluation**

| Use Case | Industry | Description | Notebook |
|---|---|---|---|
| 📊 AgentEval: Multi-Agent Assessment System | Performance Evaluation | Evaluating LLM-based application utility | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agenteval_cq_math.ipynb) |
| 📊 Track LLM Calls and Errors using AgentOps | Monitoring & Analytics | Monitors LLM interactions, tool usage, and errors | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/agentchat_agentops.ipynb) |
| 🏗️ Auto Build Multi-agent System with AgentBuilder | AI Development | Automatically builds multi-agent systems | [![Notebook](https://img.shields.io/badge/View-Notebook-blue?logo=jupyter)](https://github.com/microsoft/autogen/blob/0.2/notebook/autobuild_basic.ipynb) |

---

### Agno

Lightweight, fast agent framework. Best for single-agent tools and rapid prototyping.

| Use Case | Industry | Description | Code |
|---|---|---|---|
| 🎓 Research Scholar Agent | Education / Research | Advanced academic searches, publication analysis, structured reports | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/agno-agi/agno/blob/main/cookbook/90_models/groq/research_agent_exa.py) |
| 🧠 Financial Reasoning Agent | Finance | Claude 3.5 Sonnet-based stock analysis with Yahoo Finance data | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/agno-agi/agno/blob/main/cookbook/10_reasoning/agents/finance_agent.py) |
| 🤔 DeepKnowledge | Research | Iterative search through knowledge base with deep reasoning | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/agno-agi/agno/blob/main/cookbook/90_models/groq/deep_knowledge.py) |
| 🏠 MCP Airbnb Agent | Hospitality | Search Airbnb listings with MCP and Llama 4 | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/agno-agi/agno/blob/main/cookbook/91_tools/mcp/airbnb.py) |
| 🌐 Parallel Search MCP Agent | Research | Web search and page extraction through Parallel MCP; no Parallel API key required (rate limited), model-provider key required | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/agno-agi/agno/blob/main/cookbook/91_tools/mcp/parallel.py) |

---

### LangGraph

State-machine framework for complex, stateful agent workflows and RAG pipelines.

| Use Case | Industry | Description | Code |
|---|---|---|---|
| 🤖 Chatbot Simulation Evaluation | AI / QA | Simulate user interactions to evaluate chatbot performance | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/chatbot-simulation-evaluation/agent-simulation-evaluation.ipynb) |
| 🧠 Information Gathering via Prompting | Research | LangGraph workflow using prompting to gather information | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/chatbots/information-gather-prompting.ipynb) |
| 🧠 Code Assistant with LangGraph | Software Development | Resilient code assistant with error checking and iterative refinement | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/code_assistant/langgraph_code_assistant.ipynb) |
| 🧑‍💼 Customer Support Agent | Customer Support | Graph-based agent for handling customer inquiries | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/customer-support/customer-support.ipynb) |
| 🔁 Extraction with Retries | Data Extraction | Retry mechanisms for robust data extraction | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/extraction/retries.ipynb) |
| 🧠 Hierarchical Agent Teams | Workflow Orchestration | Top-level supervisor delegates to specialized sub-agents | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/multi_agent/hierarchical_agent_teams.ipynb) |
| 🤝 Multi-Agent Collaboration | Workflow Orchestration | Multiple specialized agents working together on complex tasks | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/multi_agent/multi-agent-collaboration.ipynb) |
| 🧠 Plan-and-Execute Agent | Workflow Orchestration | Agent generates multi-step plan then executes sequentially | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/plan-and-execute/plan-and-execute.ipynb) |
| 🧠 SQL Agent | Database Interaction | Agent answers questions about SQL databases | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/tutorials/sql-agent.ipynb) |
| 🧠 Reflection Agent | Workflow Orchestration | Agent critiques and revises its own outputs | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/reflection/reflection.ipynb) |
| 🧠 Reflexion Agent | Workflow Orchestration | Agent reflects on actions for iterative improvement | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/reflexion/reflexion.ipynb) |
| 🧠 Adaptive RAG | Information Retrieval | Dynamic retrieval adjusting based on query complexity | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_adaptive_rag.ipynb) |
| 🤖 Agentic RAG | Intelligent Agents | Agent determines best retrieval strategy before generating response | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_agentic_rag.ipynb) |
| 🧠 Corrective RAG (CRAG) | Information Retrieval | Evaluates and refines retrieved documents before generation | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_crag.ipynb) |
| 🧠 Self-RAG | Information Retrieval | System reflects on responses and retrieves additional info if needed | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_self_rag.ipynb) |
| 🧠 Adaptive RAG (Local) | Information Retrieval | Adaptive RAG with local models for offline use | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_adaptive_rag_local.ipynb) |
| 🧠 Self-RAG (Local) | Information Retrieval | Self-RAG using local models and data sources | [![Python](https://img.shields.io/static/v1?label=AI+Agent+Code&message=Python&color=%23244cd1)](https://github.com/langchain-ai/langgraph/blob/main/examples/rag/langgraph_self_rag_local.ipynb) |

---

## 🤝 Contributing

Contributions are welcome! 🎉 This repo grows through community contributions.

**Ways to contribute:**
1. **Add a working agent** — create a folder in `agents/` with runnable code
2. **Add an external link** — add a row to the industry or framework tables
3. **Fix a broken link** — open an issue or PR
4. **Improve documentation** — fix typos, add context, improve examples

**To contribute:**
1. Fork the repository
2. Create a branch: `feat/agent-name` or `fix/description`
3. Add your changes following the [Contributing Guidelines](CONTRIBUTION.md)
4. Open a PR using the PR template

See [CONTRIBUTION.md](CONTRIBUTION.md) for full requirements (metadata.yaml, requirements.txt, etc.).

---

## Star History

[![Star History Chart](https://raw.githubusercontent.com/ashishpatel26/500-AI-Agents-Projects/star-chart/star-history.svg)](https://star-history.com/#ashishpatel26/500-AI-Agents-Projects&Date)

<sub>Updates automatically with each new star, using [`.github/workflows/star-history.yml`](.github/workflows/star-history.yml). Click the chart for the interactive version.</sub>

---

## 📜 License

This repository is licensed under the MIT License. See the [LICENSE](LICENSE) file for more information.

---

<div align="center">

**⭐ Star this repo if you find it useful — it helps others discover it!**

[Report Issue](https://github.com/ashishpatel26/500-AI-Agents-Projects/issues) • [Request Agent](https://github.com/ashishpatel26/500-AI-Agents-Projects/issues/new?template=feature_request.md) • [Contribute](CONTRIBUTION.md)

</div>
