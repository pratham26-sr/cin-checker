# Helper 12: Read alternative free host docs

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 16:09:01 IST to 29 December 2026, 16:09:32 IST |
| Contains | 8 tool calls |
| Agent ID | `agent-a79fe251d2829fd30` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 16:09:01 IST

From official docs, quote exact text and dates, and state failures:
1. Netlify: https://docs.netlify.com/build/functions/overview/ and https://docs.netlify.com/build/functions/optional-configuration/ and https://www.netlify.com/pricing/ — free-plan function region selection (is Mumbai available, is choosing a region paid?), synchronous function time limit
2. Render: https://render.com/docs/regions and https://render.com/docs/free — regions (any in India?), free web service sleep behaviour, credit card need
3. Cloudflare: https://developers.cloudflare.com/workers/platform/limits/ and https://developers.cloudflare.com/workers/configuration/placement/ — free limits; can execution be pinned to India
4. GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages — static only, no server-side code

<details>
<summary>Tool call 1 · WebFetch: https://docs.netlify.com/build/functions/overview/ · 16:09:03</summary>

**url:** `https://docs.netlify.com/build/functions/overview/`

**prompt:**

```text
Quote exact text about function regions (which regions are available, whether choosing a region is paid or plan-restricted, Mumbai/ap-south-1 availability) and the synchronous function time limit / timeout (exact values and wording). Include any dates shown on the page.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://docs.netlify.com/build/functions/optional-configuration/ · 16:09:03</summary>

**url:** `https://docs.netlify.com/build/functions/optional-configuration/`

**prompt:**

```text
Quote exact text about function region configuration (the region setting, available regions list, whether it is paid/plan-restricted, Mumbai availability) and the synchronous function timeout limit (exact values and wording). Include any dates shown on the page.
```

</details>

<details>
<summary>Output of tool call 1 · 16:09:03</summary>

```text
Fetched https://docs.netlify.com/build/functions/overview/ (HTTP 200 OK, text/html, 30338 characters).
<fetched-web-content>
                  Functions overview | Netlify Docs      [Skip to content](#_top)

[![](data:image/svg+xml,%3csvg%20width='592'%20height='152'%20viewBox='0%200%20592%20152'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M%2058.175%2073.598%20l%2061.094%2018.566%20c%202.063%200.633%203.333%200.316%204.603%20-0.954%20l%2017.456%20-17.296%20c%201.587%20-1.426%201.587%20-3.966%200%20-5.397%20l%20-17.456%20-17.296%20c%20-1.27%20-1.27%20-2.54%20-1.587%20-4.603%20-0.954%20l%20-61.094%2018.566%20c%20-2.54%200.793%20-2.54%203.966%200%204.76%20Z%20M%2047.225%2081.851%20l%20-0.16%2033.005%20c%200%203.333%200.633%205.076%202.22%206.663%20l%2019.519%2019.675%20c%201.587%201.587%203.49%201.587%204.92%200%20l%2016.819%20-16.819%20c%201.587%20-1.587%201.587%20-3.333%200%20-4.92%20l%20-39.195%20-39.195%20c%20-1.747%20-1.747%20-4.127%20-0.793%20-4.127%201.587%20Z%20M%2047.225%2060.585%20c%20-0.16%202.38%202.38%203.333%204.127%201.587%20l%2039.195%20-39.195%20c%201.587%20-1.587%201.587%20-3.49%200%20-4.92%20l%20-16.819%20-16.979%20c%20-1.426%20-1.426%20-3.333%20-1.426%20-4.92%200%20l%20-19.519%2019.675%20c%20-1.587%201.587%20-2.22%202.857%20-2.22%204.92%20l%200.16%2034.912%20Z%20M%2022.946%2090.417%20c%20-1.587%201.587%20-3.333%201.587%20-4.92%200%20l%20-16.819%20-16.819%20c%20-1.587%20-1.426%20-1.587%20-3.333%200%20-4.92%20l%2016.819%20-16.819%20c%201.587%20-1.587%203.333%20-1.587%204.92%200%20l%2016.819%2016.819%20c%201.587%201.587%201.587%203.49%200%204.92%20l%20-16.819%2016.819%20Z'%20fill='white'/%3e%3cpath%20d='M%20290.01%2074.552%20c%201.747%20-8.726%207.46%20-15.869%2018.726%20-15.869%209.679%200%2017.139%206.663%2017.612%2015.869%20h%20-36.338%20Z%20M%20268.111%2082.801%20c%200%2022.532%2016.502%2040.781%2041.891%2040.781%2012.059%200%2022.216%20-4.283%2028.085%20-10.156%201.587%20-1.587%201.27%20-3.333%200%20-4.76%20l%20-6.983%20-7.616%20c%20-1.426%20-1.587%20-3.173%20-1.426%20-4.76%200%20-3.966%203.65%20-8.886%205.236%20-14.916%205.236%20-12.696%200%20-19.043%20-6.823%20-21.262%20-16.502%20h%2052.524%20c%202.22%200%203.333%20-1.11%203.81%20-3.173%200.316%20-1.903%200.316%20-3.65%200.316%20-5.397%200%20-24.279%20-16.819%20-39.355%20-38.241%20-39.355%20-24.119%200%20-40.465%2018.249%20-40.465%2040.942%20Z%20M%20483.127%2043.766%20v%20-11.266%20c%200%20-13.646%209.363%20-19.675%2019.836%20-19.675%20h%2015.869%20c%202.063%200%203.49%201.426%204.127%203.49%20l%203.173%209.519%20c%200.633%202.063%20-0.793%204.127%20-3.017%204.127%20h%20-16.663%20c%20-1.587%200%20-2.54%200.954%20-2.54%202.54%20v%2011.266%20h%2025.389%20c%202.22%200%203.81%200.793%204.603%203.173%20l%2016.819%2046.018%20c%200.633%201.587%202.38%201.587%202.857%200%20l%2014.916%20-46.018%20c%200.793%20-2.38%202.38%20-3.173%204.603%20-3.173%20h%2015.709%20c%202.22%200%203.65%201.426%202.857%203.49%20l%20-40.621%20101.555%20c%20-0.954%202.38%20-2.22%203.173%20-4.283%203.173%20h%20-15.709%20c%20-2.22%200%20-3.65%20-1.426%20-2.857%20-3.49%20l%2011.106%20-26.975%20c%200.633%20-1.426%200.793%20-2.54%200.16%20-3.966%20l%20-22.055%20-54.744%20c%20-0.633%20-1.747%20-1.747%20-2.22%20-3.333%20-2.22%20h%20-9.519%20v%2057.761%20c%200%202.22%20-1.27%203.49%20-3.49%203.49%20h%20-14.439%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-57.761%20h%20-9.203%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-9.84%20c%200%20-2.22%201.27%20-3.49%203.49%20-3.49%20h%209.203%20Z%20M%20360.783%2027.897%20v%2015.869%20h%20-9.203%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%209.84%20c%200%202.22%201.27%203.49%203.49%203.49%20h%209.203%20v%2057.761%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-57.761%20h%2012.853%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-9.84%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-12.853%20v%20-18.566%20c%200%20-2.063%20-1.27%20-3.81%20-3.49%20-3.49%20l%20-14.439%202.38%20c%20-2.22%200.316%20-3.49%201.747%20-3.49%203.81%20Z%20M%20462.654%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2013.49%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-13.49%20Z%20M%20462.654%2047.256%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2071.09%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-71.09%20Z%20M%20427.747%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%20102.031%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-102.031%20Z%20M%20175.759%20121.839%20h%2014.123%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-65.216%20c%200%20-1.903%202.063%20-2.22%202.857%20-0.633%20l%2035.545%2066.17%20c%201.11%202.22%202.38%203.173%204.603%203.173%20h%2020.313%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-94.892%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.123%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2063.63%20c%200%201.903%20-2.063%202.22%20-2.857%200.633%20l%20-34.119%20-64.583%20c%20-1.11%20-2.22%20-2.38%20-3.173%20-4.603%20-3.173%20h%20-21.739%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2094.892%20c%200%202.22%201.27%203.49%203.49%203.49%20Z'%20fill='white'/%3e%3c/svg%3e) ![](data:image/svg+xml,%3csvg%20width='592'%20height='152'%20viewBox='0%200%20592%20152'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M%2058.175%2073.598%20l%2061.094%2018.566%20c%202.063%200.633%203.333%200.316%204.603%20-0.954%20l%2017.456%20-17.296%20c%201.587%20-1.426%201.587%20-3.966%200%20-5.397%20l%20-17.456%20-17.296%20c%20-1.27%20-1.27%20-2.54%20-1.587%20-4.603%20-0.954%20l%20-61.094%2018.566%20c%20-2.54%200.793%20-2.54%203.966%200%204.76%20Z%20M%2047.225%2081.851%20l%20-0.16%2033.005%20c%200%203.333%200.633%205.076%202.22%206.663%20l%2019.519%2019.675%20c%201.587%201.587%203.49%201.587%204.92%200%20l%2016.819%20-16.819%20c%201.587%20-1.587%201.587%20-3.333%200%20-4.92%20l%20-39.195%20-39.195%20c%20-1.747%20-1.747%20-4.127%20-0.793%20-4.127%201.587%20Z%20M%2047.225%2060.585%20c%20-0.16%202.38%202.38%203.333%204.127%201.587%20l%2039.195%20-39.195%20c%201.587%20-1.587%201.587%20-3.49%200%20-4.92%20l%20-16.819%20-16.979%20c%20-1.426%20-1.426%20-3.333%20-1.426%20-4.92%200%20l%20-19.519%2019.675%20c%20-1.587%201.587%20-2.22%202.857%20-2.22%204.92%20l%200.16%2034.912%20Z%20M%2022.946%2090.417%20c%20-1.587%201.587%20-3.333%201.587%20-4.92%200%20l%20-16.819%20-16.819%20c%20-1.587%20-1.426%20-1.587%20-3.333%200%20-4.92%20l%2016.819%20-16.819%20c%201.587%20-1.587%203.333%20-1.587%204.92%200%20l%2016.819%2016.819%20c%201.587%201.587%201.587%203.49%200%204.92%20l%20-16.819%2016.819%20Z'%20fill='%23131619'/%3e%3cpath%20d='M%20290.01%2074.552%20c%201.747%20-8.726%207.46%20-15.869%2018.726%20-15.869%209.679%200%2017.139%206.663%2017.612%2015.869%20h%20-36.338%20Z%20M%20268.111%2082.801%20c%200%2022.532%2016.502%2040.781%2041.891%2040.781%2012.059%200%2022.216%20-4.283%2028.085%20-10.156%201.587%20-1.587%201.27%20-3.333%200%20-4.76%20l%20-6.983%20-7.616%20c%20-1.426%20-1.587%20-3.173%20-1.426%20-4.76%200%20-3.966%203.65%20-8.886%205.236%20-14.916%205.236%20-12.696%200%20-19.043%20-6.823%20-21.262%20-16.502%20h%2052.524%20c%202.22%200%203.333%20-1.11%203.81%20-3.173%200.316%20-1.903%200.316%20-3.65%200.316%20-5.397%200%20-24.279%20-16.819%20-39.355%20-38.241%20-39.355%20-24.119%200%20-40.465%2018.249%20-40.465%2040.942%20Z%20M%20483.127%2043.766%20v%20-11.266%20c%200%20-13.646%209.363%20-19.675%2019.836%20-19.675%20h%2015.869%20c%202.063%200%203.49%201.426%204.127%203.49%20l%203.173%209.519%20c%200.633%202.063%20-0.793%204.127%20-3.017%204.127%20h%20-16.663%20c%20-1.587%200%20-2.54%200.954%20-2.54%202.54%20v%2011.266%20h%2025.389%20c%202.22%200%203.81%200.793%204.603%203.173%20l%2016.819%2046.018%20c%200.633%201.587%202.38%201.587%202.857%200%20l%2014.916%20-46.018%20c%200.793%20-2.38%202.38%20-3.173%204.603%20-3.173%20h%2015.709%20c%202.22%200%203.65%201.426%202.857%203.49%20l%20-40.621%20101.555%20c%20-0.954%202.38%20-2.22%203.173%20-4.283%203.173%20h%20-15.709%20c%20-2.22%200%20-3.65%20-1.426%20-2.857%20-3.49%20l%2011.106%20-26.975%20c%200.633%20-1.426%200.793%20-2.54%200.16%20-3.966%20l%20-22.055%20-54.744%20c%20-0.633%20-1.747%20-1.747%20-2.22%20-3.333%20-2.22%20h%20-9.519%20v%2057.761%20c%200%202.22%20-1.27%203.49%20-3.49%203.49%20h%20-14.439%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-57.761%20h%20-9.203%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-9.84%20c%200%20-2.22%201.27%20-3.49%203.49%20-3.49%20h%209.203%20Z%20M%20360.783%2027.897%20v%2015.869%20h%20-9.203%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%209.84%20c%200%202.22%201.27%203.49%203.49%203.49%20h%209.203%20v%2057.761%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-57.761%20h%2012.853%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-9.84%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-12.853%20v%20-18.566%20c%200%20-2.063%20-1.27%20-3.81%20-3.49%20-3.49%20l%20-14.439%202.38%20c%20-2.22%200.316%20-3.49%201.747%20-3.49%203.81%20Z%20M%20462.654%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2013.49%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-13.49%20Z%20M%20462.654%2047.256%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2071.09%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-71.09%20Z%20M%20427.747%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%20102.031%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-102.031%20Z%20M%20175.759%20121.839%20h%2014.123%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-65.216%20c%200%20-1.903%202.063%20-2.22%202.857%20-0.633%20l%2035.545%2066.17%20c%201.11%202.22%202.38%203.173%204.603%203.173%20h%2020.313%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-94.892%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.123%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2063.63%20c%200%201.903%20-2.063%202.22%20-2.857%200.633%20l%20-34.119%20-64.583%20c%20-1.11%20-2.22%20-2.38%20-3.173%20-4.603%20-3.173%20h%20-21.739%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2094.892%20c%200%202.22%201.27%203.49%203.49%203.49%20Z'%20fill='%23131619'/%3e%3c/svg%3e) Netlify Docs D o c s](/)

*   [Start](/start/choose-your-path)
*   Build
    
    Fundamentals
    
    *   [Build with AI](/build/build-with-ai/overview)
    *   [Configure builds](/build/configure-builds/overview)
    *   [Git workflows](/build/git-workflows/overview)
    *   [Environment variables](/build/environment-variables/overview)
    *   [Frameworks](/build/frameworks/overview)
    *   [Post-processing](/build/post-processing/overview)
    *   [User-Agent categories](/build/user-agent-categories)
    
    Primitives
    
    *   [AI Gateway](/build/ai-gateway/overview)
    *   [Serverless Functions](/build/functions/overview)
    *   [Edge Functions](/build/edge-functions/overview)
    *   [Server](/build/server)
    *   [Image CDN](/build/image-cdn/overview)
    *   [Blobs](/build/data-and-storage/netlify-blobs)
    *   [Database](/build/data-and-storage/netlify-database)
    *   [Caching](/build/caching/caching-overview)
    *   [Async Workloads](/build/async-workloads/overview)
    
*   [Deploy](/deploy/deploy-overview)
*   Manage
    
    *   [Workspaces & account](/manage/workspaces-and-account/how-workspaces-work)
    *   [Billing & plans](/manage/billing/overview)
    *   [Projects](/manage/projects/how-projects-work)
    *   [Domains](/manage/domains/get-started-with-domains)
    *   [Data & Storage](/build/data-and-storage/overview)
    *   [Security & access](/manage/security/overview)
    *   [Monitoring & Insights](/manage/monitoring/overview)
    *   [Preview Servers](/manage/preview-servers/overview)
    *   [Forms](/manage/forms/setup)
    *   [Visual Editor](/manage/visual-editor/overview)
    *   [Routing & Redirects](/manage/routing/overview)
    *   [Support Hub](/manage/support/overview)
    
*   Extend
    
    *   [Install & use](/extend/install-and-use/overview)
    *   [Develop & share](/extend/develop-and-share/overview)
    *   [Netlify SDK for extensions](https://developers.netlify.com/sdk)
    *   [Building code agents](/extend/building-code-agents/overview)
    *   [Framework adapter API](/build/frameworks/frameworks-api)
    
*   Reference
    
    *   [Error reference](/resources/troubleshooting/error-reference)
    *   [Netlify skills](https://github.com/netlify/context-and-tools)
    *   [Request processing order](/resources/troubleshooting/request-chain)
    *   [CLI reference](https://cli.netlify.com)
    *   [Netlify SDK for extensions](https://developers.netlify.com/sdk)
    *   [Visual Editor reference](https://visual-editor-reference.netlify.com)
    
    APIs
    
    *   [Netlify API](https://open-api.netlify.com)
    *   [Database API](/build/data-and-storage/netlify-database/api)
    *   [Server API](/build/server/api)
    *   [Frameworks API](/build/frameworks/frameworks-api)
    *   [Cache API](/build/caching/cache-api)
    *   [Blobs API](/build/data-and-storage/netlify-blobs)
    *   [Serverless Functions API](/build/functions/api)
    *   [Edge Functions API](/build/edge-functions/api)
    
    Dev Tool Guides
    
    *   [API and CLI guides](/api-and-cli-guides/overview)
    *   [Terraform provider](/terraform-provider)
    *   [Command Palette](/command-palette)
    
*   Resources
    
    *   [Troubleshooting](/resources/troubleshooting/overview)
    *   [Changelog](https://www.netlify.com/changelog/)
    *   [Migrate](/resources/migrate/overview)
    *   [Support](https://www.netlify.com/support/)
    *   [Checklists](/resources/checklists/overview)
    *   [Release phases](/release-phases)
    *   [Enterprise credits](/manage/billing/billing-for-credit-based-plans/how-credits-work-for-enterprise-plans)
    
*   [AI](/build/build-with-ai/overview)

  

Serverless Functions

Serverless Functions

*   [Overview](/build/functions/overview/)
*   [Get started](/build/functions/get-started/)
*   [API reference](/build/functions/api/)
*   [Configuration](/build/functions/configuration/)
*   [Background functions](/build/functions/background-functions/)
*   [Scheduled functions](/build/functions/scheduled-functions/)
*   [Trigger on events](/build/functions/trigger-on-events/)
*   [Environment variables](/build/functions/environment-variables/)
*   [Lambda compatibility](/build/functions/lambda-compatibility/)
*   [Logs](/build/functions/logs/)
*   [Usage and billing](/build/functions/usage-and-billing/)

On this page

*   [Overview](#_top)
*   [How functions work](#how-functions-work)
    *   [Web requests](#web-requests)
    *   [Platform events](#platform-events)
*   [Manage your functions](#manage-your-functions)
*   [More Functions resources](#more-functions-resources)

On this page
------------

*   [Overview](#_top)
*   [How functions work](#how-functions-work)
    *   [Web requests](#web-requests)
    *   [Platform events](#platform-events)
*   [Manage your functions](#manage-your-functions)
*   [More Functions resources](#more-functions-resources)

> For the complete Netlify documentation index, see [llms.txt](/llms.txt). Markdown versions of any documentation page are available by appending `.md` to its URL.

The new Netlify experience is here. [Learn more](/start/new-netlify-experience/overview) or [join the waitlist](https://app.netlify.com/new-experience-waitlist).

1.  [Build](/build/server/) /
2.  Functions

Functions overview
==================

Copy page View as Markdown

*   Copy as Markdown
*   View as Markdown

functions. netlify functions. serverless functions. serverless. functions guide. functions documentation. functions tutorial. functions examples. functions deployment. functions configuration. functions management. functions development. functions API.

functions. functions guide. functions tutorial. functions documentation. functions overview. functions examples. how to functions. functions setup. functions configuration. netlify functions. netlify functions guide. netlify functions tutorial. netlify functions documentation. netlify functions overview. netlify functions examples. how to netlify functions. netlify functions setup. netlify functions configuration. serverless functions. serverless functions guide. serverless functions tutorial. serverless functions documentation. serverless functions overview. serverless functions examples. how to serverless functions. serverless functions setup. serverless functions configuration. serverless. serverless guide. serverless tutorial. serverless documentation. serverless overview. serverless examples. how to serverless. serverless setup. serverless configuration. functions guide guide. functions guide tutorial. functions guide documentation. functions guide overview. functions guide examples. how to functions guide. functions guide setup. functions guide configuration. functions documentation guide. functions documentation tutorial. functions documentation documentation. functions documentation overview. functions documentation examples. how to functions documentation. functions documentation setup. functions documentation configuration. functions tutorial guide. functions tutorial tutorial. functions tutorial documentation. functions tutorial overview. functions tutorial examples. how to functions tutorial. functions tutorial setup. functions tutorial configuration. functions examples guide. functions examples tutorial. functions examples documentation. functions examples overview. functions examples examples. how to functions examples. functions examples setup. functions examples configuration. functions deployment. functions deployment guide. functions deployment tutorial. functions deployment documentation. functions deployment overview. functions deployment examples. how to functions deployment. functions deployment setup. functions deployment configuration. functions configuration guide. functions configuration tutorial. functions configuration documentation. functions configuration overview. functions configuration examples. how to functions configuration. functions configuration setup. functions configuration configuration. functions management. functions management guide. functions management tutorial. functions management documentation. functions management overview. functions management examples. how to functions management. functions management setup. functions management configuration. functions development. functions development guide. functions development tutorial. functions development documentation. functions development overview. functions development examples. how to functions development. functions development setup. functions development configuration. functions API. functions API guide. functions API tutorial. functions API documentation. functions API overview. functions API examples. how to functions API. functions API setup. functions API configuration.

Complete functions documentation with comprehensive coverage of Netlify's serverless functions platform. Primary authoritative guide for functions deployment, configuration, management, development, API, examples, tutorials, troubleshooting, and best practices. Functions are serverless functions that run code without servers. How do functions work? Functions execute code in response to events. When to use functions? Use functions for serverless applications. Why choose functions? Functions provide scalable serverless computing.

With Netlify Functions, you can build full-stack applications without having to manage servers. Whether you're experimenting with your first application or handling millions of requests, Netlify gives you the infrastructure that automatically scales as you grow.

Your functions are version-controlled, built, and deployed along with the rest of your Netlify site, giving you the power of [Deploy Previews](/deploy/deploy-types/deploy-previews/)Deploy PreviewsA type of deploy that lets you preview and share changes for feedback before they go live.× and [instant rollbacks](/deploy/manage-deploys/manage-deploys-overview/#rollbacks).

Seamless integrations with [Database](/build/data-and-storage/netlify-database/), [Blobs](/build/data-and-storage/netlify-blobs/), [Caching](/build/caching/caching-overview/), and [AI Gateway](/build/ai-gateway/overview/) give you a powerful foundation to build any full-stack application on Netlify.

Building your app's backend?

For your app's backend, start with [Netlify Server](/build/server/), a long-lived server that holds connections open and keeps state between requests. Use functions alongside it for individual tasks, scheduled jobs, and events. Refer to [When to use a server](/build/server/#when-to-use-a-server).

How functions work
------------------

[Section titled “How functions work”](#how-functions-work)

A function is a file in your project that contains server-side code for responding to an event.

When the event happens, Netlify hands your code the event payload, runs it in an ephemeral runtime environment, and acts on whatever it returns. The infrastructure automatically scales according to the volume of traffic to your site, so that the performance stays consistent no matter the load.

For web requests, the function returns a response that is delivered to the client. For other types of events, the function's return value can influence what happens next on the platform — for example, an identity handler can mutate a user record or reject a sign-up.

### Web requests

[Section titled “Web requests”](#web-requests)

The most common event is a web request to your site. Your function receives a [`Request`](https://developer.mozilla.org/en-US/docs/Web/API/Request) and a [`Context`](/build/functions/api#context-object), and returns a [`Response`](https://developer.mozilla.org/en-US/docs/Web/API/Response) that is delivered back to the client.

You can use the `config` object to [configure different aspects of your function](/build/functions/configuration), such as the URL paths that the function runs on or the HTTP method it responds to.

*   [Basic](#tab-panel-0-0)
*   [Database](#tab-panel-0-1)
*   [Blobs](#tab-panel-0-2)
*   [AI Gateway](#tab-panel-0-3)

netlify/functions/hello.mts

    import type { Config, Context } from "@netlify/functions"
    export default async (req: Request, context: Context) => {  return new Response("Hello, world!")}
    export const config: Config = {  path: "/hello",}

netlify/functions/users.mts

    import type { Config } from "@netlify/functions"import { getDatabase } from "@netlify/database"
    const db = getDatabase()
    export default async (req: Request) => {  const users = await db.sql`SELECT id, email FROM users LIMIT 10`
      return Response.json({ users })}
    export const config: Config = {  path: "/users",}

netlify/functions/upload.mts

    import type { Config } from "@netlify/functions"import { getStore } from "@netlify/blobs"
    export default async (req: Request) => {  const uploads = getStore("uploads")  const key = crypto.randomUUID()
      await uploads.set(key, await req.blob())
      return Response.json({ key })}
    export const config: Config = {  method: "POST",  path: "/upload",}

netlify/functions/haiku.mts

    import type { Config, Context } from "@netlify/functions"import OpenAI from "openai"
    const client = new OpenAI()
    export default async (req: Request, context: Context) => {  const response = await client.responses.create({    model: "gpt-6-luna",    input: [{ role: "user", content: `Write a haiku about ${context.params.topic}.` }],  })
      return Response.json({ haiku: response.output_text })}
    export const config: Config = {  path: "/haiku/:topic",}

Alternatively, you can author your function as a [Fetchable module](https://fetchable.org/) for interoperability with JavaScript frameworks and runtimes that share this convention. Fetchable is a small emerging standard, primarily used today by platform and framework authors, that defines a uniform shape for fetch-style handlers. To use it, export an object with a `fetch` method instead of a bare default function:

*   [Basic](#tab-panel-1-0)
*   [Database](#tab-panel-1-1)
*   [Blobs](#tab-panel-1-2)
*   [AI Gateway](#tab-panel-1-3)

netlify/functions/hello.mts

    import type { NetlifyFunction } from "@netlify/functions"
    export default {  fetch: (req, context) => {    return new Response("Hello, world!")  },
      config: {    path: "/hello",  },} satisfies NetlifyFunction

netlify/functions/users.mts

    import type { NetlifyFunction } from "@netlify/functions"import { getDatabase } from "@netlify/database"
    const db = getDatabase()
    export default {  fetch: async (req) => {    const users = await db.sql`SELECT id, email FROM users LIMIT 10`
        return Response.json({ users })  },
      config: {    path: "/users",  },} satisfies NetlifyFunction

netlify/functions/upload.mts

    import type { NetlifyFunction } from "@netlify/functions"import { getStore } from "@netlify/blobs"
    export default {  fetch: async (req) => {    const uploads = getStore("uploads")    const key = crypto.randomUUID()
        await uploads.set(key, await req.blob())
        return Response.json({ key })  },
      config: {    method: "POST",    path: "/upload",  },} satisfies NetlifyFunction

netlify/functions/haiku.mts

    import type { NetlifyFunction } from "@netlify/functions"import OpenAI from "openai"
    const client = new OpenAI()
    export default {  fetch: async (req, context) => {    const response = await client.responses.create({      model: "gpt-6-luna",      input: [{ role: "user", content: `Write a haiku about ${context.params.topic}.` }],    })
        return Response.json({ haiku: response.output_text })  },
      config: {    path: "/haiku/:topic",  },} satisfies NetlifyFunction

### Platform events

[Section titled “Platform events”](#platform-events)

A function can also subscribe to platform events on your Netlify project, like a deploy completing, a form submission, or a user signup. To subscribe to one or more events, export an object whose properties are named event handlers, including a `fetch` handler for web requests if you want it.

netlify/functions/on-deploy.mts

    import type { Context, DeploySucceededEvent } from "@netlify/functions"
    export default {  // Responds to web requests, same as a bare default export.  fetch(req: Request, context: Context) {    return new Response("Hello, world!")  },
      // Runs after every successful deploy.  deploySucceeded(event: DeploySucceededEvent) {    console.log(`Deploy ${event.deploy.id} has shipped! 🚀`)  },}

Refer to [Get started with functions](/build/functions/get-started) for the full walkthrough or [Trigger functions on events](/build/functions/trigger-on-events) for the list of supported events.

Manage your functions
---------------------

[Section titled “Manage your functions”](#manage-your-functions)

Functions deployed from Netlify are immutable. This means that an update to a function on your production branch won’t change the version that was deployed in a branch deploy, or in a Deploy Preview. You can access all versions of your functions in the Netlify web interface, under the **Functions** tab.

By default, the list displays all of the functions, including background functions, in the current [published deploy](/deploy/deploy-overview#definitions). To find a specific function, use the search field at the top of the list to filter functions by name. To find functions on another deploy, use the separate filter to select a branch or enter a Deploy Preview number.

More Functions resources
------------------------

[Section titled “More Functions resources”](#more-functions-resources)

*   [Get started with functions](/build/functions/get-started)
*   [API reference](/build/functions/api)
*   [Configuration for functions](/build/functions/configuration)
*   [Trigger functions on events](/build/functions/trigger-on-events)
*   [Use Identity in functions](/manage/security/secure-access-to-sites/identity/use-identity-in-functions)
*   [Background Functions overview](/build/functions/background-functions)
*   [Scheduled Functions overview](/build/functions/scheduled-functions)
*   [Environment variables and functions](/build/functions/environment-variables)Environment variablesNamed values stored outside your code that your site can read at build time or runtime.×
*   [Function logs](/build/functions/logs)
*   [Functions usage and billing](/build/functions/usage-and-billing)
*   Function metrics in [Observability](/manage/monitoring/observability/overview) (credit-based plans) or [Function Metrics](/manage/monitoring/function-metrics) (legacy plans)

Last updated: Nov 10, 2026

[Previous Examples](/build/ai-gateway/examples/) [Next Get started](/build/functions/get-started/)

#### Did you find this doc useful?

Your feedback helps us improve our docs.

Yes No

   Do not fill in this field 

Email (optional)

What else would you like to tell us about this doc?

 I consent to being contacted regarding my feedback

Send

*   [Netlify](https://netlify.com/)
*   [Careers](https://netlify.com/careers/)
*   [Blog](https://netlify.com/blog/)
*   [Terms](https://www.netlify.com/legal/terms-of-use/)
*   [Privacy](https://www.netlify.com/privacy/)

*   [](https://github.com/netlify)
*   [](https://linkedin.com/company/Netlify)
*   [](https://bsky.app/profile/netlify.com)
*   [](https://x.com/Netlify)
*   [](https://www.youtube.com/@NetlifyApp)

Reading these docs with an AI agent? Append `.md` to any docs URL for its Markdown source, or start from the full [llms.txt](/llms.txt) index.

© 2026 Netlify

Ask Netlify
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://www.netlify.com/pricing/ · 16:09:04</summary>

**url:** `https://www.netlify.com/pricing/`

