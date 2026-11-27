const express = require("express");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const SALESFORCE_TERMS = [
    "salesforce",
    "data cloud",
    "mulesoft",
    "cpq",
    "revenue cloud",
    "service cloud",
    "sales cloud",
    "marketing cloud",
    "field service lightning",
    "fsl",
    "copado",
    "apex",
    "lwc",
    "lightning web component",
    "lightning",
    "visualforce",
    "soql",
    "omnistudio",
    "vlocity",
    "pardot",
    "agentforce"
];

const SALESFORCE_CATEGORIES = [
    {
        label: "Copado",
        terms: ["copado"]
    },
    {
        label: "Field Service Lightning (FSL)",
        terms: ["field service lightning", "fsl", "salesforce field service"]
    },
    {
        label: "Data Cloud",
        terms: ["data cloud", "data 360"]
    },
    {
        label: "CPQ",
        terms: ["cpq", "revenue cloud", "omnistudio", "vlocity"]
    },
    {
        label: "LWC",
        terms: ["lwc", "lightning web component", "lightning web components"]
    },
    {
        label: "MuleSoft",
        terms: ["mulesoft", "anypoint"]
    },
    {
        label: "Architect",
        terms: ["salesforce architect", "solution architect", "technical architect", "enterprise architect"]
    },
    {
        label: "Lead",
        terms: ["salesforce lead", "tech lead", "technical lead", "team lead"]
    },
    {
        label: "Administrator",
        terms: ["salesforce admin", "salesforce administrator", "sfdc admin"]
    },
    {
        label: "Developer",
        terms: ["salesforce developer", "salesforce engineer", "apex", "visualforce", "soql", "sosl"]
    },
    {
        label: "Consultant / BA",
        terms: ["salesforce consultant", "salesforce specialist", "salesforce business analyst"]
    }
];

const SECONDARY_PRACTICES = [
    // QA
    {
        category: "QA",
        subCategory: "Playwright",
        terms: ["playwright"]
    },
    {
        category: "QA",
        subCategory: "Automation Engineer",
        terms: ["qa automation", "test automation", "automation engineer", "sdet", "selenium", "cypress", "appium", "automated testing"]
    },
    {
        category: "QA",
        subCategory: "Lead Testing",
        terms: ["qa lead", "test lead", "testing lead", "lead qa", "quality assurance lead", "test manager", "qa manager"]
    },
    {
        category: "QA",
        subCategory: "Manual QA",
        terms: ["manual qa", "manual test", "manual testing", "qa tester", "quality assurance tester", "qa analyst", "quality assurance analyst"]
    },
    {
        category: "QA",
        subCategory: "Performance / Security QA",
        terms: ["performance test", "loadrunner", "jmeter", "k6", "security testing"]
    },
    {
        category: "QA",
        subCategory: "General QA",
        terms: ["qa engineer", "quality assurance", "software tester", "test engineer", "qa"]
    },

    // Data Engineer
    {
        category: "Data Engineer",
        subCategory: "Data Architect",
        terms: ["data architect", "enterprise data architect", "data warehouse architect"]
    },
    {
        category: "Data Engineer",
        subCategory: "Migration Engineer",
        terms: ["migration engineer", "data migration", "cloud migration", "etl migration", "legacy migration"]
    },
    {
        category: "Data Engineer",
        subCategory: "Data Engineer",
        terms: ["data engineer", "etl", "elt", "airflow", "dbt", "spark", "pyspark", "snowflake", "databricks", "data pipeline", "kafka", "bigquery", "redshift"]
    },
    {
        category: "Data Engineer",
        subCategory: "BI / Analytics Engineer",
        terms: ["data analyst", "bi analyst", "business intelligence analyst", "reporting analyst", "analytics engineer", "bi engineer", "bi developer", "tableau", "power bi", "looker"]
    },
    {
        category: "Data Engineer",
        subCategory: "AI / ML Engineer",
        terms: ["ai engineer", "ml engineer", "machine learning", "artificial intelligence", "llm", "genai", "generative ai", "data scientist", "nlp"]
    },

    // Digital
    {
        category: "Digital",
        subCategory: "Mobile Developer / Architect",
        terms: ["mobile app developer", "mobile developer", "mobile architect", "mobile engineer", "ios developer", "android developer", "react native", "flutter", "swift", "kotlin", "ios", "android", "mobile"]
    },
    {
        category: "Digital",
        subCategory: "Microsoft",
        terms: ["sharepoint", "power apps", "powerapps", "power automate", "power platform", "dynamics 365", "dynamics", "microsoft", "m365", "office 365"]
    },
    {
        category: "Digital",
        subCategory: "Integration Engineer",
        terms: ["integration engineer", "integration developer", "integration architect", "boomi", "workato", "snaplogic", "edi", "middleware", "api integration", "integration"]
    },
    {
        category: "Digital",
        subCategory: "Cloud",
        terms: ["cloud engineer", "cloud architect", "cloud admin", "cloud administrator", "cloud developer", "aws", "amazon web services", "gcp", "google cloud", "azure", "devops", "sre", "site reliability", "kubernetes", "terraform", "docker", "cloud"]
    },
    {
        category: "Digital",
        subCategory: "Full Stack Developer",
        terms: ["full stack", "fullstack", "full-stack", "mern", "mean"]
    },
    {
        category: "Digital",
        subCategory: "Frontend Developer",
        terms: ["frontend", "front-end", "front end", "react", "angular", "vue", "next.js", "nextjs", "typescript", "ui developer"]
    },
    {
        category: "Digital",
        subCategory: "Backend Developer",
        terms: ["backend", "back-end", "back end", "java", "python", "node.js", "nodejs", ".net", "dotnet", "c#", "golang", "go developer", "ruby", "php", "rust", "spring boot", "django", "fastapi"]
    },
    {
        category: "Digital",
        subCategory: "Web Application Development",
        terms: ["web developer", "web engineer", "web application", "web app"]
    },
    {
        category: "Digital",
        subCategory: "Forward Deployed Engineer (FDE)",
        terms: ["forward deployed", "forward deployment", "forward-deployed", "fde"]
    }
];

