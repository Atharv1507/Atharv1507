<!-- Visuals are generated: edit scripts/build-svgs.mjs, then run `node scripts/build-svgs.mjs`. Each image has a light and a dark version. -->

<a href="https://atharvportfolio-nine.vercel.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg"><img src="./assets/hero-light.svg" width="100%" alt="Atharv Aggarwal, AI full-stack engineer in Bengaluru. I build LLM apps, AI agents and automation pipelines, and ship them to people who use them every day. Available for internships."></picture></a>

<p><a href="https://atharvportfolio-nine.vercel.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-portfolio-dark.svg"><img src="./assets/btn-portfolio-light.svg" height="40" alt="Portfolio"></picture></a>&nbsp;<a href="https://www.linkedin.com/in/atharv-aggarwal-180277379/"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-linkedin-dark.svg"><img src="./assets/btn-linkedin-light.svg" height="40" alt="LinkedIn"></picture></a>&nbsp;<a href="mailto:aggarwal.atharv15@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/btn-email-dark.svg"><img src="./assets/btn-email-light.svg" height="40" alt="Email"></picture></a></p>

<br>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/section-1-dark.svg"><img src="./assets/section-1-light.svg" width="100%" alt="01 Impact"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/impact-dark.svg"><img src="./assets/impact-light.svg" width="100%" alt="About 80% less manual processing time on regulatory research at NexAssure AI. 1,000+ people using an app I helped ship at Acecard. 200+ issues fixed across Go, React Native and web at Acecard. 1,000+ legal records scraped and structured. 20+ global regions in one LLM dashboard."></picture>

<br><br>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/section-2-dark.svg"><img src="./assets/section-2-light.svg" width="100%" alt="02 Experience"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/experience-dark.svg"><img src="./assets/experience-light.svg" width="100%" alt="Timeline: NexAssure AI, Full Stack AI Intern, April 2026 to now. Acecard, Software Development Engineer, June to July 2026. Side projects: RAG PDF Assistant in July, Drape AI and ClipBord in September."></picture>

<details>
<summary><b>NexAssure AI</b>&nbsp;&nbsp;Full Stack AI Intern&nbsp;&nbsp;<sub>Apr 2026 to now, remote</sub></summary>
<br>

- Built an AI-powered regulatory research dashboard (React, Vite, Supabase, Vercel) with LLM integration via OpenRouter, covering 20+ global regions.
- Designed a filter-driven query engine that turns LLM research into client-ready Excel reports by product category, domain and region. It cut manual processing time by about 80%.
- Wrote Python scrapers and extraction pipelines for legal portals, processing 1,000+ records.
- Built internal tools that automate repetitive work across teams. The platform is used daily across the company.

</details>

<details>
<summary><b>Acecard</b>&nbsp;&nbsp;Software Development Engineer&nbsp;&nbsp;<sub>Jun to Jul 2026, remote</sub></summary>
<br>

- Designed backend services and APIs in Go, and rebuilt core parts of the React Native app for performance and UX.
- Built and maintained the company website in Vite + React, improving load speed and maintainability.
- Diagnosed and resolved 200+ issues across backend, mobile and web.
- Owned features end to end, from requirements with the co-founders to deployment. The product is used by 1,000+ people worldwide.
- Onboarded Culture Circle as a client and tailored the product to their needs.

</details>

<details>
<summary><b>Education</b></summary>
<br>

- Scaler School of Technology, Bengaluru: B.Sc. Computer Science and AI, expected 2029
- BITS Pilani: B.Sc. Computer Science, expected 2028

</details>

<br>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/section-3-dark.svg"><img src="./assets/section-3-light.svg" width="100%" alt="03 How I build pipelines"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/pipeline-dark.svg"><img src="./assets/pipeline-light.svg" width="100%" alt="Pipeline at NexAssure AI: legal portal sources, Python scrapers, extraction of 1,000+ records, LLM research via OpenRouter, a query engine filtered by region and domain, and Excel reports for 20+ regions."></picture>