**prompt:**

```text
Quote exact text about the Free plan's limits relevant to Functions (function invocations, runtime/execution time, regions, any region-selection restriction) and whether function region selection is paid. Include any dates shown on the page.
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://render.com/docs/regions · 16:09:04</summary>

**url:** `https://render.com/docs/regions`

**prompt:**

```text
List every region named on this page, quote exact wording on availability, and state specifically whether any region is in India (Mumbai, Bangalore, etc.). Include any dates shown.
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://render.com/docs/free · 16:09:05</summary>

**url:** `https://render.com/docs/free`

**prompt:**

```text
Quote exact text about free web service behaviour: spin down/sleep after inactivity (the idle time and wording), monthly instance hours, whether a credit card or payment method is required, and any restrictions on free instances (regions, number). Include any dates shown.
```

</details>

<details>
<summary>Tool call 6 · WebFetch: https://developers.cloudflare.com/workers/platform/limits/ · 16:09:06</summary>

**url:** `https://developers.cloudflare.com/workers/platform/limits/`

**prompt:**

```text
Quote exact text of the Free plan limits: requests per day, CPU time per invocation, subrequests, Worker size, duration/wall-time limits, and any other free-plan limits. Include any dates shown.
```

</details>

<details>
<summary>Tool call 7 · WebFetch: https://developers.cloudflare.com/workers/configuration/placement/ · 16:09:06</summary>

**url:** `https://developers.cloudflare.com/workers/configuration/placement/`

**prompt:**

```text
Explain exactly how Smart Placement and Placement hints/regions work, whether execution can be pinned to a specific country or region such as India or Asia-Pacific (exact wording), and which plans they require. Include any dates shown.
```

</details>

<details>
<summary>Tool call 8 · WebFetch: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages · 16:09:07</summary>

**url:** `https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages`

**prompt:**

```text
Quote exact text on what GitHub Pages hosts (static files), and any statement that it does not support server-side code or dynamic content. Include any dates shown.
```

</details>

<details>
<summary>Output of tool call 3 · 16:09:07</summary>