function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasTerm(text, term) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(term)}(?=$|[^a-z0-9])`, "i");
    return pattern.test(text);
}

function countTermOccurrences(text, term) {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(term)}(?=$|[^a-z0-9])`, "gi");
    const matches = text.match(pattern);
    return matches ? matches.length : 0;
}

const SALESFORCE_ROLE_PHRASES = [
    "salesforce admin",
    "salesforce administrator",
    "salesforce developer",
    "salesforce engineer",
    "salesforce architect",
    "salesforce consultant",
    "salesforce specialist",
    "salesforce analyst",
    "salesforce implementation",
    "salesforce configuration",
    "salesforce customization",
    "salesforce integration",
    "salesforce platform",
    "sfdc",
    "soql",
    "sosl",
    "visualforce"
];

const NON_SF_SERVICE_TITLE_REGEX =
    /\b(finance|financial|accounting|accountant|controller|treasury|tax|audit|payroll|hr|human resources|recruiter|recruiting|talent|legal|counsel|paralegal|account executive|account manager|sales representative|sales manager|sales director|sales associate|sales operations|sales ops|sales enablement|revenue operations|revops|inside sales|outside sales|enterprise sales|business development|vp of sales|head of sales|sdr|bdr|infrastructure|systems engineer|network engineer|security engineer|devops|sre|site reliability|database administrator|dba|help desk|helpdesk|desktop support)\b/i;

const NON_TECH_TITLE_REGEX =
    /\b(finance|financial|accounting|accountant|controller|treasury|tax|audit|payroll|credit|collections|risk|hr|human resources|recruiter|recruiting|talent|legal|counsel|paralegal|marketing|coordinator|estimation|solutioning|pricing|proposal|account executive|account manager|sales representative|sales manager|sales director|sales associate|sales operations|sales ops|sales enablement|revenue operations|revops|inside sales|outside sales|enterprise sales|business development|vp of sales|head of sales|sdr|bdr|technician|field technician|facilities|warehouse|logistics|supply chain|procurement|buyer|driver|mechanic|electrician|maintenance|receptionist|office manager)\b/i;

const TECH_ROLE_TITLE_REGEX =
    /\b(developer|engineer|architect|programmer|sre|devops|sysadmin|scientist|software|systems|infrastructure|platform|application|full[- ]?stack|front[- ]?end|back[- ]?end|web|mobile|cloud|data)\b/i;

