# Sales Navigator (Dev Prototype)

A lightweight Node.js + Express web app for your pre-sales team to enter a **US company name**, pull matching **real job postings**, detect **Salesforce / Data Cloud / MuleSoft / CPQ** signals, and **sort Salesforce Services roles first**, followed by **AI, Mobile, Web, Integration Engineers, Microsoft, Cloud**, and **Other Roles**.

## 1. Free / No-Credit-Card API Options Supported
- **JobsPipe API (Recommended):** Offers **1,000 one-time free credits** with **no credit card required**, plus a keyless **sandbox endpoint** (`https://api.jobspipe.dev/v1/sandbox/jobs/search`) so you can run a live test immediately before adding `JOBSPIPE_API_KEY`.
- **JSearch via RapidAPI (Optional):** Offers a free Basic tier (**200 requests/month**, **no credit card required**) via `RAPIDAPI_JSEARCH_KEY`.

## 2. Run Locally in Dev
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
