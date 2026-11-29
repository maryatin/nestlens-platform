# PT NestLens Digital Inteligensi (`https://nestlens.co.id`) — Bilingual EN / ID Edition

Official **Next.js 15 + React 19 + Vercel AI SDK (Generative UI) + Python FastAPI** platform for **PT NestLens Digital Inteligensi** (`https://nestlens.co.id`), featuring an instant **EN / ID** bilingual switcher across the entire UI and Generative AI output.

## Deployment (`nestlens.co.id`)
1. Deploy `/backend` to **Render** (`uvicorn main:app --host 0.0.0.0 --port $PORT`).
2. Deploy `/frontend` to **Vercel** with `OPENAI_API_KEY` and `PYTHON_API_URL`.
3. Add **`nestlens.co.id`** and **`www.nestlens.co.id`** under Vercel **Settings -> Domains**, and update your `A` (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) DNS records in **Rumahweb Clientzone**.