<br><br>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/section-4-dark.svg"><img src="./assets/section-4-light.svg" width="100%" alt="04 Selected work"></picture>
<a href="https://agentic-commerce-ruby.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-drape-dark.svg"><img src="./assets/card-drape-light.svg" width="50%" alt="Drape AI: shopping agents that negotiate size, colour and budget, with RAG on ChromaDB, Razorpay payments and code-level guardrails."></picture></a><a href="https://clipbord.in"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-clipbord-dark.svg"><img src="./assets/card-clipbord-light.svg" width="50%" alt="ClipBord: production e-commerce store with 25+ REST endpoints, JWT and role-based access control."></picture></a>
<a href="https://atharvportfolio-nine.vercel.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-rag-dark.svg"><img src="./assets/card-rag-light.svg" width="50%" alt="Conversational PDF Assistant: FAISS retrieval feeding GPT, with memory and inline citations."></picture></a><a href="https://knowledge-auditor.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/card-auditor-dark.svg"><img src="./assets/card-auditor-light.svg" width="50%" alt="Knowledge Auditor: Gemini files your saved links under the right project."></picture></a>

<details>
<summary><b>Inside Drape AI</b>&nbsp;&nbsp;<sub>architecture, zoomable</sub></summary>
<br>

```mermaid
%%{init: {'theme':'neutral'}}%%
flowchart LR
    U["Shopper<br/>React 19 + Vite"] -- "SSE stream" --> API["FastAPI"]
    API --> AG["AI agents<br/>LLM function calling"]
    AG <-- "semantic search" --> DB[("ChromaDB<br/>RAG catalogue")]
    AG -- "match size, colour, budget" --> PE["Deterministic<br/>pricing + discounts"]
    PE --> G{"Guardrails<br/>spend limit, live stock,<br/>idempotent payment"}
    G -- "pass" --> RZ["Razorpay<br/>order + payment link"]
    RZ -- "webhook settlement" --> API
    API -- "live updates" --> U
```

The model decides what to buy. Plain code decides whether it is allowed: prices, stock and payments never depend on model output.

</details>

<details>
<summary><b>More things I've built</b></summary>
<br>

| Project | What it is |
|---|---|
| [VaniLedger](https://github.com/Atharv1507/VaniLedger) | Voice-first ledger for Indian merchants, on mobile and WhatsApp |
| [bankim.online](https://bankim.online) | Product catalogue site for my mother's homegrown business |
| [Memory-Game](https://github.com/Atharv1507/Memory-Game) | Real-time multiplayer game on raw WebSockets (`ws`), no socket.io |
| [Java-shell](https://github.com/Atharv1507/Java-shell) | A command shell written in Java |
| [Gemini Voice Assistant](https://github.com/Atharv1507/Gemini-powered-Voice-Assistant) | Web voice assistant powered by Gemini 2.5 Flash |
| [Campus-Market](https://github.com/Atharv1507/Campus-Market) | Online marketplace for college students |

</details>

<br>

<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/section-5-dark.svg"><img src="./assets/section-5-light.svg" width="100%" alt="05 Stack"></picture>
<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/stack-dark.svg"><img src="./assets/stack-light.svg" width="100%" alt="Languages: Python, JavaScript, Go, Java, SQL. Frontend: React, React Native, Vite, Tailwind CSS. Backend: Node.js, Express, FastAPI, REST APIs, JWT and RBAC. AI and LLM: LangChain, LangGraph, multi-agent systems, function calling, RAG pipelines, FAISS, ChromaDB, OpenRouter. Data and infra: PostgreSQL, Supabase, MongoDB, Vercel, Render, Railway, Git."></picture>

<details>
<summary><b>How I write code</b></summary>
<br>

Most bugs come from skipped basics. By default I use bcrypt for passwords, helmet and CSRF guards, validation middleware, centralised error handling, JWT with role-based access, and idempotent payment checks. Strict MVC layers keep a codebase readable as it grows. I own what I ship, including the parts that break.

</details>

<br>

<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Atharv1507/Atharv1507/output/github-snake-dark.svg"><img src="https://raw.githubusercontent.com/Atharv1507/Atharv1507/output/github-snake.svg" width="100%" alt="Contribution graph animation"></picture>

<br><br>

<a href="mailto:aggarwal.atharv15@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="./assets/contact-dark.svg"><img src="./assets/contact-light.svg" width="100%" alt="Looking for an SDE or AI internship. Bengaluru in-office or hybrid, or remote. I can start immediately. aggarwal.atharv15@gmail.com"></picture></a>
