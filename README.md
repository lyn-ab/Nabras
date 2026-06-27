# نبراس — Nabras

### *Turning market insights into opportunity.*

**Nabras** is a bilingual, AI-powered marketplace and market intelligence platform that combines a multi-agent AI system with community-driven data to help rural UAE entrepreneurs make smarter business decisions through supplier discovery, market insights, and personalized business guidance.
Built by **Team Cyberia** for **Challenge 3: The Data Gap for Local Entrepreneurs**.

> **The problem:** Rural business owners often make decisions without reliable data—they don't know where to buy cheapest, what customers actually need, or which support programs they qualify for.

> **Our solution:** Nabras transforms everyday marketplace activity into actionable insights, helping entrepreneurs reduce costs, discover opportunities, and grow with confidence.

---

## Key Features

### Home
* Personalized dashboard
* Sales tracker with revenue, cost & profit charts
* Live community statistics
* Quick access to all services

### Marketplace
* Browse stores and products
* Search by name or product
* Save favourite stores
* Contact suppliers directly

### Price Compare
* Compare prices across all stores
* Find the cheapest supplier instantly
* View market average prices

### Group Buy
* Pool orders with other businesses
* Unlock bulk discounts
* Reduce delivery costs

### Market Pulse
* Community demand dashboard
* Demand vs. supply analysis
* AI-generated market insights

### Nabras AI
* **Supplier Finder** – Finds real suppliers with delivery estimates and rankings, guided by an AI chatbot that helps you describe what you need and walks you through your options step by step
* **Business Health** – 12-question AI assessment with recommendations and opportunity analysis, supported by an AI chatbot that guides you through each question and explains your results with personalised recommendations
* **Business Advisor** – Recommends relevant UAE funding and government support programs with an AI chatbot that helps identify which programs suit your situation and advises on who to contact next

### Community
* Post business needs and offers
* Search community posts
* Every interaction improves Market Pulse

### Profile
* Buyer & supplier accounts
* Store management
* Product listings
* Saved stores & orders

---

## Built for Challenge 3

The challenge is a **data gap**, not simply a marketplace gap.

Nabras combines marketplace data, community activity, AI analysis, and price transparency to answer questions every entrepreneur asks:

* Where can I buy cheapest?
* What does my community actually need?
* What should I stock next?
* Which government programs can help me?
* How healthy is my business?

Instead of guessing, entrepreneurs make decisions backed by data.

---

## Bilingual by Design

Every screen supports both:

* 🇦🇪 Arabic (RTL)
* 🇬🇧 English (LTR)

Language can be switched instantly through a centralized translation system, making Nabras accessible to Arabic-first rural business owners while remaining easy for judges and wider audiences.

---

## Architecture

```text
User (Arabic RTL / English LTR)
            │
      Ionic + React
            │
    ┌───────┴────────┐
    │                │
localStorage    Claude API
 (offline)       (AI Agents)
```

The application works offline-first using `localStorage`. AI-powered features use Claude, while all core marketplace functionality remains fully usable even without an API key.

---

## Project Structure

```text
nabras/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .env.example
├── public/
└── src/
    ├── main.tsx
    ├── App.tsx
    └── theme/
```

> The project is intentionally organized within a single `App.tsx` for rapid collaborative development. Sections are clearly separated into i18n, storage, AI services, shared components, and individual screens.

---

## Run Locally

```bash
npm install

cp .env.example .env
# Add your Anthropic API key

npm run dev
# or
ionic serve

npm run build
```

> All marketplace features work without an API key. The key is only required for the live AI agents.

---

## AI Agents

All agents use **Claude Sonnet 4.6** and return structured JSON.

* **Supplier Finder** – Finds suppliers with delivery estimates and rankings, with a conversational AI chatbot to help you refine your search and compare options.
* **Business Health** – Scores six business dimensions and provides personalised recommendations, delivered through an AI chatbot that guides you through the assessment and explains each insight.
* **Business Advisor** – Suggests official UAE funding and support programs with verifiable links, supported by an AI chatbot that helps you understand which programs apply to your situation and who to speak to next.
* **Market Analyst** – Generates AI summaries for Market Pulse.

---

## Scalability

* Community-driven market intelligence
* Regional Group Buying
* Featured business listings
* Transaction fees on successful group purchases
* Easily expandable to new regions

---

## Tech Stack

* React + Ionic Framework
* TypeScript
* Recharts
* Anthropic Claude (Sonnet 4.6)
* localStorage (offline-first)
* Arabic & English i18n

---

**Team Cyberia**

*"Nabras" means **guiding light**—our goal is to illuminate the path for entrepreneurs by turning scattered information into clear, confident business decisions.*