function resolveSalesforceCategory(titleLower, haystack) {
    for (const category of SALESFORCE_CATEGORIES) {
        if (category.terms.some((term) => hasTerm(titleLower, term))) {
            return category.label;
        }
    }
    if (hasTerm(titleLower, "salesforce") || hasTerm(titleLower, "sfdc")) {
        if (/\b(architect)\b/i.test(titleLower)) {
            return "Architect";
        }
        if (/\b(lead)\b/i.test(titleLower)) {
            return "Lead";
        }
        if (/\b(admin|administrator)\b/i.test(titleLower)) {
            return "Administrator";
        }
        if (/\b(developer|engineer|programmer)\b/i.test(titleLower)) {
            return "Developer";
        }
        if (/\b(consultant|specialist|analyst)\b/i.test(titleLower)) {
            return "Consultant / BA";
        }
    }
    for (const category of SALESFORCE_CATEGORIES) {
        if (category.terms.some((term) => hasTerm(haystack, term))) {
            return category.label;
        }
    }
    return "Other Salesforce Services";
}

function classifyRole(title = "", description = "") {
    const titleLower = title.toLowerCase();
    const descLower = description.toLowerCase();
    const haystack = `${titleLower} ${descLower}`;

    const titleSfMatches = SALESFORCE_TERMS.filter((term) => hasTerm(titleLower, term));
    if (titleSfMatches.length > 0) {
        const subCategory = resolveSalesforceCategory(titleLower, haystack);
        return {
            tier: 1,
            tierLabel: "Salesforce",
            category: "Salesforce",
            subCategory,
            practice: "Salesforce",
            matchedSignals: titleSfMatches.slice(0, 4)
        };
    }

    const descSfMatches = SALESFORCE_TERMS.filter((term) => hasTerm(descLower, term));
    const isLikelyNonSfTitle = NON_SF_SERVICE_TITLE_REGEX.test(titleLower);
    if (descSfMatches.length > 0 && !isLikelyNonSfTitle) {
        const hasMultipleSfTerms = descSfMatches.length >= 2;
        const hasSfRolePhrase = SALESFORCE_ROLE_PHRASES.some((phrase) => hasTerm(descLower, phrase));
        const sfMentionCount = countTermOccurrences(descLower, "salesforce");

        if (hasMultipleSfTerms || hasSfRolePhrase || sfMentionCount >= 3) {
            const subCategory = resolveSalesforceCategory(titleLower, haystack);
            return {
                tier: 1,
                tierLabel: "Salesforce",
                category: "Salesforce",
                subCategory,
                practice: "Salesforce",
                matchedSignals: descSfMatches.slice(0, 4)
            };
        }
    }

    for (const practice of SECONDARY_PRACTICES) {
        const titleHits = practice.terms.filter((term) => hasTerm(titleLower, term));
        if (titleHits.length > 0) {
            return {
                tier: 2,
                tierLabel: practice.category,
                category: practice.category,
                subCategory: practice.subCategory,
                practice: practice.category,
                matchedSignals: titleHits.slice(0, 4)
            };
        }
    }

    const isLikelyNonTechTitle = NON_TECH_TITLE_REGEX.test(titleLower);
    const isTechRoleTitle = TECH_ROLE_TITLE_REGEX.test(titleLower);
    if (!isLikelyNonTechTitle && isTechRoleTitle) {
        for (const practice of SECONDARY_PRACTICES) {
            const hits = practice.terms.filter((term) => hasTerm(descLower, term));
            if (hits.length >= 2) {
                return {
                    tier: 2,
                    tierLabel: practice.category,
                    category: practice.category,
                    subCategory: practice.subCategory,
                    practice: practice.category,
                    matchedSignals: hits.slice(0, 4)
                };
            }
        }
    }

    return {
        tier: 3,
        tierLabel: "Others",
        category: "Others",
        subCategory: "Others",
        practice: "Others",
        matchedSignals: []
    };
}

function isUsLocation(locationStr = "", countryCode = "") {
    if (countryCode && countryCode.toUpperCase() === "US") return true;
    const loc = locationStr.toLowerCase();
    if (!loc) return false;
    if (
        loc.includes("united states") ||
        loc.includes("usa") ||
        /\b(al|ak|az|ar|ca|co|ct|de|fl|ga|hi|id|il|in|ia|ks|ky|la|me|md|ma|mi|mn|ms|mo|mt|ne|nv|nh|nj|nm|ny|nc|nd|oh|ok|or|pa|ri|sc|sd|tn|tx|ut|vt|va|wa|wv|wi|wy)\b/i.test(loc)
    ) {
        return true;
    }
    return false;
}

