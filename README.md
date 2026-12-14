<!-- Animated header: assets/hero.svg (regenerate all visuals with: node scripts/build-svgs.mjs) -->
<p align="center">
  <a href="https://atharvportfolio-nine.vercel.app/">
    <img src="./assets/hero.svg" width="100%" alt="Atharv Aggarwal: AI-integrated full-stack developer building LLM apps, AI agents and automation pipelines. Open to SDE / AI internships in Bengaluru." />
  </a>
</p>

<p align="center">
  <a href="https://atharvportfolio-nine.vercel.app/"><img src="https://img.shields.io/badge/portfolio-visit-0368FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/atharv-aggarwal-180277379/"><img src="https://img.shields.io/badge/linkedin-connect-8D30FF?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="mailto:aggarwal.atharv15@gmail.com"><img src="https://img.shields.io/badge/email-say_hi-FF4FBA?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
  <img src="https://img.shields.io/badge/status-immediate_start-FF2B6E?style=for-the-badge" alt="Available for an immediate start" />
</p>

<p align="center">
  <a href="https://atharvportfolio-nine.vercel.app/">
    <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&duration=2600&pause=900&color=FF4FBA&center=true&vCenter=true&width=760&lines=Shipping+AI+products+used+daily+at+NexAssure+AI;Shipped+an+app+used+by+1%2C000%2B+people+at+Acecard;Building+multi-agent+systems+with+LLM+function+calling;Security-first+backends%3A+JWT%2C+RBAC%2C+CSRF%2C+idempotency;Looking+for+my+next+SDE+%2F+AI+internship" alt="Typing intro" />
  </a>
</p>

<p align="center">
  <a href="#-by-the-numbers">Numbers</a> ·
  <a href="#-where-ive-shipped">Experience</a> ·
  <a href="#-how-my-ai-pipelines-flow">Pipelines</a> ·
  <a href="#-featured-builds">Builds</a> ·
  <a href="#-toolbox">Toolbox</a> ·
  <a href="#-man-atharv">man atharv</a>
</p>

---

## ⚡ By the numbers

<p align="center">
  <img src="./assets/stats.svg" width="100%" alt="~80% less manual research time; 1,000+ people using software I shipped; 200+ issues fixed; 1,000+ legal records extracted; 20+ regions in one AI dashboard; 25+ REST endpoints with JWT and RBAC" />
</p>

## 🧭 Where I've shipped

<p align="center">
  <img src="./assets/timeline.svg" width="100%" alt="Timeline: NexAssure AI (Apr 2026 to now), Acecard (Jun to Jul 2026), RAG PDF Assistant (Jul), Drape AI and ClipBord (Sep)" />
</p>

<details open>
<summary><b>🟣 NexAssure AI</b> · Full Stack AI Intern · <i>Apr 2026 – present · remote</i></summary>
<br />

- Built an **AI-powered regulatory research dashboard** (React, Vite, Supabase, Vercel) with LLM integration via **OpenRouter**, covering **20+ global regions**
- Designed a filter-driven query engine that turns LLM research into **client-ready Excel reports** by product category, domain and region, cutting manual processing time by **~80%**
- Wrote **Python scrapers and extraction pipelines** for legal portals, processing **1,000+ records**
- Built internal tools that automate repetitive workflows. The platform is **used daily across the company**

</details>

<details>
<summary><b>🔵 Acecard</b> · Software Development Engineer · <i>Jun – Jul 2026 · remote</i></summary>
<br />

- Designed backend services and APIs in **Go**; rebuilt core parts of the **React Native** app for better performance and UX
- Built and maintained the company website in **Vite + React**, improving load speed and maintainability
- Diagnosed and resolved **200+ issues** across backend, mobile and web
- Owned features end to end, from requirements with the co-founders to deployment. The product is used by **1,000+ people worldwide**
- Onboarded **Culture Circle** as a client and tailored the product to their needs

</details>

<details>
<summary><b>🎓 Education</b></summary>
<br />

- **Scaler School of Technology**, Bengaluru: B.Sc. Computer Science & AI · *expected 2029*
- **BITS Pilani**: B.Sc. Computer Science · *expected 2028*

</details>

## 🛰️ How my AI pipelines flow

<p align="center">
  <img src="./assets/pipeline.svg" width="100%" alt="Pipeline: legal portals → Python scrapers → extraction of 1,000+ records → LLM research via OpenRouter → query engine → Excel reports for 20+ regions" />
</p>

## 🧪 Featured builds

<table>
  <tr>
    <td width="50%"><a href="https://agentic-commerce-ruby.vercel.app"><img src="./assets/card-drape.svg" width="100%" alt="Drape AI: multi-agent AI shopping with RAG and Razorpay" /></a></td>
    <td width="50%"><a href="https://clipbord.in"><img src="./assets/card-clipbord.svg" width="100%" alt="ClipBord: production e-commerce with 25+ REST endpoints, JWT and RBAC" /></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://atharvportfolio-nine.vercel.app/"><img src="./assets/card-rag.svg" width="100%" alt="Conversational PDF Assistant: FAISS + GPT RAG with citations" /></a></td>
    <td width="50%"><a href="https://knowledge-auditor.vercel.app"><img src="./assets/card-auditor.svg" width="100%" alt="Knowledge Auditor: Gemini-powered bookmark organiser" /></a></td>
  </tr>
