# Policy Q&A System

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Status: Active](https://img.shields.io/badge/Status-Active%20Development-blue.svg)]()
[![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933.svg)]()
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)]()

A source-grounded AI app for asking questions about UK public policy in plain English.

> [!WARNING]
> **Work in progress: for learning and local development only.**
> Do not deploy this publicly or rely on its answers. Known gaps include
> no authentication or rate limiting, incomplete ingestion and embeddings,
> unverified citations and confidence scores, and no automated tests.
> Always check official guidance on GOV.UK.
> Progress is tracked in [Issues](https://github.com/Srameshgitnow/policy-qa-system/issues).

> If you find this project useful, please support it:
>
> - ⭐ Star the repo on GitHub
> - 🍴 Fork it
> - 💬 Leave feedback in issues

## Problem statement

Public policy information is often scattered across multiple official sources, written in specialist language, and hard to navigate for non-experts. People often need answers to questions like:

- How do I qualify for a benefit?
- What documents do I need for a service?
- What are the actual rules behind a policy decision?

This project tackles that challenge by combining retrieval and AI to surface grounded answers with references to the source material.

## What it does

Policy Q&A is a RAG-style assistant for UK public policy questions. It can:

- search relevant government and policy source material
- retrieve the most relevant passages and documents
- answer questions in plain English
- show evidence and source references alongside each answer
- help users browse policy topics without losing the traceability of the original information

### Example questions

- "How do I apply for Child Benefit?"
- "What documents are required for a UK passport application?"
- "What are the key rules around Universal Credit?"
- "What support is available for families in the UK?"

## Key features

- Source-grounded answers using retrieval-augmented generation
- Clear UI for asking questions and exploring policy content
- Relevant document citations for trust and transparency
- Browseable policy data and document indexes
- Dockerized local setup for easy onboarding
- Open-source design with a transparent architecture

## Tech stack

| Layer | Stack |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| AI / Retrieval | LangChain, OpenAI + Claude-compatible LLM flow |
| Database | PostgreSQL + pgvector |
| Infrastructure | Docker, Docker Compose |

## Demo and screenshots

The app is designed for a simple, readable experience that makes policy research easier.

![Main app dashboard](docs/images/app-demo.png)
![Ask a question interface](docs/images/app-ask-question-demo.png)
![Browse policies view](docs/images/app-browse-policy-demo.png)
![Policy browsing details](docs/images/app-browse-policy-demo1.png)
![Additional policy search view](docs/images/app-browse-policy-demo2.png)

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the system design, request flow, and project structure.

## Project structure

```text
policy-qa-system/
├── README.md
├── ARCHITECTURE.md
├── LICENSE
├── .gitignore
├── docker-compose.yml
├── backend/
│   ├── src/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── docs/
│   └── images/
├── SEO.md
└── NOTICE.md
```

## Quick start

### Prerequisites

- Node.js 24+
- npm
- Docker and Docker Compose
- PostgreSQL with pgvector support, or the Dockerized Postgres service in this repo
- At least one AI provider key:
  - `CLAUDE_API_KEY` for Claude-backed generation
  - `OPENAI_API_KEY` for OpenAI embeddings if you want that path enabled

### 1) Clone the repository

```bash
git clone https://github.com/Srameshgitnow/policy-qa-system.git
cd policy-qa-system
```

### 2) Install dependencies

```bash
npm install
```

### 3) Configure environment variables

Create the local backend config file from the example:

```bash
cp backend/.env.example backend/.env
```

Then update `backend/.env` with your own local values:

```env
NODE_ENV=development
PORT=3000
OPENAI_API_KEY=your_openai_key_here
CLAUDE_API_KEY=your_claude_key_here
DATABASE_URL=postgresql://user:password@localhost:5432/policy_qa
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=policy_qa
DATABASE_USER=user
DATABASE_PASSWORD=password
LOG_LEVEL=info
```

> Keep `.env` local and never commit real credentials.

### 4) Start the database

```bash
docker compose up -d postgres
```

### 5) Start the app

```bash
npm run dev
```

This starts the backend and frontend together in local development mode.

### 6) Seed or ingest content

```bash
npm run seed:policies
```

If you want to populate the retrieval layer with additional documents:

```bash
npm run ingest:documents
```

Open the frontend in your browser and start asking policy questions.

## Why this project matters

This project is designed to make complex public information easier to understand, more transparent, and easier to search. It is a practical example of AI being used responsibly: answers are grounded in source material instead of relying on a black-box response.

## Independent project notice

This is an independent community project and is not affiliated with, endorsed by, sponsored by, or operated by the UK Government, GOV.UK, or any public authority. References to public agencies and websites are used only to identify information sources. Please verify current rules, deadlines, and official guidance before making real-world decisions.

## Contributing

Contributions are welcome. If you want to improve the retrieval flow, UX, documentation, ingestion pipeline, or evaluation quality, please open a focused issue or pull request with clear context and a small, well-scoped change.

## License

This project is licensed under the [MIT License](LICENSE).

## Security

Do not commit API keys, database credentials, or other private credentials. Use local `.env` files and keep them out of source control.

## Star this project

If you find this project useful, please:

- ⭐ Star the repo on GitHub
- 🍴 Fork it
- 💬 Leave feedback in issues

A star, fork, or issue comment is a small but meaningful signal of support and helps increase visibility for the project.

---

### Verified policy snapshot

The figures below are a current-source reference for 2026-27, not a transcript from a running application. The application should be used with retrieved, dated source records and live GOV.UK links shown beside each answer.

- **Source checked:** 26 November 2026
- [GOV.UK — Child Benefit: what you'll get](https://www.gov.uk/child-benefit/what-youll-get)
- Two children receive £27.05 a week for the eldest or only child and £17.90 a week for the additional child: £44.95 a week, or £2,337.40 a year on a 52-week basis.
- [GOV.UK — High Income Child Benefit Charge](https://www.gov.uk/child-benefit-tax-charge)
- The threshold is over £60,000 for tax years from 2024-25; it was over £50,000 for tax years up to and including 2023-24.

For passport questions, use [GOV.UK — what documents you need for a first adult passport](https://www.gov.uk/apply-first-adult-passport/what-documents-you-need-to-apply) rather than a generic document checklist. Requirements vary by birth, nationality and application circumstances. Supporting documents must be checked against the current application page before use.

> Policy figures and requirements change. A RAG answer is not a guarantee of accuracy: always verify dates and amounts against the cited official source before relying on them.
  
## Data sources and licensing

Source material is public sector information from the following GOV.UK pages that are currently seeded or documented in this repository:

- [Child Benefit: what you'll get](https://www.gov.uk/child-benefit/what-youll-get)
- [High Income Child Benefit Charge](https://www.gov.uk/child-benefit-tax-charge)
- [What documents you need for a first adult passport](https://www.gov.uk/apply-first-adult-passport/what-documents-you-need-to-apply)
- [Universal Credit](https://www.gov.uk/universal-credit)
- [Statutory Maternity Allowance](https://www.gov.uk/maternity-allowance)

Source material was checked or seeded on 29 November 2026, unless a dated record states otherwise. Before using time-sensitive answers, verify the amount or requirement on the current linked GOV.UK page.

Source material contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).

This repository's code is MIT licensed. The MIT licence does not apply to third-party source material, which keeps its original licence. This project does not use the Royal Arms or GOV.UK/departmental logos and is not affiliated with or endorsed by any government body.

The application stores submitted questions and feedback in its database. It is not designed to require personal data, and users should not enter names, addresses, financial details, passport numbers or other sensitive personal information.