function isRemoteOnly(title = "", locationStr = "", remoteFlag = false) {
    if (remoteFlag === true) return true;
    const combined = `${title} ${locationStr}`.toLowerCase();
    const mentionsRemote = combined.includes("remote") || combined.includes("work from home") || combined.includes("wfh");
    const mentionsHybrid = combined.includes("hybrid");
    return mentionsRemote && !mentionsHybrid;
}

function inferWorkMode(title = "", locationStr = "", remoteFlag = false) {
    const combined = `${title} ${locationStr}`.toLowerCase();
    if (combined.includes("hybrid")) return "Hybrid";
    if (remoteFlag === true || combined.includes("remote")) return "Remote";
    return "On-Site";
}

function normalizeJobsPipeJob(raw) {
    const title = raw.job_title || raw.title || "Untitled Role";
    const company = raw.company || raw.company_name || "Unknown Company";
    const location =
        raw.location ||
        [raw.city, raw.state || raw.region, raw.country_code].filter(Boolean).join(", ") ||
        "United States";
    const description = raw.job_description || raw.description || "";
    const isRemote = Boolean(raw.remote);
    const workMode = inferWorkMode(title, location, isRemote);
    const classification = classifyRole(title, description);

    return {
        id: raw.id || `${company}-${title}-${location}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        company,
        location,
        workMode,
        isRemoteOnly: isRemoteOnly(title, location, isRemote),
        isUs: isUsLocation(location, raw.country_code || raw.job_country_code || ""),
        postedAt: raw.posted_at || raw.date_posted || "Recent",
        source: raw.source || raw.board || "JobsPipe",
        url: raw.apply_url || raw.url || raw.job_url || "",
        snippet: description ? description.replace(/<[^>]+>/g, " ").slice(0, 220).trim() + "..." : "Open role indexed via JobsPipe.",
        ...classification
    };
}

function normalizeJSearchJob(raw) {
    const title = raw.job_title || "Untitled Role";
    const company = raw.employer_name || "Unknown Company";
    const location =
        [raw.job_city, raw.job_state, raw.job_country].filter(Boolean).join(", ") ||
        raw.job_location ||
        "United States";
    const description = raw.job_description || "";
    const isRemote = Boolean(raw.job_is_remote);
    const workMode = inferWorkMode(title, location, isRemote);
    const classification = classifyRole(title, description);

    return {
        id: raw.job_id || `${company}-${title}-${location}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title,
        company,
        location,
        workMode,
        isRemoteOnly: isRemoteOnly(title, location, isRemote),
        isUs: isUsLocation(location, raw.job_country || ""),
        postedAt: raw.job_posted_at_datetime_utc ? raw.job_posted_at_datetime_utc.slice(0, 10) : "Recent",
        source: raw.job_publisher || "JSearch",
        url: raw.job_apply_link || raw.job_google_link || "",
        snippet: description ? description.replace(/<[^>]+>/g, " ").slice(0, 220).trim() + "..." : "Open role indexed via JSearch.",
        ...classification
    };
}

function buildCompanySummary(companyName, jobs) {
    const sfJobs = jobs.filter((j) => j.tier === 1);
    const sfSignalSet = new Set();
    sfJobs.forEach((j) => j.matchedSignals.forEach((s) => sfSignalSet.add(s.toUpperCase())));

    const practicesFound = Array.from(new Set(jobs.map((j) => j.practice)));
    const usesSalesforce = sfJobs.length > 0;

    let summaryText = `${companyName} currently shows ${jobs.length} matching US job posting(s) across ${practicesFound.join(", ") || "open roles"}.`;
    if (usesSalesforce) {
        summaryText = `${companyName} shows active Salesforce ecosystem signals (${Array.from(sfSignalSet).join(", ") || "Salesforce"}) with ${sfJobs.length} Salesforce-related role(s) sorted first for pre-sales outreach.`;
    } else {
        summaryText = `${companyName} has ${jobs.length} US role(s) returned, with no explicit Salesforce/Data Cloud/MuleSoft/CPQ keyword match in the current posting batch—review secondary technical roles (AI, Mobile, Web, Integration, Microsoft, Cloud) for adjacent outreach.`;
    }

    return {
        company: companyName,
        usesSalesforce,
        salesforceRoleCount: sfJobs.length,
        totalRoleCount: jobs.length,
        salesforceSignals: Array.from(sfSignalSet),
        practicesDetected: practicesFound,
        summary: summaryText
    };
}