</table>

<details>
<summary><b>🧠 Peek inside Drape AI</b> (click to expand the architecture; the diagram is zoomable)</summary>
<br />

```mermaid
flowchart LR
    U["🛍️ Shopper<br/>React 19 + Vite"] -- "SSE stream" --> API["⚡ FastAPI"]
    API --> AG["🤖 AI agents<br/>LLM function calling"]
    AG <-- "semantic search" --> DB[("ChromaDB<br/>RAG catalogue")]
    AG -- "match on budget · size · colour" --> PE["🧮 Deterministic<br/>pricing + discounts"]
    PE --> G{"🛡️ Guardrails<br/>spend limit · live stock<br/>idempotent payment"}
    G -- "pass" --> RZ["💳 Razorpay<br/>order + payment link"]
    RZ -- "webhook settlement" --> API
    API -- "live updates" --> U
```

The LLM decides *what* to buy; plain code decides *whether it's allowed*. Prices, stock and payments never depend on model output.

</details>

<details>
<summary><b>📦 More things I've built</b></summary>
<br />

| Project | What it is |
|---|---|
| [VaniLedger](https://github.com/Atharv1507/VaniLedger) | Voice-first ledger for Indian merchants, on mobile and WhatsApp |
| [bankim.online](https://bankim.online) | Product catalogue site for my mother's homegrown business |
| [Memory-Game](https://github.com/Atharv1507/Memory-Game) | Real-time multiplayer game on raw WebSockets (`ws`), no socket.io |
| [Java-shell](https://github.com/Atharv1507/Java-shell) | A command shell written in Java |
| [Gemini Voice Assistant](https://github.com/Atharv1507/Gemini-powered-Voice-Assistant) | Web voice assistant powered by Gemini 2.5 Flash |
| [Campus-Market](https://github.com/Atharv1507/Campus-Market) | Online marketplace for college students |

</details>

## 🛠️ Toolbox

<p align="center">
  <img src="https://skillicons.dev/icons?i=python,js,java,go,react,vite,tailwind,nodejs,express,fastapi,postgres,supabase,mongodb,vercel,git&perline=15" alt="Python, JavaScript, Java, Go, React, Vite, Tailwind, Node.js, Express, FastAPI, PostgreSQL, Supabase, MongoDB, Vercel, Git" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/LangChain-0368FF?style=flat-square&logo=langchain&logoColor=white" alt="LangChain" />
  <img src="https://img.shields.io/badge/LangGraph-0368FF?style=flat-square&logo=langgraph&logoColor=white" alt="LangGraph" />
  <img src="https://img.shields.io/badge/OpenAI_function_calling-8D30FF?style=flat-square&logo=openai&logoColor=white" alt="OpenAI function calling" />
  <img src="https://img.shields.io/badge/OpenRouter-8D30FF?style=flat-square" alt="OpenRouter" />
  <img src="https://img.shields.io/badge/RAG-FAISS_·_ChromaDB-FF4FBA?style=flat-square" alt="RAG with FAISS and ChromaDB" />
  <img src="https://img.shields.io/badge/multi--agent_systems-FF4FBA?style=flat-square" alt="Multi-agent systems" />
  <img src="https://img.shields.io/badge/React_Native-FF2B6E?style=flat-square&logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/Razorpay-FF2B6E?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
</p>

## 📟 man atharv

<details>
<summary><code>atharv --why-hire</code></summary>
<br />

I've shipped real software at two startups: an AI platform a company uses every day, and a product used by 1,000+ people. I'm still a student, but I work like an owner. I take accountability for what I ship and I'm here to learn fast.

</details>

<details>
<summary><code>atharv --code-style</code></summary>
<br />

The fundamentals that get skipped are the ones that break in production. By default I use **bcrypt** for passwords, **helmet** and **CSRF** guards, validation middleware, centralised error handling, **JWT + RBAC**, and **idempotent** payment checks. Strict MVC layering keeps a codebase readable as it grows.

</details>

<details>
<summary><code>atharv --looking-for</code></summary>
<br />

**SDE intern · AI/LLM engineer intern · full-stack intern** on AI-integrated products.
📍 Bengaluru (in-office or hybrid) or remote · 🚀 immediate start

</details>

<details>
<summary><code>atharv --offline</code></summary>
<br />

<kbd>🏋️ lifting</kbd> <kbd>🎸 guitar · indie pop</kbd> <kbd>🎮 PS5</kbd>

</details>

## 📈 Activity

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Atharv1507/Atharv1507/output/github-snake-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Atharv1507/Atharv1507/output/github-snake.svg" />
    <img src="https://raw.githubusercontent.com/Atharv1507/Atharv1507/output/github-snake.svg" width="100%" alt="Snake eating my contribution graph" />
  </picture>
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Atharv1507&background=0B0D12&border=232838&ring=8D30FF&fire=FF4FBA&currStreakNum=E8EAF2&sideNums=E8EAF2&currStreakLabel=FF4FBA&sideLabels=8A90A6&dates=565C72&stroke=232838&border_radius=18" width="70%" alt="GitHub contribution streak" />
</p>

<p align="center">
  <a href="mailto:aggarwal.atharv15@gmail.com"><img src="./assets/footer.svg" width="100%" alt="Let's build something that ships. Immediate start, Bengaluru or remote." /></a>
</p>
