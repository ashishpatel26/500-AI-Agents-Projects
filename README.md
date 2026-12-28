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
| Browse by industry | [Industry Use Cases](#-industry-use-cases): 245 use cases in 25 industries |
| Find an open-source agent project | [Open-source projects by industry](#-open-source-projects-by-industry) |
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

**245 real business problems in 25 industries** where AI agents fit. Click an industry to open its page. Each use case covers today's workflow, the evidence, an agent design and any open-source project we found.

<table align="center">
  <tr>
    <td align="center" width="176"><a href="industries/healthcare-providers-payers.md"><img src="images/industries/healthcare.svg" width="110" alt=""><br><b>Healthcare</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/pharma-biotech.md"><img src="images/industries/pharma.svg" width="110" alt=""><br><b>Pharma &amp; Biotech</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/insurance.md"><img src="images/industries/insurance.svg" width="110" alt=""><br><b>Insurance</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/banking-lending.md"><img src="images/industries/banking.svg" width="110" alt=""><br><b>Banking &amp; Lending</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/capital-markets-asset-management.md"><img src="images/industries/finance.svg" width="110" alt=""><br><b>Capital Markets</b><br>9 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="176"><a href="industries/accounting-tax.md"><img src="images/industries/accounting.svg" width="110" alt=""><br><b>Accounting &amp; Tax</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/legal-compliance.md"><img src="images/industries/legal.svg" width="110" alt=""><br><b>Legal &amp; Compliance</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/government-public-safety.md"><img src="images/industries/government.svg" width="110" alt=""><br><b>Government</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/education-research.md"><img src="images/industries/education.svg" width="110" alt=""><br><b>Education &amp; Research</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/nonprofit.md"><img src="images/industries/nonprofit.svg" width="110" alt=""><br><b>Nonprofit</b><br>10 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="176"><a href="industries/retail-ecommerce.md"><img src="images/industries/e-commerce.svg" width="110" alt=""><br><b>Retail &amp; E-commerce</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/logistics-supply-chain.md"><img src="images/industries/supply-chain.svg" width="110" alt=""><br><b>Logistics &amp; Supply Chain</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/manufacturing.md"><img src="images/industries/manufacturing.svg" width="110" alt=""><br><b>Manufacturing</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/automotive-aerospace.md"><img src="images/industries/automotive.svg" width="110" alt=""><br><b>Automotive &amp; Aerospace</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/construction-engineering.md"><img src="images/industries/construction.svg" width="110" alt=""><br><b>Construction</b><br>9 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="176"><a href="industries/real-estate.md"><img src="images/industries/real-estate.svg" width="110" alt=""><br><b>Real Estate</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/hospitality-travel.md"><img src="images/industries/hospitality.svg" width="110" alt=""><br><b>Hospitality &amp; Travel</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/media-entertainment-gaming.md"><img src="images/industries/entertainment.svg" width="110" alt=""><br><b>Media &amp; Gaming</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/agriculture-food.md"><img src="images/industries/agriculture.svg" width="110" alt=""><br><b>Agriculture &amp; Food</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/energy-utilities.md"><img src="images/industries/energy.svg" width="110" alt=""><br><b>Energy &amp; Utilities</b><br>10 use cases</a></td>
  </tr>
  <tr>
    <td align="center" width="176"><a href="industries/oil-gas-mining.md"><img src="images/industries/oil-gas.svg" width="110" alt=""><br><b>Oil, Gas &amp; Mining</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/telecom.md"><img src="images/industries/telecom.svg" width="110" alt=""><br><b>Telecom &amp; Networks</b><br>9 use cases</a></td>
    <td align="center" width="176"><a href="industries/software-devops.md"><img src="images/industries/devops.svg" width="110" alt=""><br><b>Software &amp; DevOps</b><br>8 use cases</a></td>
    <td align="center" width="176"><a href="industries/cybersecurity.md"><img src="images/industries/cybersecurity.svg" width="110" alt=""><br><b>Cybersecurity</b><br>10 use cases</a></td>
    <td align="center" width="176"><a href="industries/hr-workforce.md"><img src="images/industries/human-resources.svg" width="110" alt=""><br><b>HR &amp; Workforce</b><br>10 use cases</a></td>
  </tr>
</table>

Every use case says whether its figures are verified. Where we could not confirm a number, we removed it and marked the entry "Unconfirmed". See [everything on one page](INDUSTRY_USECASES.md).

<p align="center">
  <img src="images/industry-mind-map.svg" width="100%" alt="Animated mind map: what AI agents do in each of 24 industries, with an example project">
</p>

### 🧩 Open-source projects by industry

| Use Case | Industry | Description | Code |
|---|---|---|---|
| **HIA (Health Insights Agent)** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Analyses medical reports and provides health insights | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/harshhh28/hia) |
| **AI Health Assistant** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Diagnoses and monitors diseases using patient data | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ahmadvh/AI-Agents-for-Medical-Diagnostics) |
| **MediSuite-AI-Agent** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Health Insurance | Automates hospital / insurance claiming workflow | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ahmedmansour5/MediSuite-Ai-Agent) |
| **Lina Egyptian Medical Chatbot** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare | Egyptian medical assistant chatbot | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/dina-khalid/Lina-Egyptian-Medical-Chatbot) |
| **MedRAX** | <img src="images/industries/healthcare.svg" width="40" alt=""><br>Healthcare (Radiology) | Medical reasoning agent for chest X-ray interpretation | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/bowang-lab/MedRAX) |
| **Automated Trading Bot** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Automates stock trading with real-time market analysis | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/MingyuJ666/Stockagent) |
| **Agent Wallet SDK** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Non-custodial smart contract wallet SDK for AI agents with enforced spend limits | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/up2itnow0822/agent-wallet-sdk) |
| **TradingAgents** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Analyst, researcher and trader agents debate market views and decide trades | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/TauricResearch/TradingAgents) |
| **FinRobot** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Agent platform for equity research, financial analysis and report generation | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/AI4Finance-Foundation/FinRobot) |
| **ValueCell** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Community multi-agent platform for investment research and portfolio tasks | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ValueCell-ai/valuecell) |
| **AutoHedge** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | Swarm of agents that research, size risk and execute trades as an autonomous hedge fund | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/The-Swarm-Corporation/AutoHedge) |
| **OpenGrid MCP** | <img src="images/industries/finance.svg" width="40" alt=""><br>Finance | TypeScript and Python examples plus client configs for connecting AI agents to the hosted OpenGrid MCP server, for non-custodial automated trading across multi-chain crypto and stocks with free paper trading | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/aidenrichtwitter-glitch/solana-paper-trading-mcp) |
| **Harvey** | <img src="images/industries/finance.svg" width="40" alt=""><br>Sales | Autonomous sales agent that finds prospects, writes cold emails and runs campaigns | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ethanplusai/harvey) |
| **Virtual AI Tutor** | <img src="images/industries/education.svg" width="40" alt=""><br>Education | Provides personalized education tailored to users | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/hqanhh/EduGPT) |
| **Academic Commercialization Agent** | <img src="images/industries/education.svg" width="40" alt=""><br>Technology Transfer | Turns research papers into cited commercialization and tech-transfer assessments | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/shuxiachai/academic-commercialization-agent) |
| **24/7 AI Chatbot** | <img src="images/industries/customer-service.svg" width="40" alt=""><br>Customer Service | Handles customer queries around the clock | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/NirDiamant/GenAI_Agents/blob/main/all_agents_tutorials/customer_support_agent_langgraph.ipynb) |
| **Product Recommendation Agent** | <img src="images/industries/retail.svg" width="40" alt=""><br>Retail | Suggests products based on user preferences and history | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/microsoft/RecAI) |
| **Commerce Agents** | <img src="images/industries/retail.svg" width="40" alt=""><br>Retail | Reference blueprints for shopping and merchant agents built with Claude | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/anthropics/commerce-agents) |
| **Self-Driving Delivery Agent** | <img src="images/industries/transportation.svg" width="40" alt=""><br>Transportation | Optimizes routes and autonomously delivers packages | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/sled-group/driVLMe) |
| **Factory Process Monitoring Agent** | <img src="images/industries/manufacturing.svg" width="40" alt=""><br>Manufacturing | Monitors production lines and ensures quality control | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/yuchenxia/llm4ias) |
| **Property Pricing Agent** | <img src="images/industries/real-estate.svg" width="40" alt=""><br>Real Estate | Analyzes market trends to determine property prices | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/AleksNeStu/ai-real-estate-assistant) |
| **Smart Farming Assistant** | <img src="images/industries/agriculture.svg" width="40" alt=""><br>Agriculture | Provides insights on crop health and yield predictions | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/mohammed97ashraf/LLM_Agri_Bot) |
| **Energy Demand Forecasting Agent** | <img src="images/industries/energy.svg" width="40" alt=""><br>Energy | Predicts energy usage to optimize grid management | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/yecchen/MIRAI) |
| **Content Personalization Agent** | <img src="images/industries/entertainment.svg" width="40" alt=""><br>Entertainment | Recommends personalized media based on preferences | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/crosleythomas/MirrorGPT) |
| **Legal Document Review Assistant** | <img src="images/industries/legal.svg" width="40" alt=""><br>Legal | Automates document review and highlights key clauses | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/firica/legalai) |
| **Recruitment Recommendation Agent** | <img src="images/industries/human-resources.svg" width="40" alt=""><br>Human Resources | Suggests best-fit candidates for job openings | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/sentient-engineering/jobber) |
| **NextRole (AI Career Assistant)** | <img src="images/industries/human-resources.svg" width="40" alt=""><br>Human Resources | Tailors a resume to a job description and generates interview prep plus a day-of battlecard via a multi-agent system | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/tam159/next-role) |
| **Virtual Travel Assistant** | <img src="images/industries/hospitality.svg" width="40" alt=""><br>Hospitality | Plans travel itineraries based on preferences | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/nirbar1985/ai-travel-agent) |
| **AI Game Companion Agent** | <img src="images/industries/gaming.svg" width="40" alt=""><br>Gaming | Enhances player experience with real-time assistance | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/onjas-buidl/LLM-agent-game) |
| **Real-Time Threat Detection Agent** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Identifies potential threats and mitigates attacks | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/NVISOsecurity/cyber-security-llm-agents) |
| **Vibe Hacking Agent** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Autonomous Multi-Agent Based Red Team Testing Service | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/PurpleAILAB/Decepticon) |
| **Agent Memory Guard** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Detects and blocks memory poisoning attacks (OWASP ASI06) in AI agent memory stores | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/OWASP/www-project-agent-memory-guard) |
| **PII Sanitization Agent** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Privacy/Compliance | Redacts PII (emails, phones, national IDs, bank accounts, API keys) from text before it reaches an LLM; fail-closed, multilingual, on-chain proof via TrustBoost | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/teodorofodocrispin-cmyk/TrustBoost-PII-Sanitizer) |
| **AiSOC** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Open-source SOC that fuses alerts and uses LLM agents to triage and investigate against MITRE ATT&CK | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/beenuar/AiSOC) |
| **Pentest Swarm AI** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Cybersecurity | Swarm of agents covering recon, classification, exploitation and reporting for penetration tests | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Armur-Ai/Pentest-Swarm-AI) |
| **Geo Sleuth** | <img src="images/industries/cybersecurity.svg" width="40" alt=""><br>Geolocation / OSINT | Finds where a photo was taken using map geometry, elevation skylines and satellite imagery | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Oldcircle/geo-sleuth) |
| **E-commerce Personal Shopper Agent** | <img src="images/industries/e-commerce.svg" width="40" alt=""><br>E-commerce | Helps customers find products they'll love | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Hoanganhvu123/ShoppingGPT) |
| **Logistics Optimization Agent** | <img src="images/industries/supply-chain.svg" width="40" alt=""><br>Supply Chain | Plans efficient delivery routes and manages inventory | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/microsoft/OptiGuide) |
| **Citadel** | <img src="images/industries/software-development.svg" width="40" alt=""><br>Software Development | Orchestrates Claude Code agent fleets with lifecycle hooks, skills, campaign management, and postmortem-driven architecture | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/SethGammon/Citadel) |
| **Membase** | <img src="images/industries/software-development.svg" width="40" alt=""><br>Software Development | Memory layer for AI agents: one persistent memory shared across Claude, ChatGPT, Cursor and custom agents via MCP or Python/TS SDK | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/unibaseio/membase) |
| **AI Data Science Team** | <img src="images/industries/data-science.svg" width="40" alt=""><br>Data Science | Agents that clean data, engineer features, build models and produce visualizations | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/business-science/ai-data-science-team) |
| **DeepAnalyze** | <img src="images/industries/data-science.svg" width="40" alt=""><br>Data Science | Agentic LLM that autonomously analyzes large datasets end to end | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/ruc-datalab/DeepAnalyze) |
| **TimeCopilot** | <img src="images/industries/data-science.svg" width="40" alt=""><br>Forecasting | Agentic forecasting framework built on LLMs and time-series foundation models | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/TimeCopilot/timecopilot) |
| **Azure AI Travel Agents** | <img src="images/industries/travel.svg" width="40" alt=""><br>Travel | Enterprise sample of orchestrated MCP agents that plan trips | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Azure-Samples/azure-ai-travel-agents) |
| **LetsFG** | <img src="images/industries/travel.svg" width="40" alt=""><br>Travel | Agent-native flight and hotel search and booking through MCP, CLI and SDKs | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/LetsFG/LetsFG) |
| **OpenTakeoff** | <img src="images/industries/construction.svg" width="40" alt=""><br>Construction | PDF takeoff for construction and flooring that an AI agent drives over MCP | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Kentucky-ai/opentakeoff) |
| **OpenSRE** | <img src="images/industries/devops.svg" width="40" alt=""><br>DevOps | Agent that investigates incidents and improves CI/CD reliability | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/Tracer-Cloud/opensre) |
| **Social Media Agent** | <img src="images/industries/social-media.svg" width="40" alt=""><br>Social Media | Sources, curates and schedules posts with a human-in-the-loop approval step | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/langchain-ai/social-media-agent) |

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