async function fetchFromJobsPipe(company, includeRemote, overrideApiKey = "") {
    const apiKey = (overrideApiKey || process.env.JOBSPIPE_API_KEY || "").trim();
    const endpoint = apiKey
        ? "https://api.jobspipe.dev/v1/jobs/search"
        : "https://api.jobspipe.dev/v1/sandbox/jobs/search";

    const body = {
        company_name_or: [company],
        job_country_code_or: ["US"],
        limit: 50
    };
    if (!includeRemote) {
        body.remote = false;
    }

    const headers = {
        "Content-Type": "application/json"
    };
    if (apiKey) {
        headers.Authorization = `Bearer ${apiKey}`;
    }

    const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`JobsPipe HTTP ${response.status}: ${errText.slice(0, 180)}`);
    }

    const json = await response.json();
    const list = Array.isArray(json.data) ? json.data : Array.isArray(json.jobs) ? json.jobs : [];
    return {
        mode: apiKey ? "live-jobspipe" : "sandbox-jobspipe",
        jobs: list.map(normalizeJobsPipeJob)
    };
}

async function fetchFromJSearch(company, includeRemote, overrideApiKey = "") {
    const apiKey = (overrideApiKey || process.env.RAPIDAPI_JSEARCH_KEY || "").trim();
    const host = (process.env.RAPIDAPI_JSEARCH_HOST || "jsearch.p.rapidapi.com").trim();
    if (!apiKey) {
        throw new Error("RAPIDAPI_JSEARCH_KEY is not configured");
    }

    const queryText = includeRemote
        ? `${company} jobs in United States`
        : `${company} onsite OR hybrid jobs in United States`;

    const params = new URLSearchParams({
        query: queryText,
        page: "1",
        num_pages: "1",
        country: "us"
    });

    const response = await fetch(`https://${host}/search?${params.toString()}`, {
        method: "GET",
        headers: {
            "X-RapidAPI-Key": apiKey,
            "X-RapidAPI-Host": host
        }
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`JSearch HTTP ${response.status}: ${errText.slice(0, 180)}`);
    }

    const json = await response.json();
    const list = Array.isArray(json.data) ? json.data : [];
    return {
        mode: "live-jsearch",
        jobs: list.map(normalizeJSearchJob)
    };
}

app.get("/api/health", (req, res) => {
    res.json({
        ok: true,
        hasJobsPipeKey: Boolean((process.env.JOBSPIPE_API_KEY || "").trim()),
        hasJSearchKey: Boolean((process.env.RAPIDAPI_JSEARCH_KEY || "").trim()),
        defaultMode: (process.env.JOBSPIPE_API_KEY || "").trim() ? "JobsPipe Live" : "JobsPipe Sandbox (No Key)"
    });
});

app.get("/api/company-jobs", async (req, res) => {
    const company = (req.query.company || "").trim();
    const provider = (req.query.provider || "auto").trim().toLowerCase();
    const includeRemote = req.query.includeRemote === "true";
    const customJobsPipeKey = (req.get("x-jobspipe-api-key") || "").trim();
    const customJSearchKey = (req.get("x-jsearch-api-key") || "").trim();

    if (!company) {
        return res.status(400).json({ error: "Please provide a company name via ?company=..." });
    }

    try {
        let result;
        if (provider === "jsearch") {
            result = await fetchFromJSearch(company, includeRemote, customJSearchKey);
        } else if (provider === "jobspipe") {
            result = await fetchFromJobsPipe(company, includeRemote, customJobsPipeKey);
        } else {
            result = await fetchFromJobsPipe(company, includeRemote, customJobsPipeKey);
        }

        const filtered = result.jobs.filter((job) => {
            if (!job.isUs) return false;
            if (!includeRemote && job.isRemoteOnly) return false;
            return true;
        });

        filtered.sort((a, b) => {
            if (a.tier !== b.tier) return a.tier - b.tier;
            return a.title.localeCompare(b.title);
        });

        const companySummary = buildCompanySummary(company, filtered);

        res.json({
            providerMode: result.mode,
            company: companySummary,
            totalReturned: filtered.length,
            jobs: filtered
        });
    } catch (err) {
        const msg = err.message || "";
        const authError = /\b(401|403|429)\b|expired|unauthorized|invalid.*key|not configured/i.test(msg);
        res.status(502).json({
            error: "Failed to fetch live job postings",
            details: msg,
            authError
        });
    }
});

app.listen(PORT, () => {
    console.log(`Sales Navigator dev server running at http://localhost:${PORT}`);
});
