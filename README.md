# 🥊 TaskFlow Competitive Strategy Director

> **Autonomous Multi-Agent Competitive Intelligence & Sales Battlecard Generator**  
> Built at **Lyzr Agent Labs - Nagpur** using Lyzr Agent Studio, React (TypeScript), Tailwind CSS, and Vite.

---

## 🚀 Overview
Modern sales teams lose deals simply because they lack fast, up-to-date competitor insights. Researching competitor pricing, scraping feature sets, and aligning them with internal product positioning usually takes hours of manual work. 

**TaskFlow Competitive Strategy Director** solves this by leveraging an autonomous multi-agent swarm. By delegating tasks between a live web-scouting agent and an internal product expert, it generates comprehensive, structured sales battlecards and objection-handling scripts in seconds.

---

## 🛠️ Multi-Agent Architecture

Our system uses a **Manager-Worker Orchestration Model** built on Lyzr Agent Studio:

1. **👑 Competitive Strategy Director (Manager Agent):**  
   Receives user prompts (e.g., *"Build a battlecard against Asana"*), breaks down the task, and orchestrates the execution flow.
2. **🌐 Web Research Scout (Worker 1):**  
   Performs live web lookups to extract real-time competitor pricing, core features, and public market positioning.
3. **📄 TaskFlow Product Expert (Worker 2):**  
   Queries internal proprietary product knowledge bases (PDF RAG) to retrieve TaskFlow's exact features, tiering, and USPs ($15/seat/month, automated workflows, SOC-2 compliance).
4. **📊 Synthesis Engine:**  
   The Manager Agent merges external web data and internal product specs into a polished Markdown response featuring comparison tables and tailored sales scripts.

---

## 💻 Tech Stack

* **AI & Multi-Agent Orchestration:** Lyzr Agent Studio (v3 Inference & Graph API)
* **Frontend UI:** React, TypeScript, Tailwind CSS
* **Build Tool & Proxy:** Vite (configured for local API routing & CORS bypass)
* **Tools & Integration:** Composio Web Tools / Lyzr Knowledge Base RAG

---

## 📂 Project Structure

```text
taskflow-competitive-director/
├── src/
│   ├── CompetitiveDirector.tsx  # Main UI Component with chat interface & demo chips
│   ├── App.tsx                  # Root Application Component
│   └── main.tsx                 # React DOM Entry
├── vite.config.ts               # Vite dev server proxy configuration for Lyzr API
├── package.json                 # Dependencies & scripts
└── README.md                    # Project documentation