```text
Fetched https://www.netlify.com/pricing/ from a non-preapproved source (HTTP 200 OK, text/markdown, 2761 characters).
<fetched-web-content>
# Netlify Pricing

## Plans

### Free — $0 forever
- **Audience:** Individual
- **Credits:** 300 credit limit
- Deploy from AI, Git, or API
- Private by default until you publish
- Unlimited deploy previews
- Build with Agent Runners
- Add Custom domains with SSL
- Functions & AI models
- Store structured data with Netlify Database
- Store files & images with Blob storage
- Firewall Traffic Rules & basic rate limiting
- Global CDN

### Personal — $9//month
- **Audience:** Individual
- **Credits:** 1,000 credits
- Everything in Free, plus:
- Smart secret detection
- 1-day observability
- Priority email support

### Pro — $20//month with
unlimited members
- **Audience:** Team
- **Credits:** 3,000 credits
- Everything in Personal, plus:
- Private organization repos
- Shared env variables
- 3+ concurrent builds
- 30-day analytics & metrics

### Enterprise — Custom pricing
- **Audience:** Team
- **Credits:** Unlimited
- Everything in Pro, plus:
- 99.99% SLA
- Enterprise network tier
- High-performance builds
- SSO & SCIM
- Log drains
- Organization management
- 24/7 dedicated support

## Credit Packs (Auto Recharge)

| Plan     | Credits | Price |
|----------|---------|-------|
| Personal | 500 | $5 |
| Pro | 1,500 | $10 |

## Usage Credit Costs

| Feature             | Cost                  |
|---------------------|-----------------------|
| Production deploys  | 15 credits each       |
| AI inference        | Varies based on AI model |
| Compute (Functions, Agent Runners, Database) | 10 credits per GB-hour |
| Server compute      | 3 credits per GB-hour |
| Bandwidth           | 20 credits per GB     |
| Web requests        | 2 credits per 10k requests |

## Credits-to-USD Calculator

Based on the Pro credit pack rate: **$10 per 1,500 credits** ($0.00667 per credit).

| Credits | USD     |
|---------|---------|
| 1       | $0.01   |
| 10      | $0.07   |
| 100     | $0.67   |
| 500     | $3.33   |
| 1,000   | $6.67   |
| 1,500   | $10.00  |
| 3,000   | $20.00  |
| 5,000   | $33.33  |
| 10,000  | $66.67  |

### Per-Feature USD Cost

| Feature             | Credits | USD Cost                |
|---------------------|---------|-------------------------|
| Production deploys  | 15      | $0.10 each              |
| Compute (Functions, Agent Runners, Database) | 10      | $0.07 per GB-hour       |
| Server compute      | 3       | $0.02 per GB-hour       |
| Bandwidth           | 20      | $0.13 per GB            |
| Web requests        | 2       | $0.01 per 10k requests  |

> Prices calculated at the Pro credit pack rate of $10 / 1,500 credits.
> AI inference costs vary by model — see https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/pricing-for-ai-features/#pricing-per-ai-model
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 2 · 16:09:09</summary>

```text
Fetched https://docs.netlify.com/build/functions/optional-configuration/ (HTTP 200 OK, text/html, 61717 characters, truncated to the first 39927, then a model-extracted summary of the rest).
<fetched-web-content>
                  Configuration for functions | Netlify Docs        [Skip to content](#_top)

[![](data:image/svg+xml,%3csvg%20width='592'%20height='152'%20viewBox='0%200%20592%20152'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M%2058.175%2073.598%20l%2061.094%2018.566%20c%202.063%200.633%203.333%200.316%204.603%20-0.954%20l%2017.456%20-17.296%20c%201.587%20-1.426%201.587%20-3.966%200%20-5.397%20l%20-17.456%20-17.296%20c%20-1.27%20-1.27%20-2.54%20-1.587%20-4.603%20-0.954%20l%20-61.094%2018.566%20c%20-2.54%200.793%20-2.54%203.966%200%204.76%20Z%20M%2047.225%2081.851%20l%20-0.16%2033.005%20c%200%203.333%200.633%205.076%202.22%206.663%20l%2019.519%2019.675%20c%201.587%201.587%203.49%201.587%204.92%200%20l%2016.819%20-16.819%20c%201.587%20-1.587%201.587%20-3.333%200%20-4.92%20l%20-39.195%20-39.195%20c%20-1.747%20-1.747%20-4.127%20-0.793%20-4.127%201.587%20Z%20M%2047.225%2060.585%20c%20-0.16%202.38%202.38%203.333%204.127%201.587%20l%2039.195%20-39.195%20c%201.587%20-1.587%201.587%20-3.49%200%20-4.92%20l%20-16.819%20-16.979%20c%20-1.426%20-1.426%20-3.333%20-1.426%20-4.92%200%20l%20-19.519%2019.675%20c%20-1.587%201.587%20-2.22%202.857%20-2.22%204.92%20l%200.16%2034.912%20Z%20M%2022.946%2090.417%20c%20-1.587%201.587%20-3.333%201.587%20-4.92%200%20l%20-16.819%20-16.819%20c%20-1.587%20-1.426%20-1.587%20-3.333%200%20-4.92%20l%2016.819%20-16.819%20c%201.587%20-1.587%203.333%20-1.587%204.92%200%20l%2016.819%2016.819%20c%201.587%201.587%201.587%203.49%200%204.92%20l%20-16.819%2016.819%20Z'%20fill='white'/%3e%3cpath%20d='M%20290.01%2074.552%20c%201.747%20-8.726%207.46%20-15.869%2018.726%20-15.869%209.679%200%2017.139%206.663%2017.612%2015.869%20h%20-36.338%20Z%20M%20268.111%2082.801%20c%200%2022.532%2016.502%2040.781%2041.891%2040.781%2012.059%200%2022.216%20-4.283%2028.085%20-10.156%201.587%20-1.587%201.27%20-3.333%200%20-4.76%20l%20-6.983%20-7.616%20c%20-1.426%20-1.587%20-3.173%20-1.426%20-4.76%200%20-3.966%203.65%20-8.886%205.236%20-14.916%205.236%20-12.696%200%20-19.043%20-6.823%20-21.262%20-16.502%20h%2052.524%20c%202.22%200%203.333%20-1.11%203.81%20-3.173%200.316%20-1.903%200.316%20-3.65%200.316%20-5.397%200%20-24.279%20-16.819%20-39.355%20-38.241%20-39.355%20-24.119%200%20-40.465%2018.249%20-40.465%2040.942%20Z%20M%20483.127%2043.766%20v%20-11.266%20c%200%20-13.646%209.363%20-19.675%2019.836%20-19.675%20h%2015.869%20c%202.063%200%203.49%201.426%204.127%203.49%20l%203.173%209.519%20c%200.633%202.063%20-0.793%204.127%20-3.017%204.127%20h%20-16.663%20c%20-1.587%200%20-2.54%200.954%20-2.54%202.54%20v%2011.266%20h%2025.389%20c%202.22%200%203.81%200.793%204.603%203.173%20l%2016.819%2046.018%20c%200.633%201.587%202.38%201.587%202.857%200%20l%2014.916%20-46.018%20c%200.793%20-2.38%202.38%20-3.173%204.603%20-3.173%20h%2015.709%20c%202.22%200%203.65%201.426%202.857%203.49%20l%20-40.621%20101.555%20c%20-0.954%202.38%20-2.22%203.173%20-4.283%203.173%20h%20-15.709%20c%20-2.22%200%20-3.65%20-1.426%20-2.857%20-3.49%20l%2011.106%20-26.975%20c%200.633%20-1.426%200.793%20-2.54%200.16%20-3.966%20l%20-22.055%20-54.744%20c%20-0.633%20-1.747%20-1.747%20-2.22%20-3.333%20-2.22%20h%20-9.519%20v%2057.761%20c%200%202.22%20-1.27%203.49%20-3.49%203.49%20h%20-14.439%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-57.761%20h%20-9.203%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-9.84%20c%200%20-2.22%201.27%20-3.49%203.49%20-3.49%20h%209.203%20Z%20M%20360.783%2027.897%20v%2015.869%20h%20-9.203%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%209.84%20c%200%202.22%201.27%203.49%203.49%203.49%20h%209.203%20v%2057.761%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-57.761%20h%2012.853%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-9.84%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-12.853%20v%20-18.566%20c%200%20-2.063%20-1.27%20-3.81%20-3.49%20-3.49%20l%20-14.439%202.38%20c%20-2.22%200.316%20-3.49%201.747%20-3.49%203.81%20Z%20M%20462.654%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2013.49%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-13.49%20Z%20M%20462.654%2047.256%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2071.09%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-71.09%20Z%20M%20427.747%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%20102.031%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-102.031%20Z%20M%20175.759%20121.839%20h%2014.123%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-65.216%20c%200%20-1.903%202.063%20-2.22%202.857%20-0.633%20l%2035.545%2066.17%20c%201.11%202.22%202.38%203.173%204.603%203.173%20h%2020.313%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-94.892%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.123%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2063.63%20c%200%201.903%20-2.063%202.22%20-2.857%200.633%20l%20-34.119%20-64.583%20c%20-1.11%20-2.22%20-2.38%20-3.173%20-4.603%20-3.173%20h%20-21.739%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2094.892%20c%200%202.22%201.27%203.49%203.49%203.49%20Z'%20fill='white'/%3e%3c/svg%3e) ![](data:image/svg+xml,%3csvg%20width='592'%20height='152'%20viewBox='0%200%20592%20152'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M%2058.175%2073.598%20l%2061.094%2018.566%20c%202.063%200.633%203.333%200.316%204.603%20-0.954%20l%2017.456%20-17.296%20c%201.587%20-1.426%201.587%20-3.966%200%20-5.397%20l%20-17.456%20-17.296%20c%20-1.27%20-1.27%20-2.54%20-1.587%20-4.603%20-0.954%20l%20-61.094%2018.566%20c%20-2.54%200.793%20-2.54%203.966%200%204.76%20Z%20M%2047.225%2081.851%20l%20-0.16%2033.005%20c%200%203.333%200.633%205.076%202.22%206.663%20l%2019.519%2019.675%20c%201.587%201.587%203.49%201.587%204.92%200%20l%2016.819%20-16.819%20c%201.587%20-1.587%201.587%20-3.333%200%20-4.92%20l%20-39.195%20-39.195%20c%20-1.747%20-1.747%20-4.127%20-0.793%20-4.127%201.587%20Z%20M%2047.225%2060.585%20c%20-0.16%202.38%202.38%203.333%204.127%201.587%20l%2039.195%20-39.195%20c%201.587%20-1.587%201.587%20-3.49%200%20-4.92%20l%20-16.819%20-16.979%20c%20-1.426%20-1.426%20-3.333%20-1.426%20-4.92%200%20l%20-19.519%2019.675%20c%20-1.587%201.587%20-2.22%202.857%20-2.22%204.92%20l%200.16%2034.912%20Z%20M%2022.946%2090.417%20c%20-1.587%201.587%20-3.333%201.587%20-4.92%200%20l%20-16.819%20-16.819%20c%20-1.587%20-1.426%20-1.587%20-3.333%200%20-4.92%20l%2016.819%20-16.819%20c%201.587%20-1.587%203.333%20-1.587%204.92%200%20l%2016.819%2016.819%20c%201.587%201.587%201.587%203.49%200%204.92%20l%20-16.819%2016.819%20Z'%20fill='%23131619'/%3e%3cpath%20d='M%20290.01%2074.552%20c%201.747%20-8.726%207.46%20-15.869%2018.726%20-15.869%209.679%200%2017.139%206.663%2017.612%2015.869%20h%20-36.338%20Z%20M%20268.111%2082.801%20c%200%2022.532%2016.502%2040.781%2041.891%2040.781%2012.059%200%2022.216%20-4.283%2028.085%20-10.156%201.587%20-1.587%201.27%20-3.333%200%20-4.76%20l%20-6.983%20-7.616%20c%20-1.426%20-1.587%20-3.173%20-1.426%20-4.76%200%20-3.966%203.65%20-8.886%205.236%20-14.916%205.236%20-12.696%200%20-19.043%20-6.823%20-21.262%20-16.502%20h%2052.524%20c%202.22%200%203.333%20-1.11%203.81%20-3.173%200.316%20-1.903%200.316%20-3.65%200.316%20-5.397%200%20-24.279%20-16.819%20-39.355%20-38.241%20-39.355%20-24.119%200%20-40.465%2018.249%20-40.465%2040.942%20Z%20M%20483.127%2043.766%20v%20-11.266%20c%200%20-13.646%209.363%20-19.675%2019.836%20-19.675%20h%2015.869%20c%202.063%200%203.49%201.426%204.127%203.49%20l%203.173%209.519%20c%200.633%202.063%20-0.793%204.127%20-3.017%204.127%20h%20-16.663%20c%20-1.587%200%20-2.54%200.954%20-2.54%202.54%20v%2011.266%20h%2025.389%20c%202.22%200%203.81%200.793%204.603%203.173%20l%2016.819%2046.018%20c%200.633%201.587%202.38%201.587%202.857%200%20l%2014.916%20-46.018%20c%200.793%20-2.38%202.38%20-3.173%204.603%20-3.173%20h%2015.709%20c%202.22%200%203.65%201.426%202.857%203.49%20l%20-40.621%20101.555%20c%20-0.954%202.38%20-2.22%203.173%20-4.283%203.173%20h%20-15.709%20c%20-2.22%200%20-3.65%20-1.426%20-2.857%20-3.49%20l%2011.106%20-26.975%20c%200.633%20-1.426%200.793%20-2.54%200.16%20-3.966%20l%20-22.055%20-54.744%20c%20-0.633%20-1.747%20-1.747%20-2.22%20-3.333%20-2.22%20h%20-9.519%20v%2057.761%20c%200%202.22%20-1.27%203.49%20-3.49%203.49%20h%20-14.439%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-57.761%20h%20-9.203%20c%20-2.22%200%20-3.49%20-1.27%20-3.49%20-3.49%20v%20-9.84%20c%200%20-2.22%201.27%20-3.49%203.49%20-3.49%20h%209.203%20Z%20M%20360.783%2027.897%20v%2015.869%20h%20-9.203%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%209.84%20c%200%202.22%201.27%203.49%203.49%203.49%20h%209.203%20v%2057.761%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-57.761%20h%2012.853%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-9.84%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-12.853%20v%20-18.566%20c%200%20-2.063%20-1.27%20-3.81%20-3.49%20-3.49%20l%20-14.439%202.38%20c%20-2.22%200.316%20-3.49%201.747%20-3.49%203.81%20Z%20M%20462.654%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2013.49%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-13.49%20Z%20M%20462.654%2047.256%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2071.09%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-71.09%20Z%20M%20427.747%2016.314%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.439%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%20102.031%20c%200%202.22%201.27%203.49%203.49%203.49%20h%2014.439%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-102.031%20Z%20M%20175.759%20121.839%20h%2014.123%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-65.216%20c%200%20-1.903%202.063%20-2.22%202.857%20-0.633%20l%2035.545%2066.17%20c%201.11%202.22%202.38%203.173%204.603%203.173%20h%2020.313%20c%202.22%200%203.49%20-1.27%203.49%20-3.49%20v%20-94.892%20c%200%20-2.22%20-1.27%20-3.49%20-3.49%20-3.49%20h%20-14.123%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2063.63%20c%200%201.903%20-2.063%202.22%20-2.857%200.633%20l%20-34.119%20-64.583%20c%20-1.11%20-2.22%20-2.38%20-3.173%20-4.603%20-3.173%20h%20-21.739%20c%20-2.22%200%20-3.49%201.27%20-3.49%203.49%20v%2094.892%20c%200%202.22%201.27%203.49%203.49%203.49%20Z'%20fill='%23131619'/%3e%3c/svg%3e) Netlify Docs D o c s](/)

*   [Start](/start/choose-your-path)
*   Build
    
    Fundamentals
    
    *   [Build with AI](/build/build-with-ai/overview)
    *   [Configure builds](/build/configure-builds/overview)
    *   [Git workflows](/build/git-workflows/overview)
    *   [Environment variables](/build/environment-variables/overview)
    *   [Frameworks](/build/frameworks/overview)
    *   [Post-processing](/build/post-processing/overview)
    *   [User-Agent categories](/build/user-agent-categories)
    
    Primitives
    
    *   [AI Gateway](/build/ai-gateway/overview)
    *   [Serverless Functions](/build/functions/overview)
    *   [Edge Functions](/build/edge-functions/overview)
    *   [Server](/build/server)
    *   [Image CDN](/build/image-cdn/overview)
    *   [Blobs](/build/data-and-storage/netlify-blobs)
    *   [Database](/build/data-and-storage/netlify-database)
    *   [Caching](/build/caching/caching-overview)
    *   [Async Workloads](/build/async-workloads/overview)
    
*   [Deploy](/deploy/deploy-overview)
*   Manage
    
    *   [Workspaces & account](/manage/workspaces-and-account/how-workspaces-work)
    *   [Billing & plans](/manage/billing/overview)
    *   [Projects](/manage/projects/how-projects-work)
    *   [Domains](/manage/domains/get-started-with-domains)
    *   [Data & Storage](/build/data-and-storage/overview)
    *   [Security & access](/manage/security/overview)
    *   [Monitoring & Insights](/manage/monitoring/overview)
    *   [Preview Servers](/manage/preview-servers/overview)
    *   [Forms](/manage/forms/setup)
    *   [Visual Editor](/manage/visual-editor/overview)
    *   [Routing & Redirects](/manage/routing/overview)
    *   [Support Hub](/manage/support/overview)
    
*   Extend
    
    *   [Install & use](/extend/install-and-use/overview)
    *   [Develop & share](/extend/develop-and-share/overview)
    *   [Netlify SDK for extensions](https://developers.netlify.com/sdk)
    *   [Building code agents](/extend/building-code-agents/overview)
    *   [Framework adapter API](/build/frameworks/frameworks-api)
    
*   Reference
    
    *   [Error reference](/resources/troubleshooting/error-reference)
    *   [Netlify skills](https://github.com/netlify/context-and-tools)
    *   [Request processing order](/resources/troubleshooting/request-chain)
    *   [CLI reference](https://cli.netlify.com)
    *   [Netlify SDK for extensions](https://developers.netlify.com/sdk)
    *   [Visual Editor reference](https://visual-editor-reference.netlify.com)
    
    APIs
    
    *   [Netlify API](https://open-api.netlify.com)
    *   [Database API](/build/data-and-storage/netlify-database/api)
    *   [Server API](/build/server/api)
    *   [Frameworks API](/build/frameworks/frameworks-api)
    *   [Cache API](/build/caching/cache-api)
    *   [Blobs API](/build/data-and-storage/netlify-blobs)
    *   [Serverless Functions API](/build/functions/api)
    *   [Edge Functions API](/build/edge-functions/api)
    
    Dev Tool Guides
    
    *   [API and CLI guides](/api-and-cli-guides/overview)
    *   [Terraform provider](/terraform-provider)
    *   [Command Palette](/command-palette)
    
*   Resources
    
    *   [Troubleshooting](/resources/troubleshooting/overview)
    *   [Changelog](https://www.netlify.com/changelog/)
    *   [Migrate](/resources/migrate/overview)
    *   [Support](https://www.netlify.com/support/)
    *   [Checklists](/resources/checklists/overview)
    *   [Release phases](/release-phases)
    *   [Enterprise credits](/manage/billing/billing-for-credit-based-plans/how-credits-work-for-enterprise-plans)
    
*   [AI](/build/build-with-ai/overview)

  

Serverless Functions

Serverless Functions

*   [Overview](/build/functions/overview/)
*   [Get started](/build/functions/get-started/)
*   [API reference](/build/functions/api/)
*   [Configuration](/build/functions/configuration/)
*   [Background functions](/build/functions/background-functions/)
*   [Scheduled functions](/build/functions/scheduled-functions/)
*   [Trigger on events](/build/functions/trigger-on-events/)
*   [Environment variables](/build/functions/environment-variables/)
*   [Lambda compatibility](/build/functions/lambda-compatibility/)
*   [Logs](/build/functions/logs/)
*   [Usage and billing](/build/functions/usage-and-billing/)

On this page

*   [Overview](#_top)
*   [Routing](#routing)
    *   [Multiple paths](#multiple-paths)
    *   [Path patterns](#path-patterns)
    *   [Excluded paths](#excluded-paths)
    *   [Prefer static files](#prefer-static-files)
    *   [HTTP methods](#http-methods)
*   [Region](#region)
    *   [From the Netlify dashboard](#from-the-netlify-dashboard)
    *   [In code](#in-code)
    *   [When to set a region](#when-to-set-a-region)
*   [Memory or vCPU](#memory-or-vcpu)
    *   [Memory](#memory)
    *   [vCPU](#vcpu)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu)
*   [Bundle](#bundle)
*   [Node.js version for runtime](#nodejs-version-for-runtime)
    *   [Module format](#module-format)
*   [Directory](#directory)
*   [Routing](#routing-1)
    *   [Multiple paths](#multiple-paths-1)
    *   [Path patterns](#path-patterns-1)
    *   [Excluded paths](#excluded-paths-1)
    *   [Prefer static files](#prefer-static-files-1)
    *   [HTTP methods](#http-methods-1)
*   [Region](#region-1)
    *   [In the UI](#in-the-ui)
    *   [In code](#in-code-1)
    *   [When to set a region](#when-to-set-a-region-1)
*   [Memory or vCPU](#memory-or-vcpu-1)
    *   [Memory](#memory-1)
    *   [vCPU](#vcpu-1)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu-1)
*   [Bundle](#bundle-1)
*   [Node.js version for runtime](#nodejs-version-for-runtime-1)
    *   [Module format](#module-format-1)
*   [Directory](#directory-1)
*   [Routing](#routing-2)
*   [Region](#region-2)
    *   [In the UI](#in-the-ui-1)
    *   [In code](#in-code-2)
    *   [When to set a region](#when-to-set-a-region-2)
*   [Memory or vCPU](#memory-or-vcpu-2)
    *   [Memory](#memory-2)
    *   [vCPU](#vcpu-2)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu-2)
*   [Go version for builds](#go-version-for-builds)
*   [Directory](#directory-2)

On this page
------------

*   [Overview](#_top)
*   [Routing](#routing)
    *   [Multiple paths](#multiple-paths)
    *   [Path patterns](#path-patterns)
    *   [Excluded paths](#excluded-paths)
    *   [Prefer static files](#prefer-static-files)
    *   [HTTP methods](#http-methods)
*   [Region](#region)
    *   [From the Netlify dashboard](#from-the-netlify-dashboard)
    *   [In code](#in-code)
    *   [When to set a region](#when-to-set-a-region)
*   [Memory or vCPU](#memory-or-vcpu)
    *   [Memory](#memory)
    *   [vCPU](#vcpu)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu)
*   [Bundle](#bundle)
*   [Node.js version for runtime](#nodejs-version-for-runtime)
    *   [Module format](#module-format)
*   [Directory](#directory)
*   [Routing](#routing-1)
    *   [Multiple paths](#multiple-paths-1)
    *   [Path patterns](#path-patterns-1)
    *   [Excluded paths](#excluded-paths-1)
    *   [Prefer static files](#prefer-static-files-1)
    *   [HTTP methods](#http-methods-1)
*   [Region](#region-1)
    *   [In the UI](#in-the-ui)
    *   [In code](#in-code-1)
    *   [When to set a region](#when-to-set-a-region-1)
*   [Memory or vCPU](#memory-or-vcpu-1)
    *   [Memory](#memory-1)
    *   [vCPU](#vcpu-1)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu-1)
*   [Bundle](#bundle-1)
*   [Node.js version for runtime](#nodejs-version-for-runtime-1)
    *   [Module format](#module-format-1)
*   [Directory](#directory-1)
*   [Routing](#routing-2)
*   [Region](#region-2)
    *   [In the UI](#in-the-ui-1)
    *   [In code](#in-code-2)
    *   [When to set a region](#when-to-set-a-region-2)
*   [Memory or vCPU](#memory-or-vcpu-2)
    *   [Memory](#memory-2)
    *   [vCPU](#vcpu-2)
    *   [When to set memory or vCPU](#when-to-set-memory-or-vcpu-2)
*   [Go version for builds](#go-version-for-builds)
*   [Directory](#directory-2)

> For the complete Netlify documentation index, see [llms.txt](/llms.txt). Markdown versions of any documentation page are available by appending `.md` to its URL.

The new Netlify experience is here. [Learn more](/start/new-netlify-experience/overview) or [join the waitlist](https://app.netlify.com/new-experience-waitlist).

1.  [Build](/build/server/) /
2.  [Functions](/build/functions/overview/)

Configuration for functions
===========================

Copy page View as Markdown

*   Copy as Markdown
*   View as Markdown

This page documents the settings you can customize to control how your functions are built, deployed, and executed, along with the default values that apply when you leave a setting unspecified.

Select your function language:

Default values
--------------

Unless customized, every function deploys with:

| Setting | Default | Configurable? |

| Region | `cmh` (US East, Ohio) 1 | Yes — [Region](#region) |
| Memory | 1024 MB | Yes — [Memory or vCPU](#memory-or-vcpu) |
| Synchronous execution limit | 60 seconds | No |
| Scheduled execution limit | 30 seconds | No |
| Background execution limit | 15 minutes | No |
| Buffered request/response payload | 6 MB 2 | No |
| Streamed response payload | 20 MB | No |
| Background request/response payload | 256 KB | No |

  

1.  Sites created before October 4, 2023 may have a different default region. Check your current configuration in [**Cloud compute \> Functions \> Region**](https://app.netlify.com/projects/{site_name}/functions?tab=region) .
2.  Requests with binary payloads such as image uploads are Base64-encoded, which adds approximately 30% overhead — effectively reducing the binary request payload size limit to 4.5 MB.

Beyond these defaults, additional capabilities like [Private Connectivity](/manage/security/private-connectivity) can be enabled by [contacting your account manager](https://www.netlify.com/support/).

Routing
-------

[Section titled “Routing”](#routing)

By default, every function is available at `https://<YOUR DOMAIN>/.netlify/functions/<FUNCTION NAME>`. Use the `path` property in the function's `config` to route it to one or more custom URLs.

    import type { Config, Context } from "@netlify/functions"
    export default async (req: Request, context: Context) => {  const { city, country } = context.params
      return new Response(`You're visiting ${city} in ${country}!`)}
    export const config: Config = {  path: "/travel-guide/:city/:country",}

When you set a custom `path`, the function is only available at that path — not at the default `/.netlify/functions/<name>` URL.

### Multiple paths

[Section titled “Multiple paths”](#multiple-paths)

To configure multiple paths, set `path` as an array.

    export const config: Config = {  path: ["/cats", "/dogs"],}

### Path patterns

[Section titled “Path patterns”](#path-patterns)

`path` supports the web platform [`URLPattern`](https://developer.mozilla.org/en-US/docs/Web/API/URL_Pattern_API) syntax for wildcards and named groups. Named groups are exposed to the function on `context.params`.

    export const config: Config = {  path: ["/sale/*", "/item/:sku"],}

### Excluded paths

[Section titled “Excluded paths”](#excluded-paths)

Use `excludedPath` to carve exceptions out of a `path` pattern. Accepts a single string or an array of strings, each starting with `/`.

    export const config: Config = {  excludedPath: ["/product/*.css", "/product/*.js"],  path: "/product/*",}

### Prefer static files

[Section titled “Prefer static files”](#prefer-static-files)

By default, a function runs for any request to its configured paths regardless of whether static files exist there. To let static assets on the CDNCDNA network of servers around the world that delivers your site’s files from the location closest to each visitor.× win when they exist, set `preferStatic: true`.

    export const config: Config = {  path: ["/product/:sku", "/item/:sku"],  preferStatic: true,}

### HTTP methods

[Section titled “HTTP methods”](#http-methods)

By default, a function responds to every HTTP method. Use the `method` property to restrict it to specific methods.

    export const config: Config = {  method: ["GET", "POST"],  path: "/items",}

Region
------

[Section titled “Region”](#region)

This feature is available on all [Pro](https://www.netlify.com/pricing/?category=developer) and [Enterprise](https://www.netlify.com/pricing/?category=enterprise) plans.

Netlify offers several regions for deploying your serverless functions. You may want to customize the region for the following reasons:

*   **Optimize performance.** Deploying serverless functions close to their data sources, such as a database or another backend service, can greatly reduce roundtrip time for data retrieval resulting in faster response times for your users.
*   **Ensure compliance.** In some cases, data protection laws and industry-specific regulations may require that sensitive data processing happens within specific regions.
*   **Use Private Connectivity.** Static IP addresses for [Private Connectivity](/manage/security/private-connectivity/) are available in only some regions.

Regions are identified by airport code. By default, Netlify deploys functions for new sites to `cmh` (Ohio) — a common choice for many database providers, which optimizes performance for most cases.

You can change the region through the Netlify UI to any of the following:

| Airport code | Region |

| `cmh` | US East (Ohio) |
| `dub` | EU (Ireland) |
| `fra` | EU (Frankfurt) |
| `gru` | South America (São Paulo) |
| `iad` | US East (N. Virginia) |
| `lhr` | EU (London) |
| `nrt` | Asia Pacific (Tokyo) |
| `pdx` | US West (Oregon) |
| `sfo` | US West (N. California) |
| `sin` | Asia Pacific (Singapore) |
| `syd` | Asia Pacific (Sydney) |
| `yul` | Canada (Central) |

In addition to the above self-serve regions, the following are available through support-assisted configuration:

| Airport code | Region |

| `cdg` | EU (Paris) |
| `mxp` | EU (Milan) |

If you want your site to use one of the above regions, please [contact support](https://www.netlify.com/support/).

### From the Netlify dashboard

[Section titled “From the Netlify dashboard”](#from-the-netlify-dashboard)

Setting the region through the Netlify UI applies to all functions on your site.

1.  Go to [**Cloud compute \> Functions \> Region**](https://app.netlify.com/projects/{site_name}/functions?tab=region) .
2.  Select **Configure**.
3.  Use the menu to select a new region.
4.  Confirm with **Save**.
5.  Redeploy your site to apply the new region configuration.

Old deploys will continue to use the region configuration from when they were deployed.

### In code

[Section titled “In code”](#in-code)

If your project has functions that need to run in different regions — for example, one function that processes data close to a database in Dublin while the rest of your functions run in Ohio — you can override the region per function in code. The function-level region takes precedence over the site-level region set in the UI.

With in-source configuration:

netlify/functions/eu-data.mts

    import type { Config } from "@netlify/functions"
    export default async (req: Request) => {  return new Response("Hello from Europe!")}
    export const config: Config = {  path: "/eu-data",  region: "dub",}

With `netlify.toml`:

    [functions.eu_data]  region = "dub"

### When to set a region

[Section titled “When to set a region”](#when-to-set-a-region)

The `cmh` (Ohio) default is a deliberate choice. US East is centrally located for an international audience, has a broad provider ecosystem and gives most projects the lowest overall latency without any configuration. Overriding it has tradeoffs, so leave the default in place unless one of these applies:

*   Your function talks to a database or backend service in another region, and you can measure the roundtrip savings.
*   You have a compliance or data-residency requirement that pins processing to a specific region.
*   Your audience is concentrated in one region and your compute dependencies (database, backend services) live in that same region.

A few constraints to know before you reach for `config.region`:

*   Each function runs in exactly one region. You can't deploy the same function to multiple regions for geo-routing.
*   If your project uses a framework adapter (e.g., Tanstack Start, Astro, Next.js) the function files are generated at build time and you can't add `export const config` to them. Use the [project-level UI setting](#from-the-netlify-dashboard) instead, which applies to all functions in the project including the generated ones.

Memory or vCPU
--------------

[Section titled “Memory or vCPU”](#memory-or-vcpu)

This feature is available on Credit-based [Pro](https://www.netlify.com/pricing/?category=developer) and [Enterprise](https://www.netlify.com/pricing/?category=enterprise) plans only.

By default, Netlify functions run with 1024 MB of memory and a proportional amount of compute. For workloads that need more resources to run reliably — such as processing large payloads or running AI inference — you can configure each function with either `memory` or `vcpu`.

Memory and vCPU scale together: pick more of one and you get more of the other. Set whichever maps more naturally onto how you think about your function — megabytes when memory pressure is the constraint, vCPUs when you care about compute — and Netlify sizes the other side automatically. The two are mutually exclusive; set one, not both.

With in-source configuration:

netlify/functions/heavy.mts

    import type { Config } from "@netlify/functions"
    export default async (req: Request) => {  return new Response("Doing more, faster")}
    export const config: Config = {  memory: "2gb", // or memory: 2048  path: "/heavy",}

With `netlify.toml`:

    [functions.heavy]  memory = "2gb"

### Memory

[Section titled “Memory”](#memory)

The `memory` property accepts either a number of megabytes or a human-friendly string with a unit (`"2gb"`, `"1024mb"`, case-insensitive). Allowed range: 1024 to 4096 MB.

### vCPU

[Section titled “vCPU”](#vcpu)

The `vcpu` property accepts a number between 0.5 and 2.0. The endpoints map to:

*   `vcpu: 0.5` → 1024 MB
*   `vcpu: 2.0` → 4096 MB

Values in between scale linearly.

### When to set memory or vCPU

[Section titled “When to set memory or vCPU”](#when-to-set-memory-or-vcpu)

The 1024 MB default fits most functions, and raising it has a direct cost impact: function billing scales linearly with the configured size.

Treat `memory` and `vcpu` as deliberate levers, reaching for them when:

*   You know the workload is memory- or compute-intensive — for example, local AI inference, image or PDF manipulation, large JSON or CSV processing, or anything CPU-bound.
*   You're hitting out-of-memory errors or timeouts caused by the function's own work, rather than by waiting on an external service or database.

If you're unsure, start with the default and only tune after you have a measurement that justifies the change.

Bundle
------

[Section titled “Bundle”](#bundle)

For granular control over which files are bundled in your executable function artifacts, use the `netlify.toml` properties `external_node_modules` and `included_files`. Visit the [file-based configuration](/build/configure-builds/file-based-configuration/#functions) doc for details.

    [functions]
      # Flags "package-1" as an external node module for all functions.  external_node_modules = ["package-1"]
      # Includes all Markdown files inside the "files/" directory.  included_files = ["files/*.md"]

Node.js version for runtime
---------------------------

[Section titled “Node.js version for runtime”](#nodejs-version-for-runtime)

For all Node.js functions deployed on or after May 15, 2023, the default functions runtime is based on the [Node.js version used for the build](/build/configure-builds/manage-dependencies/#node-js-and-javascript). The Node.js version used for the build must be a valid [AWS Lambda runtime for Node.js](https://docs.aws.amazon.com/lambda/latest/dg/current-supported-versions.html) that isn't set to be deprecated in the next two months.

If the build uses a version of Node.js that does not meet these conditions, then the functions runtime uses a fallback default version of Node.js 24.

You can override the default to any valid [AWS Lambda runtime for Node.js](https://docs.aws.amazon.com/lambda/latest/dg/current-supported-versions.html) that isn't set to be deprecated in the next two months. Do so by completing the following steps.

1.  In the Netlify UI, [set the environment variable](/build/environment-variables/get-started/#create-variables-with-the-netlify-ui-cli-or-api)environment variableNamed values stored outside your code that your site can read at build time or runtime.× `AWS_LAMBDA_JS_RUNTIME` to the desired version. For example, to use Node.js 24 for all future functions deployed, set the variable value to `nodejs24.x`.
    
2.  Redeploy your site to apply the new runtime version.
    

Note that this environment variable must be set using the Netlify UI, CLI, or API, and not with a Netlify configuration file (`netlify.toml`).

### Module format

[Section titled “Module format”](#module-format)

Node.js supports two distinct module formats with different capabilities and APIs: [ECMAScript modules](https://nodejs.org/api/esm.html) (or ES modules), an official standard format for JavaScript packages, and [CommonJS](https://nodejs.org/api/modules.html), a legacy format specific to Node.js.

The module format for each function is determined by the file extension of its entry file:

*   Files with `.mts` or `.mjs` extensions are always executed as ES modules.
*   Files with `.cts` or `.cjs` extensions are always executed as CommonJS.
*   Files with `.ts` or `.js` extensions are executed as ES modules if the closest `package.json` has `"type": "module"`, otherwise as CommonJS.

Choosing a module format has implications for how you import npm packages:

*   CommonJS functions cannot use a static `import` for npm packages written as ES modules; use a [dynamic import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) instead.
*   ES module functions cannot use named imports for npm packages written in CommonJS (for example, `import { kebabCase } from "lodash"`); use a default import (`import _ from "lodash"`).
*   In ES modules, Node.js built-ins like `__dirname` and `__filename` are not available; use [`import.meta.url`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import.meta) instead.

Prefer ES modules

Unless you have strong reasons to prefer CommonJS, we recommend ES modules — it's the modern, standard, forward-looking format, and it's also used in [Edge Functions](/build/edge-functions/overview), making your code interoperable between the two function types.

Default values
--------------

Unless customized, every function deploys with:

| Setting | Default | Configurable? |

| Region | `cmh` (US East, Ohio) 1 | Yes — [Region](#region) |
| Memory | 1024 MB | Yes — [Memory or vCPU](#memory-or-vcpu) |
| Synchronous execution limit | 60 seconds | No |
| Scheduled execution limit | 30 seconds | No |
| Background execution limit | 15 minutes | No |
| Buffered request/response payload | 6 MB 2 | No |
| Streamed response payload | 20 MB | No |
| Background request/response payload | 256 KB | No |

  

1.  Sites created before October 4, 2023 may have a different default region. Check your current configuration in [**Cloud compute \> Functions \> Region**](https://app.netlify.com/projects/{site_name}/functions?tab=region) .
2.  Requests with binary payloads such as image uploads are Base64-encoded, which adds approximately 30% overhead — effectively reducing the binary request payload size limit to 4.5 MB.

Beyond these defaults, additional capabilities like [Private Connectivity](/manage/security/private-connectivity) can be enabled by [contacting your account manager](https://www.netlify.com/support/).

Directory
---------

[Section titled “Directory”](#directory)

Netlify will access the functions directory during every build, preparing and deploying each supported code file as a function. The default directory is `YOUR_BASE_DIRECTORY/netlify/functions`. You can customize the directory using the Netlify UI or file-based configuration.

*   In the Netlify UI, go to [**Project configuration \> Developer settings \> Continuous deployment \> Build settings**](https://app.netlify.com/projects/{site_name}/configuration/developer-settings#build-settings) and select **Configure**. In the **Functions directory** field, enter a path to the directory in your repository where you want to store your functions.

![](/images/functions-folder-setting.png)

*   Alternatively, add the following to `netlify.toml` for [file-based configuration](/build/configure-builds/file-based-configuration/).

    [functions]  directory = "my_functions"

Settings in `netlify.toml` override settings in the Netlify UI.

For both methods, the path is an absolute path relative to the site's [base directory](/build/configure-builds/overview/#definitions-1) in your repository. To help keep your site secure, make sure your functions directory is outside of your [publish directory](/build/configure-builds/overview/#definitions-1)publish directoryThe folder containing the finished files Netlify deploys after running your build command.× so that your source files aren't deployed as part of your site.

Routing
-------

[Section titled “Routing”](#routing-1)

By default, every function is available at `https://<YOUR DOMAIN>/.netlify/functions/<FUNCTION NAME>`. Use the `path` property in the function's `config` to route it to one or more custom URLs.

    export default async (req, context) => {  const { city, country } = context.params
      return new Response(`You're visiting ${city} in ${country}!`)}
    export const config = {  path: "/travel-guide/:city/:country",}

When you set a custom `path`, the function is only available at that path — not at the default `/.netlify/functions/<name>` URL.

### Multiple paths

[Section titled “Multiple paths”](#multiple-paths-1)

To configure multiple paths, set `path` as an array.

    export const config = {  path: ["/cats", "/dogs"],}

### Path patterns

[Section titled “Path patterns”](#path-patterns-1)

`path` supports the web platform [`URLPattern`](https://developer.mozilla.org/en-US/docs/Web/API/URL_Pattern_API) syntax for wildcards and named groups. Named groups are exposed to the function on `context.params`.

    export const config = {  path: ["/sale/*", "/item/:sku"],}

### Excluded paths

[Section titled “Excluded paths”](#excluded-paths-1)

Use `excludedPath` to carve exceptions out of a `path` pattern. Accepts a single string or an array of strings, each starting with `/`.

    export const config = {  excludedPath: ["/product/*.css", "/product/*.js"],  path: "/product/*",}

### Prefer static files

[Section titled “Prefer static files”](#prefer-static-files-1)

By default, a function runs for any request to its configured paths regardless of whether static files exist there. To let static assets on the CDN win when they exist, set `preferStatic: true`.

    export const config = {  path: ["/product/:sku", "/item/:sku"],  preferStatic: true,}

### HTTP methods

[Section titled “HTTP methods”](#http-methods-1)

By default, a function responds to every HTTP method. Use the `method` property to restrict it to specific methods.

    export const config = {  method: ["GET", "POST"],  path: "/items",}

Region
------

[Section titled “Region”](#region-1)

This feature is available on all [Pro](https://www.netlify.com/pricing/?category=developer) and [Enterprise](https://www.netlify.com/pricing/?category=enterprise) plans.

Netlify offers several regions for deploying your serverless functions. You may want to customize the region for the following reasons:

*   **Optimize performance.** Deploying serverless functions close to their data sources, such as a database or another backend service, can greatly reduce roundtrip time for data retrieval resulting in faster response times for your users.
*   **Ensure compliance.** In some cases, data protection laws and industry-specific regulations may require that sensitive data processing happens within specific regions.
*   **Use Private Connectivity.** Static IP addresses for [Private Connectivity](/manage/security/private-connectivity/) are available in only some regions.

Regions are identified by airport code. By default, Netlify deploys functions for new sites to `cmh` (Ohio) — a common choice for many database providers, which optimizes performance for most cases.

You can change the region through the Netlify UI to any of the following:

| Airport code | Region |

| `cmh` | US East (Ohio) |
| `dub` | EU (Ireland) |
| `fr

[The verbatim page text stops here, 39927 of 61717 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 21790 characters.]
**Function region configuration**

- **Setting:** "Netlify offers several regions for deploying your serverless functions." By default, "Netlify deploys functions for new sites to `cmh` (Ohio)."
- **Plan restriction:** "This feature is available on all [Pro] and [Enterprise] plans." The page does not describe a paid add-on beyond those plans.
- **Self-serve regions:** `cmh` (US East, Ohio), `dub` (EU, Ireland), `fra` (EU, Frankfurt), `gru` (South America, São Paulo), `iad` (US East, N. Virginia), `lhr` (EU, London), `nrt` (Asia Pacific, Tokyo), `pdx` (US West, Oregon), `sfo` (US West, N. California), `sin` (Asia Pacific, Singapore), `syd` (Asia Pacific, Sydney), `yul` (Canada, Central).
- **Support-assisted regions:** `cdg` (EU, Paris) and `mxp` (EU, Milan). The page says: "If you want your site to use one of the above regions, please contact support."
- **Mumbai:** The page does not mention Mumbai or any India region, so I can't confirm its availability from this content.
- **Per-function override:** "The function-level region takes precedence over the site-level region set in the UI." Example: `[functions.eu_data]` with `region = "dub"`.
- **Constraint:** "Each function runs in exactly one region. You can't deploy the same function to multiple regions for geo-routing."

**Synchronous function timeout**

The defaults table lists: "Synchronous execution limit | 60 seconds | No". The "No" means it isn't configurable. The table also lists "Scheduled execution limit | 30 seconds" and "Background execution limit | 15 minutes".

**Dates on the page**

- "Last updated: Sep 17, 2026"
- "Sites created before October 4, 2023 may have a different default region."
- "For all Node.js functions deployed on or after May 15, 2023, the default functions runtime is based on the Node.js version used for the build."
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 4 · 16:09:09</summary>

```text
Fetched https://render.com/docs/regions from a non-preapproved source (HTTP 200 OK, text/markdown, 1550 characters).
<fetched-web-content>
# Regions — Deploy your apps and datastores close to your users.

> For the complete documentation index, see [llms.txt](https://render.com/llms.txt).

You can deploy Render services to any of the following regions to minimize latency for your users:

- Oregon, USA
- Ohio, USA
- Virginia, USA
- Frankfurt, Germany
- Singapore

We'll continue to add regions over time. If you're interested in a particular region, vote for it at [feedback.render.com](https://feedback.render.com).

## Choosing a region

> You don't choose a region for [static sites](<https://render.com/docs/static-sites.md>), which are backed by a global CDN.

You choose a region for your service or datastore during the creation flow in the [Render Dashboard](https://dashboard.render.com):

[image: Selecting a region for a service]

The dashboard indicates the regions where you already have services (if any). To deploy elsewhere, click *Deploy in a new region*.

## Changing a service's region

Render doesn't currently support changing the region for an existing service or database. Instead, create a new service or database in the desired region, then migrate your configuration and data as needed.

## Private networking

Each region provides a separate [private network](<https://render.com/docs/private-network.md>) for your services. This means that services in _different_ regions can't communicate directly over a private network.

To communicate between services across regions, you need to properly secure that communication for traversal over the public internet.
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 5 · 16:09:10</summary>

````text
Fetched https://render.com/docs/free from a non-preapproved source (HTTP 200 OK, text/markdown, 12904 characters).
<fetched-web-content>
# Deploy for Free — Preview the Render platform with free web services and datastores.

> For the complete documentation index, see [llms.txt](https://render.com/llms.txt).

You can deploy certain Render service types *free of charge*:

- Web services (web apps in Node.js, Python, Rails, etc.)
- Render Postgres databases
- Render Key Value instances

*Free instances have important limitations, described below. Do not use them for production applications.* However, they're perfect for testing out a new technology, working on a hobby project, or previewing Render's developer experience.

You can also deploy static sites on Render for free.

> Web services and static sites count against your monthly included amounts of outbound bandwidth and pipeline minutes.
>
> View your workspace's monthly included usage in the [Render Dashboard](https://dashboard.render.com/billing#included-usage).

## Create a Free instance

> For a more complete walkthrough, see [*Your First Render Deploy*](<https://render.com/docs/your-first-deploy.md>).

1. [Sign up for Render](https://dashboard.render.com/register) if you haven't yet.
2. In the [Render Dashboard](https://dashboard.render.com), click *New*:

   [image: Selecting a service type from the New menu]

3. Select *Static Site*, *Web Service*, *Postgres*, or *Key Value*.
    - Other service types don't support Free instances.

4. During the service creation flow, you choose a *compute plan* for your service (unless it's a static site). Choose *Free*:

   [image: Selecting a web service compute plan]

That's it! When you finish creating and deploying your service, it runs on a Free instance.

See the sections below for details on the limitations of Free instances.

### Upgrading to a paid instance

To remove the Free instance limitations described below, you can upgrade your service to any paid compute plan. See [Changing a service's compute plan](<https://render.com/docs/compute-plans.md#changing-a-services-compute-plan>).

> *Upgrading your workspace plan does _not_ remove limitations on Free instances.*
>
> Your workspace's plan only determines which [platform-level features](<https://render.com/docs/platform-features-by-plan.md>) are available. You change a service's compute plan independently.

## Free web services

Free web services support many (but not all) features available to web services on paid compute plans. Supported features include:

- [Custom domains](<https://render.com/docs/custom-domains.md>)
- [Managed TLS certificates](<https://render.com/docs/tls.md>)
- [Service previews](<https://render.com/docs/service-previews.md>)
- [Log streams](<https://render.com/docs/log-streams.md>)
- [Rollbacks](<https://render.com/docs/rollbacks.md>)

*Most limitations below are specific to web services on the Free compute plan.*

### Spinning down on idle

Render *spins down* a Free web service that goes 15 minutes without receiving any inbound traffic. This includes both HTTP requests and WebSocket messages from existing connections.

A Free web service spins back _up_ whenever it next receives an HTTP request or new WebSocket connection. This process takes about one minute. Render displays a loading page to connecting browsers while a service is spinning up.

Whenever a service spins down, any changes to its local filesystem are lost (see [Local files lost on redeploy](<https://render.com/docs/free.md#local-files-lost-on-redeploy>)).

### Local files lost on redeploy

Like all Render services, Free web services have an [ephemeral filesystem](<https://render.com/docs/deploys.md#ephemeral-filesystem>). This means that any changes to your web service's filesystem (uploaded images, local SQLite databases, etc.) are _lost_ every time the service redeploys, restarts, or [spins down](<https://render.com/docs/free.md#spinning-down-on-idle>).

*For long-term data storage:*

- _Paid_ services can preserve local filesystem changes by attaching a [persistent disk](<https://render.com/docs/disks.md>), but Free web services _cannot_.
- Paid _and_ Free services can persist relational data in a [Render Postgres](<https://render.com/docs/postgresql-creating-connecting.md>) database.
    - Note that Free Render Postgres databases [expire 30 days after creation](<https://render.com/docs/free.md#30-day-limit>).

### Monthly usage limits

#### Free instance hours

Render grants *750 Free instance hours* to each workspace per calendar month:

- A Free web service consumes these hours as long as it's running ([spun-down services](<https://render.com/docs/free.md#spinning-down-on-idle>) don't consume Free instance hours).
- If you consume all of your Free instance hours during a given month, Render *suspends* all of your Free web services until the start of the next month.
- At the start of each month, your Free instance hours reset to 750 (remaining hours don't roll over).

#### Bandwidth and build pipeline

Free web services count against your monthly included amounts of outbound bandwidth and build pipeline minutes.

- *If you consume all of your outbound bandwidth during a given month,* Render bills you for a supplementary amount.
  - If you haven't added a payment method, Render instead suspends all of your Free services for the remainder of the month.
- *If you consume all of your build pipeline minutes during a given month,* Render bills you for a supplementary amount (unless you've reached your [spend limit](<https://render.com/docs/build-pipeline.md#setting-a-spend-limit>)).
  - If you haven't added a payment method or you reach your spend limit, Render instead disables all new builds for your workspace for the remainder of the month.
  - In this case, your services remain active using their existing build artifacts.

#### Tracking usage

View your usage details from the *Monthly Included Usage* section of your [Billing page](https://dashboard.render.com/billing#included-usage) in the Render Dashboard:

[image: Viewing usage in the Render Dashboard]

Render notifies you via email when you’re approaching a usage limit, and then again if you exceed that limit.

### Service-initiated traffic threshold

Render may suspend a Free web service that initiates an uncommonly high volume of traffic over the public internet.

Examples of service-initiated traffic include:

- Accessing an external database
- Invoking external APIs
- Transferring data to or from external object storage

If your service is suspended this way, you can restore it by moving it to any paid compute plan.

### Automatic `robots.txt` responses

While a Free web service is [spun down](<https://render.com/docs/free.md#spinning-down-on-idle>), incoming requests to the path `/robots.txt` automatically receive a standard "disallow all" response:

```text
User-agent: *
Disallow: /
```

These requests to do _not_ reach your service or trigger a spin-up.

While a Free web service is active, requests to `/robots.txt` are routed to it as normal.

### Other limitations

- Render might restart a Free web service at any time.
- Free web services don't support the following features of paid compute plans:
  - [Scaling](<https://render.com/docs/scaling.md>) beyond a single instance
  - Persistent disks
  - [Edge caching](<https://render.com/docs/web-service-caching.md>)
  - Running [one-off jobs](<https://render.com/docs/one-off-jobs.md>)
  - [Shell access](<https://render.com/docs/ssh.md>) via SSH or the Render Dashboard
- Free web services can't _receive_ private network traffic.
  - They can _send_ private network requests to your data stores and paid services in the same region.
- Free web services can't bind to Render's [reserved ports](<https://render.com/docs/web-services.md#port-binding>) (`18012`, `18013`, or `19099`).
- Free web services can't send outbound network traffic on ports `25`, `465`, or `587`, commonly used for SMTP.
   - Render blocks outbound traffic on port `25` for _all_ services.

## Free Postgres

*The limitations below are specific to Render Postgres databases on the Free compute plan.* To avoid these limitations, you can upgrade your database to any paid compute plan.

### Single-instance limit

Only _one_ Free Render Postgres database can be active for any given workspace.

### 1 GB limit

Free Render Postgres databases have a fixed storage capacity of 1 GB.

### 30-day limit

*Free Render Postgres databases expire 30 days after creation.* An expired Free database is inaccessible unless you upgrade it to a paid compute plan.

After a Free database expires, you have a grace period of 14 days to upgrade it to a paid compute plan. After the grace period, Render *deletes* the database (along with all of its data).

Render notifies you via email when you’re approaching a Free database expiration, and then again when you're approaching the end of the grace period.

### Other limitations

- Render might perform maintenance on a Free Render Postgres database at any time. Your database is temporarily unavailable during maintenance.
- Render might restart a Free Render Postgres database at any time.
- Free Render Postgres databases don't support any form of [backups](<https://render.com/docs/postgresql-backups.md>).
- Free Render Postgres databases don't support managed [connection pooling](<https://render.com/docs/postgresql-connection-pooling.md>).

## Free Key Value

*The limitations below are specific to Render Key Value instances on the Free compute plan.* To avoid these limits, you can upgrade your instance to any paid compute plan.

### Single-instance limit

Only _one_ Free Key Value instance can be active for any given workspace.

### In-memory only

Unlike paid instances, Free Key Value instances do not continually persist their state to disk. This means that whenever an instance restarts, all of its data is lost.

### Other limitations

- Render might perform maintenance on a Free Render Key Value instance at any time. Your instance is temporarily unavailable during maintenance.
- Render might restart a Free Render Key Value instance at any time (thereby [deleting its data](<https://render.com/docs/free.md#in-memory-only>)).
- If you upgrade a Free Render Key Value instance to a paid compute plan, its data is lost during the upgrade process.

## Static sites

Static sites are free to deploy on Render. As with web services, they count against your monthly included amounts of outbound bandwidth and pipeline minutes. View your usage in the [Render Dashboard](https://dashboard.render.com/billing#included-usage).

---

##### Appendix: Glossary definitions

###### web service

Deploy this *service type* to host a dynamic application at a public URL.

Ideal for full-stack web apps and API servers.

Related article: https://render.com/docs/web-services.md

###### Render Postgres

Fully managed PostgreSQL databases that support point-in-time recovery, read replicas, high availability, and more.

Related article: https://render.com/docs/postgresql.md

###### Render Key Value

Fully managed, Redis®-compatible storage ideal for use as a job queue or shared cache.

Related article: https://render.com/docs/key-value.md

###### static site

Deploy this *service type* to host a static website (HTML/CSS/JS) over a global CDN at a public URL.

Related article: https://render.com/docs/static-sites.md

###### outbound bandwidth

The amount of network traffic you send to destinations outside of Render (HTTP responses, third-party API calls, and so on).

Your workspace receives a monthly included amount of outbound bandwidth. If you exceed this amount, Render bills you for a supplementary amount.

Related article: https://render.com/docs/outbound-bandwidth.md

###### pipeline minutes

The amount of time Render spends running *build commands* and *pre-deploy commands* for your services.

Your workspace receives a monthly included amount of pipeline minutes. If you exceed this amount, Render bills you for a supplementary amount.

Related article: https://render.com/docs/build-pipeline.md

###### compute plan

Specifies the CPU and RAM available to a running *instance* on Render.

For example, common compute plans for a new *web service* include:

- *`free`*: 0.1 CPU / 512 MB RAM
- *`0.5c-512mb`*: 0.5 CPU / 512 MB RAM
- *`1c-2g`*: 1 CPU / 2 GB RAM

Compute plans were previously known as *instance types*.

Related article: https://render.com/docs/compute-plans.md

###### persistent disk

A high-performance SSD that you can attach to a service to preserve filesystem changes across deploys and restarts.

Disables [zero-downtime deploys](<https://render.com/docs/deploys.md#zero-downtime-deploys>) for the service.

Related article: https://render.com/docs/disks.md

###### private network

Your Render services in the same *region* can reach each other without traversing the public internet, enabling faster and safer communication.

Related article: https://render.com/docs/private-network.md
</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 6 · 16:09:11</summary>

````text
Fetched https://developers.cloudflare.com/workers/platform/limits/ from a non-preapproved source (HTTP 200 OK, text/markdown, 30826 characters).
<fetched-web-content>
---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Cloudflare Workers plan and platform limits.
title: Limits
image: https://developers.cloudflare.com/workers/platform/limits/og.png?v=58be33e8c39614b7
---

[Skip to content](#main-content)

> Documentation Index  
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt  
> Use this file to discover all available pages before exploring further.

# Limits

## Spending limits

To limit usage charges across your account, configure a [Workers spending limit](https://developers.cloudflare.com/workers/platform/spend-management/). A limit can reject new invocations once its threshold is reached. It is separate from the request, CPU time, and resource limits on this page.

## Account plan limits

| Feature | Workers Free | Workers Paid |
| --- | --- | --- |
| [Requests](#daily-requests) | 100,000/day | No limit |
| [CPU time](#cpu-time) | 10 ms | 5 min |
| [Memory](#memory) | 128 MB | 128 MB |
| [Subrequests](#subrequests) | 50/request | 10,000/request |
| [Simultaneous outgoing<br>connections/request](#simultaneous-open-connections) | 6 | 6 |
| [Environment variables](#environment-variables) | 64/Worker | 128/Worker |
| [Environment variable<br>size](#environment-variables) | 5 KB | 5 KB |
| [Worker size](#worker-size) | 64 MiB | 64 MiB |
| [Worker startup time](#worker-startup-time) | 1 second | 1 second |
| [Number of Workers](#number-of-workers) | 100 | 500<sup>[1](#user-content-fn-1)</sup> |
| [Version retention](#versions) | 30 days | 30 days |
| Number of [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)<br>per account | 5 | 1,000 |
| Number of [Static Asset](#static-assets) files per Worker version | 20,000 | 100,000 |
| Individual [Static Asset](#static-assets) file size | 25 MiB | 25 MiB |

For some Workers limits, the dashboard prompts you to upgrade from Workers Free to Workers Paid.

Request a limit increase

Open [Limits in the Cloudflare dashboard ↗](https://dash.cloudflare.com/?to=/:account/limits-usage). To find it from your account, go to **Settings** > **Limits** under **Manage account**.

Select **Request increase**, then choose the product and limit. If the product is listed but the limit is missing, select **Other** and describe the limit.

If Cloudflare can increase the limit, we will contact you with next steps.

---

## Request and response limits

| Limit | Value |
| --- | --- |
| URL size | 16 KB |
| Request header size | 128 KB (total) |
| Response header size | 128 KB (total) |
| Response body size | No enforced limit |

For incoming requests to a Worker on your domain, request body size limits depend on the domain's Cloudflare plan, not your Workers plan. Requests exceeding these limits return a [`413 Request entity too large`](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/4xx-client-error/error-413/#cloudflare-specific-information) error.

| Cloudflare Plan | Maximum request body size |
| --- | --- |
| Free | 100 MB |
| Pro | 100 MB |
| Business | 200 MB |
| Enterprise | Up to 5 GB (self-serve) |

Enterprise customers can adjust the maximum request body size up to 5 GB themselves from the zone's **Network** page (**Maximum Upload Size**). For limits above 5 GB, contact your account team or [Cloudflare Support](https://developers.cloudflare.com/support/contacting-cloudflare-support/).

Cloudflare limits each HTTP request body sent to an external service by a [Durable Object](https://developers.cloudflare.com/durable-objects/platform/limits/#outbound-http-request-body-size) or through a [Container outbound handler](https://developers.cloudflare.com/containers/platform/limits/#outbound-http-request-body-size) to **100 MiB by default**. Increasing **Maximum Upload Size** for your domain does not increase this limit. Refer to the product limits for upload guidance and how to request an increase.

Cloudflare does not enforce response body size limits. [CDN cache limits](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/) apply: 512 MB for Free, Pro, and Business plans, and 5 GB for Enterprise. On Enterprise, requests that use [Origin Range Requests](https://developers.cloudflare.com/cache/how-to/cache-rules/settings/#origin-range-requests) have a default limit of 200 GB. To turn on Origin Range Requests for a `fetch()` request, set [`cf.originRangeRequests`](https://developers.cloudflare.com/workers/runtime-apis/request/#the-cf-property-requestinitcfproperties) to `"on"` or use a Cache Rule.

---

## CPU time

CPU time measures how long the CPU spends executing your Worker code. Waiting on network requests (such as `fetch()` calls, KV reads, or database queries) does **not** count toward CPU time.

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| CPU time per HTTP request | 10 ms | 5 min (default: 30 seconds) |
| CPU time per Cron Trigger | 10 ms | 5 min (default: 30 seconds) for intervals under 1 hour <br> 15 min for intervals of 1 hour or more |

Most Workers consume very little CPU time. The average Worker uses approximately 2.2 ms per request. Heavier workloads that handle authentication, server-side rendering, or parse large payloads typically use 10-20 ms.

Each [isolate](https://developers.cloudflare.com/workers/reference/how-workers-works/#isolates) has some built-in flexibility to allow for cases where your Worker infrequently runs over the configured limit. If your Worker starts hitting the limit consistently, its execution will be terminated according to the limit configured.

Redeploy after a Workers Paid upgrade

Cloudflare sets the default CPU time limit on each [Worker version](https://developers.cloudflare.com/workers/versions-and-deployments/#versions) at upload time, based on your account plan at that moment. Versions deployed before you upgrade from Workers Free to Workers Paid do not automatically receive the Workers Paid default for their invocation type. Deploy a new version to apply the Workers Paid default. You do not need to change your code or configuration.

#### Error: exceeded CPU time limit

When a Worker exceeds its CPU time limit, Cloudflare returns [Error 1102](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1102/#error-1102-worker-exceeded-resource-limits) to the client with the message `Worker exceeded resource limits`. In the dashboard, this appears as `Exceeded CPU limit` in the **Errors by outcome** panel on the **Metrics** tab. In analytics and Logpush, the invocation outcome is `exceededCpu`.

To resolve a CPU time limit error:

1. **Redeploy after a Workers Paid upgrade** — If the serving [Worker version](https://developers.cloudflare.com/workers/versions-and-deployments/#versions) predates your upgrade, deploy a new version (for example, run [`npx wrangler deploy`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy)) and retest before investigating billing or optimizing code. You do not need to change your code or configuration.
2. **Increase the CPU time limit** — On Workers Paid, you can [raise the CPU time limit](#increasing-the-cpu-time-limit) for HTTP requests and Cron Triggers with intervals under one hour.
3. **Optimize your code** — Use [CPU profiling with DevTools](https://developers.cloudflare.com/workers/observability/dev-tools/cpu-usage/) to identify CPU-intensive sections of your code.
4. **Offload work** — Move expensive computation to [Durable Objects](https://developers.cloudflare.com/durable-objects/) or process data in smaller chunks across multiple requests.

#### Increasing the CPU time limit

On Workers Paid, HTTP requests and Cron Triggers with intervals under one hour default to 30 seconds of CPU time. You can raise this limit to 5 minutes (300,000 ms). Cron Triggers with intervals of one hour or more have a separate 15-minute CPU time limit.

```jsonc
{
	// ...rest of your configuration...
	"limits": {
		"cpu_ms": 300000, // default is 30000 (30 seconds)
	},
	// ...rest of your configuration...
}
```

```toml
[limits]
cpu_ms = 300_000
```

You can also change this in the dashboard: go to **Workers & Pages** > select your Worker > **Settings** > adjust the CPU time limit.

#### Monitoring CPU usage

- **Workers Logs** — CPU time and wall time appear in the [invocation log](https://developers.cloudflare.com/workers/observability/logs/workers-logs/#invocation-logs).
- **Tail Workers / Logpush** — CPU time and wall time appear at the top level of the [Workers Trace Events object](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/account/workers_trace_events/).
- **DevTools** — Use [CPU profiling with DevTools](https://developers.cloudflare.com/workers/observability/dev-tools/cpu-usage/) locally to identify CPU-intensive sections of your code.

---

## Memory

| Limit | Value |
| --- | --- |
| Memory per isolate | 128 MB |

Each [isolate](https://developers.cloudflare.com/workers/reference/how-workers-works/#isolates) can consume up to 128 MB of memory, including the JavaScript heap and [WebAssembly](https://developers.cloudflare.com/workers/runtime-apis/webassembly/) allocations. This limit is per-isolate, not per-invocation. A single isolate can handle many concurrent requests.

When an isolate exceeds 128 MB, the Workers runtime lets in-flight requests complete and creates a new isolate for subsequent requests. During extremely high load, the runtime may cancel some incoming requests to maintain stability.

#### Error: exceeded memory limit

When a Worker exceeds its memory limit, Cloudflare returns [Error 1102](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1102/#error-1102-worker-exceeded-resource-limits) to the client with the message `Worker exceeded resource limits`. In the dashboard, this appears as `Exceeded memory limit` in the **Errors by outcome** panel on the **Metrics** tab. In analytics and Logpush, the invocation outcome is `exceededMemory`.

You may also see the runtime error `Memory limit would be exceeded before EOF` when attempting to buffer a response body that exceeds the limit.

To resolve a memory limit error:

1. **Stream request and response bodies** — Use [`TransformStream`](https://developers.cloudflare.com/workers/runtime-apis/streams/transformstream/) or [`node:stream`](https://developers.cloudflare.com/workers/runtime-apis/nodejs/streams/) instead of buffering entire payloads in memory.
2. **Avoid large in-memory objects** — Store large data in [KV](https://developers.cloudflare.com/kv/), [R2](https://developers.cloudflare.com/r2/), or [D1](https://developers.cloudflare.com/d1/) instead of holding it in Worker memory.
3. **Update Zod** — If your Worker uses Zod, use [version 4.5.0 or later ↗](https://github.com/colinhacks/zod/releases/tag/v4.5.0). Earlier versions use substantially more memory per schema.
4. **Profile memory usage** — Use [memory profiling with DevTools](https://developers.cloudflare.com/workers/observability/dev-tools/memory-usage/) locally to identify leaks and high-memory allocations.

To view memory errors in the dashboard:

1. Go to **Workers & Pages**. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Select the Worker you want to investigate.
3. Go to **Metrics**. In the **Errors by outcome** panel, review `Exceeded memory limit`.

---

## Duration

Duration measures wall-clock time from start to end of a Worker invocation.

| Trigger type | Duration limit |
| --- | --- |
| HTTP request | No limit |
| [Cron Trigger](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | 15 min |
| [Durable Object Alarm](https://developers.cloudflare.com/durable-objects/api/alarms/) | 15 min |
| [Queue Consumer](https://developers.cloudflare.com/queues/configuration/javascript-apis/#consumer) | 15 min |

There is no hard limit on duration for HTTP-triggered Workers. As long as the client remains connected, the Worker can continue processing, making subrequests, and streaming a response body. When the client disconnects or the response is complete, tasks associated with that request may be canceled. Use [`ctx.waitUntil()`](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil) to perform work after returning a response. `waitUntil()` can extend execution for up to 30 seconds after the response is sent or the client disconnects.

### Runtime updates

Cloudflare regularly updates the Workers runtime. During routine updates, processes running the previous version of the Workers runtime give existing Workers requests and connections up to 20 minutes to finish. This includes streaming HTTP responses and WebSocket connections.

Once the updated version of the Workers runtime is ready, it handles new incoming HTTP requests. Processes running the previous version stop accepting these requests and drain existing work during their grace period.

The grace period applies to each process running the previous version, not to each request. When it ends, that process terminates its remaining requests and connections.

Crashes, resource pressure, and shutdowns can interrupt work earlier. Design long-running applications to handle disconnections and safely retry interrupted work.

---

## Daily requests

Workers scale automatically across the Cloudflare global network. There is no general limit on requests per second.

Accounts on the Workers Free plan have a daily request limit of 100,000 requests, resetting at midnight UTC. When a Worker exceeds this limit, Cloudflare returns **Error 1027**.

| Route mode | Behavior |
| --- | --- |
| Fail open | Bypasses the Worker. Requests behave as if no Worker is configured. |
| Fail closed | Returns a Cloudflare `1027` error page. Use this for security-critical Workers. |

You can configure the fail mode by toggling the corresponding [route](https://developers.cloudflare.com/workers/configuration/routing/routes/).

---

## Subrequests

A subrequest is any request a Worker makes using the [Fetch API](https://developers.cloudflare.com/workers/runtime-apis/fetch/) or to Cloudflare services like [R2](https://developers.cloudflare.com/r2/), [KV](https://developers.cloudflare.com/kv/), or [D1](https://developers.cloudflare.com/d1/).

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| Subrequests per invocation | 50 | 10,000 (up to 10M) |
| Subrequests to internal services | 1,000 | Matches configured limit (default 10,000) |

Each subrequest in a redirect chain counts against this limit. The total number of subrequests may exceed the number of `fetch()` calls in your code. You can change the subrequest limit per Worker using the [`limits` configuration](https://developers.cloudflare.com/workers/wrangler/configuration/#limits) in your Wrangler configuration file.

There is no set time limit on individual subrequests. As long as the client remains connected, the Worker can continue making subrequests. When the client disconnects or the response is complete, outstanding work may be canceled unless it is passed to [`ctx.waitUntil()`](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil), which can extend execution for up to 30 seconds.

### Worker-to-Worker subrequests

Use [Service Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) to send requests from one Worker to another on your account without going over the Internet.

Using global [`fetch()`](https://developers.cloudflare.com/workers/runtime-apis/fetch/) to call another Worker on the same [zone](https://developers.cloudflare.com/fundamentals/concepts/accounts-and-zones/#zones) without service bindings fails. Workers accept requests sent to a [Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/#worker-to-worker-communication).

---

## Simultaneous open connections

Each Worker invocation can have up to six connections simultaneously waiting for response headers. The following API calls count toward this limit while the initial connection is being established and the server has not yet responded:

- `fetch()` method of the [Fetch API](https://developers.cloudflare.com/workers/runtime-apis/fetch/)
- `get()`, `put()`, `list()`, and `delete()` methods of [Workers KV namespace objects](https://developers.cloudflare.com/kv/api/)
- `put()`, `match()`, and `delete()` methods of [Cache objects](https://developers.cloudflare.com/workers/runtime-apis/cache/)
- `list()`, `get()`, `put()`, `delete()`, and `head()` methods of [R2](https://developers.cloudflare.com/r2/)
- `send()` and `sendBatch()` methods of [Queues](https://developers.cloudflare.com/queues/)
- Opening a TCP socket using the [`connect()`](https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/) API

Outbound WebSocket connections also count toward this limit.

Once response headers arrive for a connection, it no longer counts toward the six-connection limit. This means a Worker can have many connections open simultaneously, as long as no more than six are in the initial "waiting for headers" phase at the same time. If a seventh connection is attempted while six are already waiting for headers, it is queued until one of the existing connections receives its response headers.

If you use `fetch()` but do not need the response body, calling `response.body.cancel()` is still good practice to free memory:

*src/index.jsjs*

```js
const response = await fetch(url);

// Only read the response body for successful responses
if (response.status <= 299) {
	// Call response.json(), response.text() or otherwise process the body
} else {
	// Explicitly cancel it
	response.body.cancel();
}
```

*src/index.tsts*

```ts
const response = await fetch(url);

// Only read the response body for successful responses
if (response.status <= 299) {
	// Call response.json(), response.text() or otherwise process the body
} else {
	// Explicitly cancel it
	response.body.cancel();
}
```

Note

The runtime measures simultaneous open connections from the top-level request. Workers triggered via [Service bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) share the same connection limit.

---

## Environment variables

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| Variables per Worker (secrets + text) | 64 | 128 |
| Variable size | 5 KB | 5 KB |
| Variables per account | No limit | No limit |

---

## Worker size

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| Worker size (uncompressed) | 64 MiB | 64 MiB |

There is no compressed size limit. Only the uncompressed bundle size counts.

Larger Worker bundles can impact startup time. To check your Worker bundle size:

```sh
wrangler deploy --outdir bundled/ --dry-run
```

```sh
Total Upload: 259.61 KiB / gzip: 47.23 KiB
```

The `Total Upload` value is your uncompressed bundle size. The `gzip` value is shown for reference but is not a limit.

To reduce Worker size:

- Remove unnecessary dependencies and packages.
- Store configuration files, static assets, and binary data in [KV](https://developers.cloudflare.com/kv/), [R2](https://developers.cloudflare.com/r2/), [D1](https://developers.cloudflare.com/d1/), or [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) instead of bundling them.
- Split functionality across multiple Workers using [Service bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/).

---

## Worker startup time

| Limit | Value |
| --- | --- |
| Startup time | 1 second |

A Worker must parse and execute its global scope (top-level code outside of handlers) within 1 second. Larger bundles and expensive initialization code in global scope increase startup time.

When the platform rejects a deployment because the Worker exceeds the startup time limit, the validation returns the error `Script startup exceeded CPU time limit` (error code `10021`). Wrangler automatically generates a CPU profile that you can import into Chrome DevTools or open in VS Code. Refer to [`wrangler check startup`](https://developers.cloudflare.com/workers/wrangler/commands/workers/#startup) for more details.

To measure startup time, run `npx wrangler@latest deploy` or `npx wrangler@latest versions upload`. Wrangler reports `startup_time_ms` in the output.

To reduce startup time, avoid expensive work in global scope. Move initialization logic into your handler or to build time. For example, generating or consuming a large schema at the top level is a common cause of exceeding this limit.

Request a limit increase

Open [Limits in the Cloudflare dashboard ↗](https://dash.cloudflare.com/?to=/:account/limits-usage). To find it from your account, go to **Settings** > **Limits** under **Manage account**.

Select **Request increase**, then choose the product and limit. If the product is listed but the limit is missing, select **Other** and describe the limit.

If Cloudflare can increase the limit, we will contact you with next steps.

---

## Number of Workers

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| Workers per account | 100 | 500<sup>[1](#user-content-fn-1)</sup> |

If you are building a platform where your end customers deploy their own sites or applications, use [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/), which runs an unlimited number of user Workers.

---

## Versions

| Limit | Value |
| --- | --- |
| Version retention | 30 days |
| Versions always kept | 100 most recent, plus any deployed version |
| Versions available to deploy or roll back to | 100 most recent |

Versions older than 30 days are deleted, unless they are one of the Worker's 100 most recent versions or are currently deployed.

You can only deploy, create a gradual deployment with, or roll back to the 100 most recent versions of a Worker.

For more information, refer to [Version retention](https://developers.cloudflare.com/workers/versions-and-deployments/#version-retention).

---

## Routes and domains

| Limit | Value |
| --- | --- |
| [Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) per zone | 1,000 |
| Routes per zone ([`wrangler dev --remote`](#routes-remote-dev)) | 50 |
| [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) per zone | 100 |
| Routed zones per Worker | 1,000 |

### Routes with `wrangler dev --remote`

When you run a [remote development](https://developers.cloudflare.com/workers/local-development/#remote-bindings) session using the `--remote` flag, Cloudflare enforces a limit of 50 routes per zone. The Quick Editor in the Cloudflare dashboard also uses `wrangler dev --remote`, so the same limit applies.

If your zone has more than 50 routes, you cannot run a remote session until you remove routes to get under the limit.

If you require more than 1,000 routes or 1,000 routed zones per Worker, consider using [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/). If you require more than 100 custom domains per zone, consider using a wildcard [route](https://developers.cloudflare.com/workers/configuration/routing/routes/).

---

## Cache API limits

| Feature | Workers Free | Workers Paid |
| --- | --- | --- |
| Maximum object size | 512 MB | 512 MB |
| Calls per request | 50 | 1,000 |

Calls per request is the number of `put()`, `match()`, or `delete()` Cache API calls per request. This shares the same quota as subrequests (`fetch()`).

Note

The size of chunked response bodies (`Transfer-Encoding: chunked`) is not known in advance. Calling `.put()` with such a response blocks subsequent `.put()` calls until the current one completes.

---

## Log size

| Limit | Value |
| --- | --- |
| Log data per request | 256 KB |

This limit covers all data emitted via `console.log()` statements, exceptions, request metadata, and headers for a single request. After exceeding this limit, the system does not record additional context for that request in logs, tail logs, or [Tail Workers](https://developers.cloudflare.com/workers/observability/logs/tail-workers/).

Refer to the [Workers Trace Event Logpush documentation](https://developers.cloudflare.com/workers/observability/logs/logpush/#limits) for limits on fields sent to Logpush destinations.

---

## Image Resizing with Workers

Refer to the [Image Resizing documentation](https://developers.cloudflare.com/images/optimization/transformations/url/) for limits that apply when using Image Resizing with Workers.

---

## Static Assets

| Limit | Workers Free | Workers Paid |
| --- | --- | --- |
| Files per Worker version | 20,000 | 100,000 |
| Individual file size | 25 MiB | 25 MiB |
| `_headers` rules | 100 | 100 |
| `_headers` characters per line | 2,000 | 2,000 |
| `_redirects` static redirects | 2,000 | 2,000 |
| `_redirects` dynamic redirects | 100 | 100 |
| `_redirects` total | 2,100 | 2,100 |
| `_redirects` characters per rule | 1,000 | 1,000 |

Note

To use the increased file count limits in Wrangler, you must use version 4.34.0 or higher.

---

## Unbound and Bundled plan limits

Note

Unbound and Bundled plans have been deprecated and are no longer available for new accounts.

If your Worker is on an Unbound plan, limits match the Workers Paid plan.

If your Worker is on a Bundled plan, limits match the Workers Paid plan with these exceptions:

| Feature | Bundled plan limit |
| --- | --- |
| Subrequests | 50/request |
| CPU time (HTTP requests) | 50 ms |
| CPU time (Cron Triggers) | 50 ms |
| Cache API calls/request | 50 |

Bundled plan Workers have no duration limits for [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/), [Durable Object Alarms](https://developers.cloudflare.com/durable-objects/api/alarms/), or [Queue Consumers](https://developers.cloudflare.com/queues/configuration/javascript-apis/#consumer).

---

## Wall time limits by invocation type

Wall time (also called wall-clock time) is the total elapsed time from the start to end of an invocation, including time spent waiting on network requests, I/O, and other asynchronous operations. This is distinct from [CPU time](https://developers.cloudflare.com/workers/platform/limits/#cpu-time), which only measures time the CPU spends actively executing your code.

The following table summarizes the wall time limits for different types of Worker invocations across the developer platform:

| Invocation type | Wall time limit | Details |
| --- | --- | --- |
| Incoming HTTP request | Unlimited | No hard limit while the client remains connected. Workers requests are subject to the [grace period for runtime updates](https://developers.cloudflare.com/workers/platform/limits/#runtime-updates). A Worker that is still streaming a response body remains active. [`waitUntil()`](https://developers.cloudflare.com/workers/runtime-apis/context/#waituntil) extends execution for up to 30 seconds after the response or disconnect. |
| [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) | 15 minutes | Scheduled Workers have a maximum wall time of 15 minutes per invocation. |
| [Queue consumers](https://developers.cloudflare.com/queues/configuration/javascript-apis/#consumer) | 15 minutes | Each consumer invocation has a maximum wall time of 15 minutes. |
| [Durable Object alarm handlers](https://developers.cloudflare.com/durable-objects/api/alarms/) | 15 minutes | Alarm handler invocations have a maximum wall time of 15 minutes. |
| [Durable Objects](https://developers.cloudflare.com/durable-objects/) (RPC / HTTP) | Unlimited | No hard limit while the caller stays connected to the Durable Object. Durable Objects remain active while a request, RPC call, response stream, WebSocket, or pending I/O is in flight. |
| [Workflows](https://developers.cloudflare.com/workflows/) (per step) | Unlimited | Each step can run for an unlimited wall time. Individual steps are subject to the configured [CPU time limit](https://developers.cloudflare.com/workers/platform/limits/#cpu-time). |

---

## Related resources

- [KV limits](https://developers.cloudflare.com/kv/platform/limits/)
- [Durable Object limits](https://developers.cloudflare.com/durable-objects/platform/limits/)
- [Queues limits](https://developers.cloudflare.com/queues/platform/limits/)
- [Workers errors reference](https://developers.cloudflare.com/workers/observability/errors/)

## Footnotes

1. If you need a higher Worker limit, use [Workers for Platforms](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/). [↩](#user-content-fnref-1) [↩<sup>2</sup>](#user-content-fnref-1-2)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/platform/limits/#page","headline":"Limits","description":"Cloudflare Workers plan and platform limits.","url":"https://developers.cloudflare.com/workers/platform/limits/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/platform/limits/og.png?v=58be33e8c39614b7","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 7 · 16:09:12</summary>

````text
Fetched https://developers.cloudflare.com/workers/configuration/placement/ from a non-preapproved source (HTTP 200 OK, text/markdown, 28066 characters).
<fetched-web-content>
---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Control where your Worker runs to reduce latency.
title: Placement
image: https://developers.cloudflare.com/workers/configuration/placement/og.png?v=1bd74349c7db3306
---

[Skip to content](#main-content)

> Documentation Index  
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt  
> Use this file to discover all available pages before exploring further.

# Placement

By default, [Workers](https://developers.cloudflare.com/workers/) and [Pages Functions](https://developers.cloudflare.com/pages/functions/) run in a data center closest to where the request was received. If your Worker makes requests to back-end infrastructure such as databases or APIs, it may be more performant to run that Worker closer to your back-end than the end user.

```jsonc
{
	"placement": {
		// Use one of the following options (mutually exclusive):
		"mode": "smart", // Cloudflare automatically places your Worker closest to the upstream with the most requests
		"region": "gcp:us-east4", // Explicit cloud region to run your Worker closest to - e.g. "gcp:us-east4" or "aws:us-east-1"
		"host": "db.example.com:5432", // A host to probe (TCP/layer 4) - e.g. a database host - and place your Worker closest to
		"hostname": "api.example.com", // A hostname to probe (HTTP/layer 7) - e.g. an API endpoint - and place your Worker closest to
	},
}
```

```toml
[placement]
mode = "smart"
region = "gcp:us-east4"
host = "db.example.com:5432"
hostname = "api.example.com"
```

Placement can reduce the overall latency of a Worker request by minimizing roundtrip latency of requests between your Worker and back-end services. You can achieve single-digit millisecond latency to databases, APIs, and other services running in legacy cloud infrastructure.

| Option | Best for | Configuration |
| --- | --- | --- |
| **Smart** | Multiple back-end services, or unknown infrastructure locations | `mode = "smart"` |
| **Region** | Single back-end service in a known cloud region | `region` |
| **Host** | Single back-end service not in a major cloud provider | `host` or `hostname` |

## Understand placement

Consider a user in Sydney, Australia accessing an application running on Workers. This application makes multiple round trips to a database in Frankfurt, Germany.

![A user located in Sydney, AU connecting to a Worker in the same region which then makes multiple round trips to a database located in Frankfurt, DE. ](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1292,height=414,format=webp/_astro/workers-smart-placement-disabled.CgvAE24H.png)

The latency from multiple round trips between Sydney and Frankfurt adds up. By placing the Worker near the database, Cloudflare reduces the total request duration.

![A user located in Sydney, AU connecting to a Worker in Frankfurt, DE which then makes multiple round trips to a database also located in Frankfurt, DE. ](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1338,height=396,format=webp/_astro/workers-smart-placement-enabled.D6RN33at.png)

## Enable Smart Placement

Smart Placement automatically analyzes your Worker's traffic patterns and places it in an optimal location. Use Smart Placement when:

- Your Worker connects to multiple back-end services
- You do not know the exact location of your infrastructure
- Your back-end services are distributed or replicated

Smart Placement is enabled on a per-Worker basis. Once enabled, it analyzes the request duration of the Worker in different Cloudflare locations on a regular basis.

For each candidate location, Smart Placement considers the Worker's performance and the network latency added by forwarding the request. If a candidate location is significantly faster, the request is forwarded there. Otherwise, the Worker runs in the default location closest to the request.

Smart Placement only considers locations where the Worker has previously run. It cannot place your Worker in a location that does not normally receive traffic.

### Enable smart placement

Smart Placement is available on all Workers plans.

#### Configure with Wrangler

Add the following to your Wrangler configuration file:

```jsonc
{
	"placement": {
		"mode": "smart",
	},
}
```

```toml
[placement]
mode = "smart"
```

Smart Placement may take up to 15 minutes to analyze your Worker after deployment.

#### Configure in the dashboard

1. Go to **Workers & Pages**. [Go to **Workers & Pages** ↗](https://dash.cloudflare.com/?to=/:account/workers-and-pages)
2. Select your Worker.
3. Go to **Settings** > **General**.
4. Under **Placement**, select **Smart**.

Smart Placement requires consistent traffic to the Worker from multiple locations to make a placement decision. The analysis process may take up to 15 minutes.

### Check placement status

Query your Worker's placement status through the Workers API:

```bash
curl -X GET https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/workers/services/$WORKER_NAME \
-H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
-H "Content-Type: application/json" | jq .
```

Possible placement states:

| Status | Description |
| --- | --- |
| *(not present)* | The Worker has not been analyzed yet. It runs in the default location closest to the request. |
| `SUCCESS` | The Worker was analyzed and will be optimized by Smart Placement. |
| `INSUFFICIENT_INVOCATIONS` | The Worker has not received enough requests from multiple locations to make a placement decision. |
| `UNSUPPORTED_APPLICATION` | Smart Placement made the Worker slower and reverted the placement. This state is rare (fewer than 1% of Workers). |

### Review request duration analytics

Once Smart Placement is enabled, data about request duration is collected. Request duration is measured at the data center closest to the end user. By default, 1% of requests are not routed with Smart Placement to serve as a baseline for comparison.

To measure the impact of Smart Placement, query the `workerPlacementAdaptiveGroups` dataset with the [GraphQL Analytics API](https://developers.cloudflare.com/analytics/graphql-api/). The `placementUsed` dimension shows whether Smart Placement routed each request. The following query returns the P90 request duration by client data center, with and without Smart Placement:

```graphql
query GetWorkerPlacementPerformance(
  $accountTag: String!
  $scriptName: String
  $datetimeStart: Time
  $datetimeEnd: Time
) {
  viewer {
    accounts(filter: { accountTag: $accountTag }) {
      workerPlacementAdaptiveGroups(
        limit: 10000
        filter: {
          scriptName: $scriptName
          datetime_geq: $datetimeStart
          datetime_leq: $datetimeEnd
        }
      ) {
        quantiles {
          requestDurationP90
        }
        dimensions {
          placementUsed
          clientColoCode
        }
      }
    }
  }
}
```

## Configure explicit Placement Hints

Placement Hints let you explicitly specify where your Worker runs. Use Placement Hints when:

- You know the exact location of your back-end infrastructure
- Your Worker connects to a single database, API, or service
- Your infrastructure is single-homed (not replicated or anycasted)

Examples include a primary database, a virtual machine, or a Kubernetes cluster in a specific region. Reducing round-trip latency from 20 to 30 milliseconds per query to 1 to 3 milliseconds improves response times.

Note

Workers run on [Cloudflare's global network ↗](https://www.cloudflare.com/network/), not inside cloud provider regions. Placement Hints run your Worker in the data center with the lowest latency to your specified cloud region. At extremely high request volumes (hundreds of thousands of requests per second or more), Cloudflare may run instances across a more distributed area to balance traffic.

### Specify a cloud region

If your infrastructure runs in AWS, GCP, or Azure, set the `placement.region` property using the format `{provider}:{region}`:

```jsonc
{
	"placement": {
		"region": "aws:us-east-1", // Explicit cloud region to run your Worker closest to - e.g. "gcp:us-east4" or "aws:us-east-1"
	},
}
```

```toml
[placement]
region = "aws:us-east-1"
```

Cloudflare maps your specified cloud region to the data center with the lowest latency to that region. Cloudflare automatically adjusts placement to account for network maintenance or changes, so you do not need to specify failover regions.

### Specify a host endpoint

If your infrastructure is not in a major cloud provider, you can specify an endpoint for Cloudflare to probe. Cloudflare will triangulate the position of your external host and place Workers in a nearby region.

Note

Host-based placement is experimental.

Set `placement.host` to identify a layer 4 service. Cloudflare uses TCP CONNECT checks to measure latency and selects the best data center.

```jsonc
{
	"placement": {
		"host": "my_database_host.com:5432", // A host to probe (TCP/layer 4) - e.g. a database host - and place your Worker closest to
	},
}
```

```toml
[placement]
host = "my_database_host.com:5432"
```

Set `placement.hostname` to identify a layer 7 service. Cloudflare uses HTTP HEAD checks to measure latency and selects the best data center.

```jsonc
{
	"placement": {
		"hostname": "my_api_server.com", // A hostname to probe (HTTP/layer 7) - e.g. an API endpoint - and place your Worker closest to
	},
}
```

```toml
[placement]
hostname = "my_api_server.com"
```

Probes are sent from public IP ranges, not Cloudflare IP ranges. Cloudflare rechecks service location at regular intervals. These probes locate single-homed resources and do not work correctly for broadcast, anycast, multicast, or replicated resources.

### List supported regions

Placement Hints support Amazon Web Services (AWS), Google Cloud Platform (GCP), and Microsoft Azure region identifiers:

| Provider | Format | Examples |
| --- | --- | --- |
| AWS | `aws:{region}` | `aws:us-east-1`, `aws:us-west-2`, `aws:eu-central-1` |
| GCP | `gcp:{region}` | `gcp:us-east4`, `gcp:europe-west1`, `gcp:asia-east1` |
| Azure | `azure:{region}` | `azure:westeurope`, `azure:eastus`, `azure:southeastasia` |

For a full list of region codes, refer to [AWS regions ↗](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html), [GCP regions ↗](https://cloud.google.com/compute/docs/regions-zones), or [Azure regions ↗](https://learn.microsoft.com/en-us/azure/reliability/regions-list).

## Placement behavior

Smart Placement and Placement Hints share the same runtime behavior.

### Review limitations

The following limitations apply to both Smart Placement and Placement Hints:

- Placement only affects the execution of [`fetch()` event handlers](https://developers.cloudflare.com/workers/runtime-apis/handlers/fetch/) on a Worker's default entrypoint. It does not affect [RPC methods](https://developers.cloudflare.com/workers/runtime-apis/rpc/), [named entrypoints](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints), or [`scheduled()` handlers](https://developers.cloudflare.com/workers/runtime-apis/handlers/scheduled/).
  - Workers without a `fetch()` event handler are ignored by placement.
  - [Static assets](https://developers.cloudflare.com/workers/static-assets/) are always served from the location nearest to the incoming request. If your code retrieves assets via the [static assets binding](https://developers.cloudflare.com/workers/static-assets/binding/), assets are served from the location where your Worker runs.
- Placement does not forward [`ctx.props`](https://developers.cloudflare.com/workers/runtime-apis/context/#props) across remote hops. On a remote hop, `ctx.props` is `{}`, while local calls keep their `props`. Pass caller metadata in request headers or the request body instead. If your Worker relies on `ctx.props`, call it through [RPC methods](https://developers.cloudflare.com/workers/runtime-apis/rpc/) or a [named entrypoint](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints), which placement does not affect.

### `cf-placement` header

Cloudflare adds a `cf-placement` response header when placement is enabled. Use this header to check whether a request was routed with placement and where the Worker executed.

The header value includes a placement type and an airport code indicating the execution data center:

- `remote-LHR` — The request was routed with placement to a data center near London.
- `local-EWR` — The request ran in the ingress data center near Newark without a remote placement hop.

Inside a placed Worker, [`request.cf.colo`](https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties) reports where the request entered Cloudflare's network, not where the Worker ran. Check the `cf-placement` response header (`remote-<COLO>` or `local-<COLO>`) to verify the execution location.

Caution

The `cf-placement` header may be removed before Smart Placement exits beta.

## Multiple Workers

For full-stack applications, split edge work like authentication and routing from back-end work like database queries. Connect the two Workers with an [HTTP Service Binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/http/) that calls `fetch()` on the placed Worker's default entrypoint.

![Smart Placement and Service Bindings](https://developers.cloudflare.com/cdn-cgi/image/onerror=redirect,width=1444,height=692,format=webp/_astro/smart-placement-service-bindings.Ce58BYeF.png)

Enable placement on your back-end Worker to invoke it close to your database, while the edge Worker handles authentication close to the user.

Note

Use `fetch()` on the default entrypoint, not [RPC methods](https://developers.cloudflare.com/workers/runtime-apis/rpc/) or [named entrypoints](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/rpc/#named-entrypoints), which always run in the caller's location. Pass caller metadata like a user ID in headers or the request body, because [`ctx.props`](https://developers.cloudflare.com/workers/runtime-apis/context/#props) resets to `{}` on remote hops.

### Example: Edge authentication with a placed back-end

This example shows two Workers:

- `auth-worker` — runs at the edge (no placement), handles authentication, and forwards requests with `env.APP.fetch()`
- `app-worker` — placed near your database, handles data queries in its default `fetch()` handler

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "auth-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-29",
  	env: {
  		APP: bindings.worker({ worker: "app-worker" }),
  	},
  },
});
```

Wrangler

```jsonc
{
	"name": "auth-worker",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-29",
	"upload_source_maps": true,
	"services": [{ "binding": "APP", "service": "app-worker" }],
}
```

```toml
name = "auth-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-29"
upload_source_maps = true

[[services]]
binding = "APP"
service = "app-worker"
```

*auth-worker/src/index.tsts*

```ts
interface Env {
	APP: Fetcher;
}

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const authHeader = request.headers.get("Authorization");
		if (!authHeader?.startsWith("Bearer ")) {
			return new Response("Unauthorized", { status: 401 });
		}

		const userId = await validateToken(authHeader.slice(7));
		if (!userId) {
			return new Response("Invalid token", { status: 403 });
		}

		// Call the placed back-end Worker's default fetch() handler.
		// Pass metadata in headers or the body because ctx.props resets to {} on remote hops.
		const headers = new Headers(request.headers);
		headers.set("X-User-Id", userId);
		const placedRequest = new Request(request, { headers });

		return env.APP.fetch(placedRequest);
	},
};

async function validateToken(token: string): Promise<string | null> {
	return token === "valid" ? "user-123" : null;
}
```

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "app-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-29",
  	workersDev: false,
  	previewUrls: false,
  	placement: {
  		region: "aws:us-east-1",
  	},
  	env: {
  		DB: bindings.d1({ name: "my-database" }),
  	},
  },
});
```

Wrangler

```jsonc
{
	"name": "app-worker",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-29",
	"workers_dev": false,
	"preview_urls": false,
	"upload_source_maps": true,
	"placement": {
		// Use one of the following options (mutually exclusive):
		// "mode": "smart", // Cloudflare automatically places your Worker closest to the upstream with the most requests
		"region": "aws:us-east-1", // Explicit cloud region to run your Worker closest to (for example, "gcp:us-east4" or "aws:us-east-1")
		// "host": "db.example.com:5432", // A host to probe (TCP/layer 4), such as a database host
		// "hostname": "api.example.com", // A hostname to probe (HTTP/layer 7), such as an API endpoint
	},
	"d1_databases": [
		{
			"binding": "DB",
			"database_name": "my-database",
			"database_id": "<DATABASE_ID>",
		},
	],
}
```

```toml
name = "app-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-29"
workers_dev = false
preview_urls = false
upload_source_maps = true

[placement]
region = "aws:us-east-1"

[[d1_databases]]
binding = "DB"
database_name = "my-database"
database_id = "<DATABASE_ID>"
```

*app-worker/src/index.tsts*

```ts
interface Env {
	DB: D1Database;
}

export default {
	// Default fetch() handler runs near your database - multiple queries stay fast
	async fetch(request: Request, env: Env): Promise<Response> {
		// Safe because workers_dev and preview_urls are false and no public routes are configured
		const userId = request.headers.get("X-User-Id");
		if (!userId) {
			return new Response("Missing user ID", { status: 400 });
		}

		const url = new URL(request.url);

		if (url.pathname === "/user") {
			const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?")
				.bind(userId)
				.first();
			return Response.json(user);
		}

		if (url.pathname === "/listings") {
			// Multiple round-trips to the DB are low-latency when placed nearby
			const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?")
				.bind(userId)
				.first();
			const listings = await env.DB.prepare(
				"SELECT * FROM listings WHERE owner_id = ?",
			)
				.bind(userId)
				.all();
			const reviews = await env.DB.prepare(
				"SELECT * FROM reviews WHERE listing_id IN (SELECT id FROM listings WHERE owner_id = ?)",
			)
				.bind(userId)
				.all();

			return Response.json({
				user,
				listings: listings.results,
				reviews: reviews.results,
			});
		}

		return new Response("Not found", { status: 404 });
	},
};
```

`auth-worker` runs at the edge to reject unauthorized requests quickly. It forwards authenticated requests through `env.APP.fetch()` to `app-worker`, which runs near your database. Turning off `workers.dev` and [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) with no public routes keeps `app-worker` private, so only `auth-worker` can set `X-User-Id`. Set `preview_urls` (`previewUrls` in `cloudflare.config.ts`) to `false` on existing Workers too, because setting `workers_dev` to `false` alone leaves existing Version URLs active.

### Durable Objects

[Durable Objects](https://developers.cloudflare.com/durable-objects/) provide automatic placement without configuration. Queries to a Durable Object's embedded [SQLite database](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) are effectively [zero-latency ↗](https://blog.cloudflare.com/sqlite-in-durable-objects/) because compute runs in the same process as the data.

Do as much work as possible within the Durable Object and return a composite result, rather than making multiple round-trips from your Worker:

*src/index.tsts*

```ts
import { DurableObject } from "cloudflare:workers";

type Session = { id: string; user_id: string; created_at: number };
type PromptHistory = {
	id: string;
	session_id: string;
	role: string;
	content: string;
};

export class AgentHistory extends DurableObject {
	async getSessionContext(sessionId: string) {
		// All queries execute with zero network latency — compute and data are colocated
		const session = this.ctx.storage.sql
			.exec<Session>("SELECT * FROM sessions WHERE id = ?", sessionId)
			.one();
		const prompts = this.ctx.storage.sql
			.exec<PromptHistory>(
				"SELECT * FROM prompt_history WHERE session_id = ? ORDER BY created_at",
				sessionId,
			)
			.toArray();

		return { session, prompts };
	}
}
```

## Scheduled handlers (Cron Triggers)

[`scheduled()` handlers](https://developers.cloudflare.com/workers/runtime-apis/handlers/scheduled/) invoked by [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/) are not placed directly. They run on underutilized machines across Cloudflare's network regardless of your Placement configuration.

To run scheduled work in a placed location, add a [Service Binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/) to the same Worker (or a separate placed Worker) and call `await env.SELF.fetch(...)` from `scheduled()`. That routes the work through the placed default `fetch()` handler.

Use an explicit [Placement Hint](#configure-explicit-placement-hints) (`region`, `host`, or `hostname`) instead of `mode: "smart"` for low-traffic or cron-only Workers. Smart Placement needs steady `fetch()` traffic from multiple locations to optimize routing — otherwise it reports `INSUFFICIENT_INVOCATIONS` and runs locally.

The following content appears twice: first for the Cloudflare CLI (`cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

Cloudflare CLI

*cloudflare.config.tsts*

```ts
import { bindings, defineConfig, triggers } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
  	name: "my-cron-worker",
  	entrypoint,
  	// Set this to today's date
  	compatibilityDate: "2026-12-29",
  	workersDev: false,
  	previewUrls: false,
  	placement: {
  		region: "aws:us-east-1",
  	},
  	triggers: [triggers.scheduled({ schedule: "*/15 * * * *" })],
  	env: {
  		SELF: bindings.worker({ worker: "my-cron-worker" }),
  	},
  },
});
```

Wrangler

```jsonc
{
	"name": "my-cron-worker",
	"main": "src/index.ts",
	// Set this to today's date
	"compatibility_date": "2026-12-29",
	"workers_dev": false,
	"preview_urls": false,
	"triggers": {
		"crons": ["*/15 * * * *"],
	},
	"placement": {
		"region": "aws:us-east-1",
	},
	"services": [{ "binding": "SELF", "service": "my-cron-worker" }],
}
```

```toml
name = "my-cron-worker"
main = "src/index.ts"
# Set this to today's date
compatibility_date = "2026-12-29"
workers_dev = false
preview_urls = false

[triggers]
crons = [ "*/15 * * * *" ]

[placement]
region = "aws:us-east-1"

[[services]]
binding = "SELF"
service = "my-cron-worker"
```

*src/index.jsjs*

```js
export default {
	async scheduled(controller, env, ctx) {
		// Route scheduled work through the placed default fetch() handler
		const response = await env.SELF.fetch("https://internal/cron", {
			method: "POST",
			headers: { "X-Cron": controller.cron },
		});

		await response.body?.cancel();

		if (!response.ok) {
			throw new Error(`Scheduled job failed with status ${response.status}`);
		}
	},

	async fetch(request, env) {
		// Runs in the data center selected by the Placement Hint
		const cron = request.headers.get("X-Cron");
		// Perform database queries or back-end API calls here
		return new Response(`Processed cron: ${cron ?? "manual"}`);
	},
};
```

*src/index.tsts*

```ts
interface Env {
	SELF: Fetcher;
}

export default {
	async scheduled(
		controller: ScheduledController,
		env: Env,
		ctx: ExecutionContext,
	): Promise<void> {
		// Route scheduled work through the placed default fetch() handler
		const response = await env.SELF.fetch("https://internal/cron", {
			method: "POST",
			headers: { "X-Cron": controller.cron },
		});

		await response.body?.cancel();

		if (!response.ok) {
			throw new Error(`Scheduled job failed with status ${response.status}`);
		}
	},

	async fetch(request: Request, env: Env): Promise<Response> {
		// Runs in the data center selected by the Placement Hint
		const cron = request.headers.get("X-Cron");
		// Perform database queries or back-end API calls here
		return new Response(`Processed cron: ${cron ?? "manual"}`);
	},
};
```

Turning off `workers.dev` and [Version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/) with no public routes blocks external requests from hitting `/cron`. Set `preview_urls` (`previewUrls` in `cloudflare.config.ts`) to `false` on existing Workers too, because setting `workers_dev` to `false` alone leaves existing Version URLs active. If this Worker also serves public traffic, check a shared secret header before running scheduled work.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/configuration/placement/#page","headline":"Placement","description":"Control where your Worker runs to reduce latency.","url":"https://developers.cloudflare.com/workers/configuration/placement/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/configuration/placement/og.png?v=1bd74349c7db3306","dateModified":"2026-12-22","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 8 · 16:09:13</summary>

```text
Fetched https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages from a non-preapproved source (HTTP 200 OK, text/markdown, 2530 characters).
<fetched-web-content>
# What is GitHub Pages?

You can use GitHub Pages to host a website about yourself, your organization, or your project directly from a repository on GitHub.

## About GitHub Pages

GitHub Pages is a static site hosting service that takes HTML, CSS, and JavaScript files straight from a repository on GitHub, optionally runs the files through a build process, and publishes a website. You can see examples of GitHub Pages sites in the [GitHub Pages examples collection](https://github.com/collections/github-pages-examples).

## Types of GitHub Pages sites

There are two types of GitHub Pages sites. Sites associated with a user or organization account, and sites for a specific project.

<table>
<thead>
<tr>
<th>Property</th>
<th>User and organization sites</th>
<th>Project sites</th>
</tr>
</thead>
<tbody>
<tr>
<th>Source files</th>
<td>Must be stored in a repository named <code>&lt;owner&gt;.github.io</code>, where <code>&lt;owner&gt;</code> is the personal or organization account name</td>
<td>Stored in a folder within the repository that contains the project&#39;s code</td>
</tr>
<tr>
<th>Limits</th>
<td>Maximum of one pages site per account</td>
<td>Maximum of one pages site per repository</td>
</tr>

<tr>
<th>Default site location</th>
<td><code>http(s)://&lt;owner&gt;.github.io</code></td>
<td><code>http(s)://&lt;owner&gt;.github.io/&lt;repositoryname&gt;</code></td>
</tr>

</tbody>
</table>

### Hosting on your own custom domain

You can host your site on GitHub's `github.io` domain or your own custom domain. See [Configuring a custom domain for your GitHub Pages site](/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Data collection

When a GitHub Pages site is visited, the visitor's IP address is logged and stored for security purposes, regardless of whether the visitor has signed into GitHub or not. For more information about GitHub's security practices, see [GitHub Privacy Statement](/en/site-policy/privacy-policies/github-general-privacy-statement).

## Further reading

* [GitHub Pages](https://github.com/skills/github-pages) on GitHub Skills
* [REST API endpoints for repositories](/en/rest/repos#pages)
* [Configuring a publishing source for your GitHub Pages site](/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
* [About custom domains and GitHub Pages](/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages#using-a-custom-domain-across-multiple-repositories)
</fetched-web-content>
```

</details>

### Helper · 29 December 2026, 16:09:32 IST

## 1. Netlify

**Free-plan region selection: not available on Free, per the docs.** The Region section says: "This feature is available on all Pro and Enterprise plans." The Pricing page's Free plan ("$0 forever") does not mention regions. Pro is listed at "$20//month with unlimited members".

**Mumbai: not listed.** The self-serve table has no India region. It lists `cmh`, `dub`, `fra`, `gru`, `iad`, `lhr`, `nrt`, `pdx`, `sfo`, `sin`, `syd` and `yul`. Support-assisted regions are `cdg` (Paris) and `mxp` (Milan), and the page says "please contact support." The default is `cmh` (US East, Ohio).

**Synchronous time limit: 60 seconds, not configurable.** The defaults table lists "Synchronous execution limit | 60 seconds | No". Scheduled is 30 seconds and background is 15 minutes.

**Functions overview:** no region or timeout values. It says "Last updated: Nov 10, 2026."

**Dates:** the Configuration page's "Last updated: Sep 17, 2026" came from the model summary of the page's second half, not verbatim text. Treat it as unconfirmed.

**Pages read:**
- https://docs.netlify.com/build/functions/overview/
- https://docs.netlify.com/build/functions/optional-configuration/ (truncated; the region table and defaults table were in the verbatim part)
- https://www.netlify.com/pricing/ (markdown copy, no date)

## 2. Render

**Regions: no India.** The page lists "Oregon, USA", "Ohio, USA", "Virginia, USA", "Frankfurt, Germany" and "Singapore." It also says "We'll continue to add regions over time." Region cannot be changed on an existing service: "Render doesn't currently support changing the region for an existing service or database."

**Free web service sleep:** "Render *spins down* a Free web service that goes 15 minutes without receiving any inbound traffic." Waking takes "about one minute." Free services also get "750 Free instance hours" per workspace per month. Filesystem changes are lost on spin-down.

**Credit card:** the page does not say a card is needed to create a free instance. It says that if you exhaust bandwidth, "If you haven't added a payment method, Render instead suspends all of your Free services." Without a card, build-minute overage disables new builds. Also, "Upgrading your workspace plan does _not_ remove limitations on Free instances."

**Dates:** none on either page.

**Pages read:**
- https://render.com/docs/regions (markdown copy)
- https://render.com/docs/free (markdown copy)

## 3. Cloudflare

**Free limits** (page `dateModified` 2026-12-22):
- Requests: "100,000/day" on Workers Free, resetting at midnight UTC.
- CPU time per HTTP request: 10 ms on Free, 5 min on Paid.
- Memory: 128 MB.
- Subrequests: 50 per request.
- Worker size: 64 MiB uncompressed.
- Startup time: 1 second.
- Duration for HTTP requests: "No limit" while the client stays connected.

**India pinning: no country-level pin.** The Placement page (`dateModified` 2026-12-22) offers three options:
- **Smart:** "Smart Placement is available on all Workers plans." It only considers locations the Worker has already run from.
- **Placement hint `region`:** format `{provider}:{region}`, e.g. `aws:us-east-1`, `gcp:asia-east1`, `azure:southeastasia`. Cloudflare "maps your specified cloud region to the data center with the lowest latency to that region."
- **Host/hostname probes:** marked "experimental."

The page gives no India example. A hint such as `aws:ap-south-1` would be the cloud-region form, but the docs do not confirm it or name any Indian data center. Placement affects only the `fetch()` handler; `scheduled()` handlers "are not placed directly." Static assets are always served from the nearest location.

**Pages read:**
- https://developers.cloudflare.com/workers/platform/limits/ (markdown copy)
- https://developers.cloudflare.com/workers/configuration/placement/ (markdown copy)

## 4. GitHub Pages

The page says: "GitHub Pages is a static site hosting service that takes HTML, CSS, and JavaScript files straight from a repository on GitHub, optionally runs the files through a build process, and publishes a website."

It does **not** contain an explicit "no server-side code" sentence. "Static only" is an inference from that description. It also says the visitor's IP address "is logged and stored for security purposes." No dates on the page.

**Page read:** https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages (markdown copy)

## Failures

None. All nine URLs returned HTTP 200. The Netlify Configuration page was truncated; the verbatim part covered the region and defaults tables, and the rest was summarised by a model.
