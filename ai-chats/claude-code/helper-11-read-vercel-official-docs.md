# Helper 11: Read Vercel official docs

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 16:09:01 IST to 29 December 2026, 16:09:24 IST |
| Contains | 8 tool calls |
| Agent ID | `agent-a57f72a82edf5f533` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 16:09:01 IST

Fetch these official Vercel docs and quote exact text with last-updated dates. State which failed.
1. https://vercel.com/docs/functions/configuring-functions/region — default region; can Hobby plan select a region such as bom1 (Mumbai); how (vercel.json "regions")
2. https://vercel.com/docs/regions — confirm bom1
3. https://vercel.com/docs/functions/configuring-functions/duration — default and max duration on Hobby
4. https://vercel.com/docs/plans/hobby — price, limits, commercial-use restriction
5. https://vercel.com/docs/deployment-protection — default protection: are production domains public by default on Hobby; are preview/generated URLs behind login
6. https://vercel.com/docs/functions/runtimes/node-js — /api directory without a framework, Web-standard handler signature (export function POST(request) or fetch export), supported Node versions
7. https://vercel.com/docs/environment-variables — server-side env vars, redeploy needed
8. https://vercel.com/docs/builds/configure-a-build — zero-config static output from the public directory with no framework/build step

<details>
<summary>Tool call 1 · WebFetch: https://vercel.com/docs/functions/configuring-functions/region · 16:09:03</summary>

**url:** `https://vercel.com/docs/functions/configuring-functions/region`

**prompt:**

```text
Quote exactly: the default region for Functions, whether Hobby plan users can select a region like bom1 (Mumbai), and how to set regions via vercel.json "regions". Also report the page's last-updated date verbatim if shown.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://vercel.com/docs/regions · 16:09:03</summary>

**url:** `https://vercel.com/docs/regions`

**prompt:** `Does this page list bom1 (Mumbai)? Quote the exact line(s) mentioning bom1 or Mumbai. Report the page's last-updated date verbatim if shown.`

</details>

<details>
<summary>Output of tool call 1 · 16:09:03</summary>

````text
Fetched https://vercel.com/docs/functions/configuring-functions/region (HTTP 200 OK, text/markdown, 8362 characters).
<fetched-web-content>
---
title: Configuring Regions for Vercel Functions
description: Set the default region for Vercel Functions in the dashboard, vercel.json, or Vercel CLI. Override regions per function and configure failover.
url: "https://vercel.com/docs/functions/configuring-functions/region"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Region"
related:
  - /docs/regions
  - /docs/pricing/regional-pricing/iad1
  - /docs/functions/runtimes/edge
  - /docs/deployments
  - /docs/project-configuration/vercel-json
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Choose a [region](/docs/regions#region-list) near your database to reduce the time each Vercel Function spends waiting for queries. Set the default in the [dashboard](#dashboard), in [`vercel.json`](#project-configuration), or with [Vercel CLI](#vercel-cli). If your functions access different databases, [override the region per function](#per-function-configuration).

## Setting your default region

New projects default to [Washington, D.C., USA (`iad1`)](/docs/pricing/regional-pricing/iad1). The [Edge runtime](/docs/functions/runtimes/edge#region) runs closest to the incoming request by default.

### Dashboard

To change the default regions in the dashboard:

1. Choose the appropriate project from your [dashboard](/dashboard) on Vercel
2. Open **Settings** in the sidebar
3. From the left side, select [**Functions**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Ffunctions\&title=Go+to+Functions+Settings)
4. Use the **Function Regions** accordion to select your project's default regions:

![The Function Regions setting in a Vercel project's dashboard](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/edge-network/regions/function-regions-selection-light.png)

The Function Regions setting in a Vercel project's dashboard

After deploying, check the [deployment summary](/docs/deployments#resources-tab-and-deployment-summary) to verify the region for each function.

### Project configuration

To change the default region in your `vercel.json` [configuration file](/docs/project-configuration/vercel-json#regions), add the region code(s) to the `"regions"` key:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```

Pro and Enterprise teams can deploy Vercel Functions to multiple regions. See [Limits](#limits) for the number of regions available on each plan.

Enterprise users can also use [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) to specify regions that a Vercel Function should fail over to if the default region is out of service.

### Per-function configuration

You can override the project-level `regions` and `functionFailoverRegions` settings for individual functions using the [`functions`](/docs/project-configuration/vercel-json#functions) property in your project configuration. This is useful when different functions access different data sources in different regions.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["iad1"],
  "functionFailoverRegions": ["cle1"],
  "functions": {
    "api/eu-data.js": {
      "regions": ["cdg1"],
      "functionFailoverRegions": ["lhr1"]
    },
    "api/us-west.js": {
      "regions": ["sfo1"],
      "functionFailoverRegions": ["pdx1"]
    }
  }
}
```

In this example:

- `api/eu-data.js` runs in Paris (`cdg1`) and fails over to London (`lhr1`)
- `api/us-west.js` runs in San Francisco (`sfo1`) and fails over to Portland (`pdx1`)
- All other functions use the project-level defaults: Washington, D.C. (`iad1`) with Cleveland (`cle1`) as failover

Per-function `regions` accepts an array of [region identifiers](/docs/regions#region-list). Per-function `functionFailoverRegions` is Enterprise only and accepts up to 4 region identifiers. When set on a function, these values completely override the corresponding project-level setting for that function.

### Vercel CLI

Pass `--regions` to `vercel deploy` (or the default `vercel` command) from your project's root directory with a region value, for example `vercel --regions sfo1`. The flag requires a region value; running `vercel --regions` on its own fails with `option requires argument: --regions`. Learn more about setting regions with the `--regions` flag in the [CLI docs](/docs/cli/deploy#regions).

## Limits

The number of regions your functions can run in depends on your plan:

| Plan       | Function regions |
| ---------- | ---------------- |
| Hobby      | Single region    |
| Pro        | 3 regions        |
| Enterprise | All regions      |

Deploying to more regions than your plan allows causes the deployment to fail before the [build step](/docs/builds/configure-a-build).

Vercel deploys [Routing Middleware](/docs/routing-middleware) to all regions by default, regardless of your region settings. On the Hobby plan, Routing Middleware runs in fewer regions.

> **Warning:**
>
> If your functions communicate with external services, choosing regions far
> from those services increases latency. Select only regions close to your
> external services.

## Available regions

To learn more about the regions that you can set for your Functions, see the [region list](/docs/regions#region-list).

## Automatic failover

Vercel Functions have multiple availability zone redundancy by default. Multi-region redundancy is available depending on your runtime.

### Node.js runtime failover

> Setting failover regions are available on [Enterprise](/docs/plans/enterprise) plan

Enterprise teams can enable multi-region redundancy for Vercel Functions using Node.js.

To fail over to the closest available region during an outage:

1. Select your project from your team's [dashboard](/dashboard)
2. Open **Settings** in the sidebar and select [**Functions**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Ffunctions\&title=Go+to+Functions+Settings)
3. If your project uses [fluid compute](/docs/fluid-compute), select **Advanced Settings**. Then enable the **Function Failover** toggle:

   ![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/functions/function-failover-light.png)

To manually specify the fallback region, you can pass one or more regions to the [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) property in your `vercel.json` file:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functionFailoverRegions": ["dub1", "fra1"]
}
```

You can also set `functionFailoverRegions` on a per-function basis using the [`functions`](/docs/project-configuration/vercel-json#functions) property. See [per-function configuration](#per-function-configuration) above.

The region(s) set in the `functionFailoverRegions` property **must be different** from the default region(s) specified in the [`regions`](/docs/project-configuration/vercel-json#regions) property.

During an automatic failover, Vercel will reroute application traffic to the next closest region, meaning the order of the regions in `functionFailoverRegions` does not matter. For more information on how failover routing works, see [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions).

You can view your default and failover regions through the [deployment summary](/docs/deployments#resources-tab-and-deployment-summary):

![Failover regions for your Vercel functions shown in the deployment summary.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/functions/function-failover-region-light.png)

Failover regions for your Vercel functions shown in the deployment summary.

Region failover is supported with Secure Compute. See [Region Failover](/docs/networking/secure-compute#region-failover) to learn more.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 2 · 16:09:03</summary>

```text
Fetched https://vercel.com/docs/regions (HTTP 200 OK, text/markdown, 15996 characters).
<fetched-web-content>
---
title: Global network and regions
description: "View the list of regions supported by Vercel's CDN and learn about our global infrastructure."
url: "https://vercel.com/docs/regions"
docs_index: /llms.txt
lastUpdated: 2026-12-09
navTitle: "Global Network & Regions"
related:
  - /docs/pricing/regional-pricing
  - /docs/domains/working-with-domains/add-a-domain
  - /docs/frameworks/full-stack/nextjs
  - /docs/security/reverse-proxy
  - /docs/cli/dev
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

**Vercel's CDN** is a globally distributed platform that stores content and runs compute close to your users and data, reducing latency and improving performance. This page details the [supported regions](#region-list) and explains our global infrastructure.

![Our global CDN has 126 Points of Presence in 94 cities across 51 countries.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/edge-network/cdn-pops-light.png)

Our global CDN has 126 Points of Presence in 94 cities across 51 countries.

## Global infrastructure

Vercel's CDN is built on a sophisticated global infrastructure designed to optimize performance and reliability:

- **Points of Presence (PoPs)**: We operate over 126 PoPs distributed across the globe. These PoPs serve as the first point of contact for incoming requests, ensuring low-latency access for users worldwide.
- **Vercel Regions**: Behind these PoPs, we maintain 19 compute-capable regions where your code can run close to your data.
- **Private Network**: Traffic flows from PoPs to the nearest region through private, low-latency connections, ensuring fast and efficient data transfer.

This architecture balances the benefits of widespread geographical distribution with the efficiency of concentrated caching and compute resources.

### Caching strategy

Our approach to caching is designed to maximize efficiency and performance:

- By maintaining fewer, dense regions, we increase cache hit probability. This means that popular content is more likely to be available in each region's cache.
- The extensive PoP network ensures that users can quickly access regional caches, minimizing latency.
- This concentrated caching strategy results in higher cache hit ratios, reducing the need for requests to go back to the origin server and significantly improving response times.

## Region list

| Region Code | Region Name    | Reference Location      |
| ----------- | -------------- | ----------------------- |
| arn1        | eu-north-1     | Stockholm, Sweden       |
| bom1        | ap-south-1     | Mumbai, India           |
| cdg1        | eu-west-3      | Paris, France           |
| cle1        | us-east-2      | Cleveland, USA          |
| cpt1        | af-south-1     | Cape Town, South Africa |
| dub1        | eu-west-1      | Dublin, Ireland         |
| fra1        | eu-central-1   | Frankfurt, Germany      |
| gru1        | sa-east-1      | São Paulo, Brazil       |
| hkg1        | ap-east-1      | Hong Kong               |
| hnd1        | ap-northeast-1 | Tokyo, Japan            |
| iad1        | us-east-1      | Washington, D.C., USA   |
| icn1        | ap-northeast-2 | Seoul, South Korea      |
| kix1        | ap-northeast-3 | Osaka, Japan            |
| lhr1        | eu-west-2      | London, United Kingdom  |
| pdx1        | us-west-2      | Portland, USA           |
| sfo1        | us-west-1      | San Francisco, USA      |
| sin1        | ap-southeast-1 | Singapore               |
| syd1        | ap-southeast-2 | Sydney, Australia       |
| yul1        | ca-central-1   | Montréal, Canada        |

For information on different resource pricing based on region, see the [regional pricing](/docs/pricing/regional-pricing) page.

### Points of Presence (PoPs)

In addition to our 19 compute-capable regions, Vercel's CDN includes 126 PoPs distributed across the globe. These PoPs serve several crucial functions:

1. TCP termination and routing: PoPs terminate TCP and route requests over a private network to the nearest Vercel region with single-digit millisecond latency.
2. DDoS protection: They provide a first line of defense against distributed denial-of-service attacks.
3. TLS termination: The Vercel region the request is routed to handles TLS encryption and decryption.

The extensive PoP network ensures that users worldwide can access your content with minimal latency, even if compute resources are concentrated in fewer regions.

## Access from mainland China

Vercel has no regions or Points of Presence in mainland China. Sites hosted on Vercel can load slowly or fail to load for visitors there, and Vercel can't guarantee availability or performance in mainland China.

Three factors limit access:

| Cause                               | What it means for your site                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No infrastructure in mainland China | Requests from mainland China travel to Vercel infrastructure outside it, which adds latency                                                                                                                                                                                                                                                                                 |
| Network controls                    | China's network controls, often called the Great Firewall, can block or throttle traffic to domains hosted outside the country, including `.vercel.app` domains. Traffic that isn't blocked still passes through international gateways, which slows connections. Blocking applies per domain, can differ between internet service providers, and can change without notice |
| Licensing                           | Hosting a site in mainland China requires an Internet Content Provider (ICP) license. Vercel doesn't offer hosting in mainland China or support for ICP licensing                                                                                                                                                                                                           |

### Improve access for visitors in mainland China

A site hosted outside mainland China can't be made reliably reachable there, but these approaches reduce slow and blocked requests.

| Approach                                          | Infrastructure changes      | ICP license required                         | Trade-offs                                                                                               |
| ------------------------------------------------- | --------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Use a custom domain                               | None                        | No                                           | Least effort, but the domain can still be blocked                                                        |
| Self-host third-party resources                   | Minimal                     | No                                           | Removes dependencies on services that are blocked in mainland China                                      |
| Deploy a static mirror outside mainland China     | A second deployment target  | No                                           | Routing can improve, but you maintain two builds                                                         |
| Deploy a separate version in mainland China       | Hosting in mainland China   | Yes                                          | Most reliable access, with the most compliance and maintenance work                                      |
| Use a managed delivery service for mainland China | A managed delivery provider | Depends on where the provider serves content | Can improve routing to your existing deployment. Reverse proxy support depends on your provider and plan |

- **Use a custom domain**: [Add a custom domain](/docs/domains/working-with-domains/add-a-domain) to your project and share that domain instead of the `.vercel.app` domain. A custom domain is less likely to be blocked than a `.vercel.app` domain.
- **Self-host third-party resources**: Fonts, analytics scripts, and other resources loaded from services that are blocked in mainland China can stall a page that is otherwise reachable. Serve those files from your own domain. In Next.js, [`next/font`](/docs/frameworks/full-stack/nextjs#font-optimization) downloads font files at build time and serves them with your deployment.
- **Deploy a static mirror outside mainland China**: Deploy a static copy of your site to infrastructure with more reliable routing into mainland China.
- **Deploy a separate version in mainland China**: Run a separate version of the site on hosting infrastructure in mainland China. This gives visitors there the most reliable access, but requires an ICP license and a second site to maintain.
- **Use a managed delivery service for mainland China**: When evaluating a service to improve routing to your existing Vercel deployment, ask the provider where it serves content and which ICP requirements apply. Vercel [doesn't recommend placing a reverse proxy](/docs/security/reverse-proxy) in front of your project because it can reduce visibility into incoming traffic. If the service forwards live requests to Vercel, follow the [Verified Proxy prerequisites](/docs/security/reverse-proxy#prerequisites) so Vercel can identify the original client IP. Vercel enables Verified Proxy automatically for [supported providers](/docs/security/reverse-proxy#supported-providers-verified-proxy-lite) on all plans and requires Enterprise onboarding for other providers.

Start with a custom domain and self-hosted resources, because neither needs new infrastructure. If you need to improve access further, compare a static mirror, a separate mainland deployment, and a managed delivery service based on routing, maintenance, and ICP requirements.

## Local development regions

When you use [the `vercel dev` CLI command to mimic your deployment environment locally](/docs/cli/dev), the region is assigned `dev1` to mimic the Vercel platform infrastructure.

| Region Code | Reference Location |
| ----------- | ------------------ |
| dev1        | localhost          |

## Compute defaults

- Vercel Functions default to running in the `iad1` (Washington, D.C., USA) region. Learn more about [changing function regions](/docs/functions/configuring-functions/region)

Functions should be executed in the same region as your database, or as close to it as possible, [for the lowest latency](/docs/functions/configuring-functions/region).

## Outage resiliency

Vercel's CDN is designed with high availability and fault tolerance in mind:

- In the event of regional downtime, application traffic is automatically rerouted to the next closest region. This ensures that your application remains available to users even during localized outages.
- Traffic will be rerouted to the next closest region in the following order:

| Region | Failover order                                                                                                                            |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| arn1   | arn1 → fra1 → bru1 → lhr1 → cdg1 → dub1 → yul1 → iad1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| bom1   | bom1 → sin1 → hkg1 → cdg1 → lhr1 → bru1 → fra1 → dub1 → hnd1 → icn1 → kix1 → arn1 → syd1 → cpt1 → yul1 → iad1 → cle1 → pdx1 → sfo1 → gru1 |
| bru1   | fra1 → bru1 → cdg1 → lhr1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| cdg1   | cdg1 → lhr1 → fra1 → bru1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → kix1 → icn1 → syd1 |
| cle1   | cle1 → iad1 → yul1 → pdx1 → sfo1 → dub1 → lhr1 → cdg1 → bru1 → fra1 → arn1 → gru1 → hnd1 → kix1 → icn1 → syd1 → hkg1 → sin1 → bom1 → cpt1 |
| cpt1   | cpt1 → cdg1 → lhr1 → fra1 → bru1 → dub1 → bom1 → arn1 → sin1 → yul1 → iad1 → cle1 → hkg1 → pdx1 → sfo1 → icn1 → hnd1 → kix1 → syd1 → gru1 |
| dub1   | dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → iad1 → yul1 → cle1 → pdx1 → bom1 → sfo1 → cpt1 → sin1 → gru1 → hnd1 → kix1 → icn1 → syd1 → hkg1 |
| fra1   | fra1 → bru1 → cdg1 → lhr1 → dub1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → cpt1 → sfo1 → sin1 → hkg1 → gru1 → hnd1 → icn1 → kix1 → syd1 |
| gru1   | gru1 → iad1 → cle1 → yul1 → pdx1 → sfo1 → dub1 → lhr1 → cdg1 → bru1 → fra1 → arn1 → hnd1 → kix1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |
| hkg1   | hkg1 → sin1 → icn1 → hnd1 → kix1 → bom1 → syd1 → pdx1 → sfo1 → fra1 → bru1 → cle1 → cdg1 → lhr1 → yul1 → iad1 → arn1 → cpt1 → dub1 → gru1 |
| hnd1   | hnd1 → kix1 → icn1 → hkg1 → sin1 → pdx1 → sfo1 → syd1 → bom1 → cle1 → iad1 → yul1 → dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → gru1 → cpt1 |
| iad1   | iad1 → cle1 → yul1 → sfo1 → pdx1 → dub1 → lhr1 → cdg1 → fra1 → bru1 → arn1 → gru1 → hnd1 → kix1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |
| icn1   | icn1 → kix1 → hnd1 → hkg1 → sin1 → pdx1 → bom1 → sfo1 → syd1 → cle1 → yul1 → iad1 → fra1 → bru1 → dub1 → arn1 → lhr1 → cdg1 → cpt1 → gru1 |
| kix1   | kix1 → hnd1 → icn1 → hkg1 → sin1 → pdx1 → sfo1 → syd1 → bom1 → cle1 → yul1 → iad1 → dub1 → lhr1 → fra1 → bru1 → cdg1 → arn1 → gru1 → cpt1 |
| lhr1   | lhr1 → cdg1 → dub1 → fra1 → bru1 → arn1 → iad1 → yul1 → cle1 → bom1 → pdx1 → sfo1 → cpt1 → sin1 → gru1 → hkg1 → hnd1 → kix1 → icn1 → syd1 |
| pdx1   | pdx1 → sfo1 → cle1 → iad1 → yul1 → kix1 → hnd1 → dub1 → icn1 → lhr1 → cdg1 → syd1 → fra1 → bru1 → hkg1 → arn1 → sin1 → gru1 → bom1 → cpt1 |
| sfo1   | sfo1 → pdx1 → cle1 → iad1 → yul1 → hnd1 → kix1 → dub1 → icn1 → syd1 → cdg1 → lhr1 → fra1 → bru1 → hkg1 → sin1 → arn1 → gru1 → bom1 → cpt1 |
| sin1   | sin1 → hkg1 → bom1 → hnd1 → icn1 → kix1 → syd1 → fra1 → bru1 → pdx1 → cdg1 → lhr1 → dub1 → sfo1 → arn1 → cle1 → iad1 → yul1 → cpt1 → gru1 |
| syd1   | syd1 → sin1 → hnd1 → kix1 → hkg1 → sfo1 → pdx1 → icn1 → bom1 → cle1 → yul1 → iad1 → fra1 → bru1 → dub1 → lhr1 → arn1 → cdg1 → cpt1 → gru1 |
| yul1   | yul1 → iad1 → cle1 → pdx1 → dub1 → lhr1 → sfo1 → cdg1 → fra1 → bru1 → arn1 → gru1 → kix1 → hnd1 → icn1 → bom1 → syd1 → hkg1 → sin1 → cpt1 |

- For Enterprise customers, Vercel functions can automatically failover to a different region if the region they are running in becomes unavailable. Learn more about [Vercel Function failover](/docs/functions/configuring-functions/region#automatic-failover).

This multi-layered approach to resiliency, combining our extensive PoP network with intelligent routing and regional failover capabilities, ensures high availability and consistent performance for your applications.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://vercel.com/docs/functions/configuring-functions/duration · 16:09:04</summary>

**url:** `https://vercel.com/docs/functions/configuring-functions/duration`

**prompt:** `Quote exactly the default and maximum function duration for the Hobby plan (and other plans if listed). Report the page's last-updated date verbatim if shown.`

</details>

<details>
<summary>Output of tool call 3 · 16:09:04</summary>

````text
Fetched https://vercel.com/docs/functions/configuring-functions/duration (HTTP 200 OK, text/markdown, 14980 characters).
<fetched-web-content>
---
title: Configuring Maximum Duration for Vercel Functions
description: Compare Vercel Functions duration limits by plan and runtime. Set maxDuration for a function or change the default for your project.
url: "https://vercel.com/docs/functions/configuring-functions/duration"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Duration"
related:
  - /docs/fluid-compute
  - /docs/errors/function_invocation_timeout
  - /docs/networking/bring-your-own-cloud
  - /docs/functions/limitations
  - /docs/workflows
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Set `maxDuration` in [your function code or `vercel.json`](#maximum-duration-for-different-runtimes) to limit how many seconds a Vercel Function can run. To [change the project default](#dashboard), open **Settings** > **Functions** in the dashboard.

## Duration limits

The default duration for Node.js, Bun, and Python functions with [Fluid compute](/docs/fluid-compute) is 300 seconds on every plan. Vercel enables Fluid compute by default. If a function reaches its limit before it responds, Vercel returns [504 FUNCTION\_INVOCATION\_TIMEOUT](/docs/errors/function_invocation_timeout).

| Plan       | Default     | Maximum     | Extended maximum (beta)    |
| ---------- | ----------- | ----------- | -------------------------- |
| Hobby      | 300 seconds | 300 seconds | Not available              |
| Pro        | 300 seconds | 800 seconds | 1,800 seconds (30 minutes) |
| Enterprise | 300 seconds | 800 seconds | 1,800 seconds (30 minutes) |

Pro and Enterprise teams can set a project default of up to 800 seconds. To run a function for up to 1,800 seconds (30 minutes), set `maxDuration` on that function and use a [runtime version that supports the beta](#extended-max-duration-beta). The beta excludes [BYOC](/docs/networking/bring-your-own-cloud).

The [Edge runtime has separate streaming limits](/docs/functions/limitations#edge-runtime). For work that spans multiple invocations, [Vercel Workflows](/docs/workflows) can pause and resume tasks across steps.

## Maximum duration for different runtimes

Your framework and runtime determine where to set `maxDuration`.

### Node.js, Next.js (>= 13.5 or higher), SvelteKit, Astro, Nuxt, and Remix

Set `maxDuration` in your function definition. In the Next.js App Router, export `maxDuration` directly. In the Next.js Pages Router and Node.js `/api` routes, set `maxDuration` in the exported `config` object.

```ts title="app/api/my-function/route.ts" {1} framework="nextjs-app"
export const maxDuration = 5; // This function can run for a maximum of 5 seconds

export function GET(request: Request) {
  return new Response('Vercel', {
    status: 200,
  });
}
```

```js title="app/api/my-function/route.js" {1} framework="nextjs-app"
export const maxDuration = 5; // This function can run for a maximum of 5 seconds

export function GET(request) {
  return new Response('Vercel', {
    status: 200,
  });
}
```

```ts title="pages/api/handler.ts" {4-6} framework="nextjs"
import { NextApiRequest, NextApiResponse } from 'next';

// This function can run for a maximum of 5 seconds
export const config = {
  maxDuration: 5,
};

export default function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  response.status(200).json({
    body: request.body,
    query: request.query,
    cookies: request.cookies,
  });
}
```

```js title="pages/api/handler.js" {2-4} framework="nextjs"
// This function can run for a maximum of 5 seconds
export const config = {
  maxDuration: 5,
};

export default function handler(request, response) {
  response.status(200).json({
    body: request.body,
    query: request.query,
    cookies: request.cookies,
  });
}
```

```tsx title="app/routes/my-function.tsx" {2-4} framework="remix"
// This function can run for a maximum of 5 seconds
export const config = {
  maxDuration: 5,
};

export default function Serverless() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', lineHeight: '1.4' }}>
      <h1>Configuring maxDuration</h1>
    </div>
  );
}
```

```jsx title="app/routes/my-function.jsx" {2-4} framework="remix"
// This function can run for a maximum of 5 seconds
export const config = {
  maxDuration: 5,
};

export default function Serverless() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', lineHeight: '1.4' }}>
      <h1>Configuring maxDuration</h1>
    </div>
  );
}
```

```js title="svelte.config.js" {7} framework="sveltekit"
import adapter from '@sveltejs/adapter-vercel';

// This function can run for a maximum of 5 seconds
export default {
  kit: {
    adapter: adapter({
      maxDuration: 5,
    }),
  },
};
```

```ts title="svelte.config.js" {7} framework="sveltekit"
import adapter from '@sveltejs/adapter-vercel';

// This function can run for a maximum of 5 seconds
export default {
  kit: {
    adapter: adapter({
      maxDuration: 5,
    }),
  },
};
```

```js title="astro.config.mjs" {8} framework="astro"
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

// This function can run for a maximum of 5 seconds
export default defineConfig({
  output: 'server',
  adapter: vercel({
    maxDuration: 5,
  }),
});
```

```ts title="astro.config.mjs" {8} framework="astro"
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

// This function can run for a maximum of 5 seconds
export default defineConfig({
  output: 'server',
  adapter: vercel({
    maxDuration: 5,
  }),
});
```

```ts title="nuxt.config.ts" {6} framework="nuxt"
// This function can run for a maximum of 5 seconds
export default defineNuxtConfig({
  nitro: {
    vercel: {
      functions: {
        maxDuration: 5,
      },
    },
  },
});
```

```js title="nuxt.config.js" {6} framework="nuxt"
// This function can run for a maximum of 5 seconds
export default defineNuxtConfig({
  nitro: {
    vercel: {
      functions: {
        maxDuration: 5,
      },
    },
  },
});
```

```ts title="nitro.config.ts" {7} framework="nitro"
import { defineConfig } from 'nitro';

// This function can run for a maximum of 5 seconds
export default defineConfig({
  vercel: {
    functions: {
      maxDuration: 5,
    },
  },
});
```

```js title="nitro.config.js" {7} framework="nitro"
import { defineConfig } from 'nitro';

// This function can run for a maximum of 5 seconds
export default defineConfig({
  vercel: {
    functions: {
      maxDuration: 5,
    },
  },
});
```

```ts title="api/my-function.ts" {3-5} framework="other"
import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  maxDuration: 500, // This function can run for a maximum of 500 seconds
};

export default function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  response.status(200).json({ message: 'Hello from Vercel!' });
}
```

```js title="api/my-function.js" {1-3} framework="other"
export const config = {
  maxDuration: 500, // This function can run for a maximum of 500 seconds
};

export default function handler(request, response) {
  response.status(200).json({ message: 'Hello from Vercel!' });
}
```

### Other Frameworks and runtimes, Next.js versions older than 13.5, Rust, Go, Python, or Ruby

For these runtimes and frameworks, configure the `maxDuration` property of the [`functions` object](/docs/project-configuration/vercel-json#functions) in your `vercel.json` file:

```json title="vercel.json" {5,8,11}
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/test.js": {
      "maxDuration": 30
    },
    "api/*.js": {
      "maxDuration": 15
    },
    "src/api/*.js": {
      "maxDuration": 25
    }
  }
}
```

If your Next.js project uses the [`src` directory](https://nextjs.org/docs/app/api-reference/file-conventions/src-folder), include `src/` in the file pattern, for example `src/pages/api/*.js`.

For Python framework apps (FastAPI, Flask, or Django), the whole app builds into a single Vercel Function from its resolved entrypoint. Key the `functions` entry on that entrypoint file (for example `app/main.py` or `myproject/wsgi.py`):

```json title="vercel.json" {5}
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "app/main.py": {
      "maxDuration": 60
    }
  }
}
```

> **Note:**
>
> The order in which you specify file patterns is important. For more
> information, see [Glob
> pattern](/docs/project-configuration/vercel-json#functions).

## Extended max duration

Pro and Enterprise teams can set individual Vercel Functions using supported Node.js, Bun, and Python runtime versions to run for up to 30 minutes.

During the beta, durations above 800 seconds must be configured for each function in code or in `vercel.json`. Project-level defaults above 800 seconds are not supported yet.

Extended max duration is supported for the following runtimes during the beta:

- `nodejs22.x`
- `nodejs24.x`
- `nodejs26.x`
- Bun `1.x` and `1.4.x`
- `python3.12`
- `python3.13`
- `python3.14`
- `python3.15`

Extended max duration is supported for projects using [Secure Compute](/docs/networking/secure-compute) or [Static IPs](/docs/networking/static-ips). [BYOC](/docs/networking/bring-your-own-cloud) does not support durations above 800 seconds during the beta.

> **Note:**
>
> For long-running request handlers that keep a client connection open over
> HTTP/2, Vercel sends connection-level HTTP/2 `PING` frames while the response
> is idle. HTTP/1.1 does not have an equivalent protocol frame, so HTTP/1.1
> clients and intermediate network layers may still close idle connections. For
> those cases, stream progress or heartbeat data while work is running.

For Next.js App Router functions using a supported Node.js or Bun runtime, set `maxDuration` in the route file:

```ts title="app/api/long-task/route.ts" {1} framework="nextjs-app"
export const maxDuration = 1800; // This function can run for a maximum of 30 minutes

export async function POST(request: Request) {
  return Response.json({ ok: true });
}
```

For supported Node.js, Bun, and Python functions outside Next.js App Router, set `maxDuration` for a specific function path in `vercel.json`:

```json title="vercel.json" {5}
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/long-task.py": {
      "maxDuration": 1800
    }
  }
}
```

For Python framework apps, key the entry on the resolved entrypoint file (for example `app/main.py`) instead of an `/api` route.

## Setting a default maximum duration

Change the [default duration](/docs/functions/limitations#max-duration) for the project in the dashboard or set `maxDuration` for matching file paths in `vercel.json`.

### Dashboard

1. From your [dashboard](/dashboard), select your project and open **Settings** in the sidebar.
2. From the left side, open [**Functions**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Ffunctions\&title=Go+to+Functions+Settings) in the sidebar. If your project uses [fluid compute](/docs/fluid-compute), select **Advanced Settings**. Then scroll to the **Function Max Duration** section.
3. Update the **Default Max Duration** field value and select **Save**.

The dashboard sets the project default. During the extended max duration beta, use [per-function configuration](#extended-max-duration-beta) for durations above 800 seconds.

### `vercel.json` file

In `vercel.json`, match source files with a glob pattern relative to the project root. Replace the example path with your functions directory:

```json title="vercel.json" {4-5} framework="nextjs-app"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "app/api/**/*": {
      "maxDuration": 5
    }
  }
}
```

```json title="vercel.json" {4-5} framework="nextjs"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "pages/api/**/*": {
      "maxDuration": 5
    }
  }
}
```

```json title="vercel.json" {4-5} framework="remix"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "app/routes/**/*": {
      "maxDuration": 5
    }
  }
}
```

```json title="vercel.json" {4-5} framework="other"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "path/to/dir/**/*": {
      "maxDuration": 5
    }
  }
}
```

To match only TypeScript files in `app/api`, use `app/api/**/*.ts`.

## Maximum duration of a deployment

To check the max duration that a specific deployment's functions run with, run `vercel inspect` with the `--json` flag against that deployment's URL:

```bash title="terminal"
vercel inspect your-deployment-url --json
```

The JSON output lists each function's max duration as `timeout` and its memory size as `memorySize`. The default `vercel inspect` output doesn't show max duration or memory, so include `--json`. To find out what is useful to check in this output, see [Check function configuration](/docs/functions/debug-slow-functions#3.-check-function-configuration) in Debugging slow Vercel Functions. To view a deployment's function memory size in the dashboard instead, see [Viewing your function memory size](/docs/functions/configuring-functions/memory#viewing-your-function-memory-size).

Promoting a new deployment doesn't shut down the old one. Vercel Function invocations already running on the old deployment keep going until they finish or reach the `timeout` shown in this output. Promises passed to [`waitUntil()`](/docs/functions/functions-api-reference/vercel-functions-package#waituntil) and callbacks scheduled with `after()` from `next/server` share that duration limit, and Vercel cancels unfinished `waitUntil()` promises when the function times out. The old deployment can also still receive new requests after promotion. To stop new invocations and wait out work that's already running, see [How to stop traffic to an old deployment on Vercel](/docs/deployments/promoting-a-deployment#stop-traffic-to-an-old-deployment).

## Consequences of changing the maximum duration

Choose a limit that covers normal execution, including time spent waiting for I/O or streaming a response. Keep the limit low enough to stop runaway functions.

With [Fluid compute](/docs/fluid-compute), [concurrent invocations](/docs/fluid-compute#optimized-concurrency) can share a function instance. Vercel bills provisioned memory per running instance and active CPU while your code runs. [Active CPU billing](/docs/functions/usage-and-pricing#how-pricing-works) pauses while the function waits for I/O.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 4 · WebFetch: https://vercel.com/docs/plans/hobby · 16:09:04</summary>

**url:** `https://vercel.com/docs/plans/hobby`

**prompt:** `Quote exactly: the Hobby plan price, the main limits, and any text on commercial use restrictions. Report the page's last-updated date verbatim if shown.`

</details>

<details>
<summary>Output of tool call 4 · 16:09:04</summary>

```text
Fetched https://vercel.com/docs/plans/hobby (HTTP 200 OK, text/markdown, 24505 characters).
<fetched-web-content>
---
title: Vercel Hobby Plan
description: Learn about the Hobby plan and how it compares to the Pro plan.
url: "https://vercel.com/docs/plans/hobby"
docs_index: /llms.txt
lastUpdated: 2026-11-12
navTitle: "Hobby Plan"
related:
  - /docs/pricing/taxes
  - /docs/global-config/using-global-config
  - /docs/pricing/regional-pricing
  - /docs/functions/usage-and-pricing
  - /docs/image-optimization/limits-and-pricing
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The Hobby plan is **free** and includes a generous set of features on a **per month** basis:

> **Note:**
>
> All prices shown are in USD and exclude value-added tax (VAT), goods and services tax (GST), and other applicable taxes. Taxes are calculated based on your billing address and added to your invoice where required by law. [Learn more about taxes](/docs/pricing/taxes).

| Resource                                                                                            | Hobby Included Usage                                        |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [Global Config Reads](/docs/global-config/using-global-config#reading-data-from-global-configs)     | First 50,000                                                |
| [Global Config Writes](/docs/global-config/using-global-config#writing-data-to-global-configs)      | First 250                                                   |
| [Fast Data Transfer](/docs/pricing/regional-pricing)                                                | First 100 GB                                                |
| [Fast Origin Transfer](/docs/pricing/regional-pricing)                                              | First 10 GB                                                 |
| [CDN Requests](/docs/pricing/regional-pricing)                                                      | First 1,000,000                                             |
| [Active CPU](/docs/functions/usage-and-pricing)                                                     | 4 CPU-hrs                                                   |
| [Provisioned Memory](/docs/functions/usage-and-pricing)                                             | 360 GB-hrs                                                  |
| [Function Invocations](/docs/functions/usage-and-pricing)                                           | First 1,000,000                                             |
| [Image Transformations](/docs/image-optimization/limits-and-pricing#image-transformations)          | First 5,000                                                 |
| [Image Cache Reads](/docs/image-optimization/limits-and-pricing#image-cache-reads)                  | First 300,000                                               |
| [Image Cache Writes](/docs/image-optimization/limits-and-pricing#image-cache-writes)                | First 100,000                                               |
| [Speed Insights Events](/docs/speed-insights/limits-and-pricing)                                    | 10,000 events over the last 30 days, shared across the team |
| [Web Analytics Events](/docs/analytics/limits-and-pricing#what-is-an-event-in-vercel-web-analytics) | 50,000 events / month included                              |
| [Workflow Events](/docs/workflows/pricing)                                                          | 50,000 events / month included                              |
| [Workflow Data Written](/docs/workflows/pricing)                                                    | 1 GB                                                        |
| [Connect Token Requests](/docs/connect/pricing#token-requests)                                      | First 500                                                   |
| [Connect Triggers](/docs/connect/pricing#triggers)                                                  | First 1,000                                                 |

## Hobby billing cycle

As the Hobby plan is a free tier there are no billing cycles. In most cases, if you exceed your usage limits on the Hobby plan, you will have to wait until 30 days have passed before you can use the feature again.

Some usage limits have shorter pause periods:

- [Web Analytics](/docs/analytics/limits-and-pricing#hobby): collection pauses
  after the grace period and can resume after 7 days

When your personal account gets converted to a Hobby team, your usage and activity log will be reset. To learn more about this change, read the [changelog](/changelog/2024-01-account-changes).

## Comparing Hobby and Pro plans

The Pro plan offers more resources and advanced features compared to the Hobby plan. The following table provides a side-by-side comparison of the two plans:

| Feature                                                                  | Hobby                                                                                                                                                                                                                                                                                                                                                                                                 | Pro                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Projects                                                                 | 200                                                                                                                                                                                                                                                                                                                                                                                                   | Unlimited                                                                                                                                                                                                                     |
| Vercel Function maximum duration                                         | 300s (5 minutes)                                                                                                                                                                                                                                                                                                                                                                                      | 300s (default) - [configurable up to 800s](/docs/functions/configuring-functions/duration); [extended max duration up to 1800s](/docs/functions/configuring-functions/duration#extended-max-duration-beta) (30 minutes, beta) |
| Build vCPUs                                                              | 2                                                                                                                                                                                                                                                                                                                                                                                                     | 4, up to [30](/docs/builds/managing-builds#build-machine-types)                                                                                                                                                               |
| Build memory (GB)                                                        | 8                                                                                                                                                                                                                                                                                                                                                                                                     | 8GB, up to [60GB](/docs/builds/managing-builds#build-machine-types)                                                                                                                                                           |
| Build disk size                                                          | 64 GB                                                                                                                                                                                                                                                                                                                                                                                                 | 64 GB ([all build machine types](/docs/builds/managing-builds#build-machine-types))                                                                                                                                           |
| Team collaboration features                                              | -                                                                                                                                                                                                                                                                                                                                                                                                     | Yes                                                                                                                                                                                                                           |
| Domains per project                                                      | 50                                                                                                                                                                                                                                                                                                                                                                                                    | Unlimited                                                                                                                                                                                                                     |
| Deployments per day                                                      | 100                                                                                                                                                                                                                                                                                                                                                                                                   | 6,000                                                                                                                                                                                                                         |
| Analytics                                                                | 50,000 included Events  1 month of data                                                                                                                                                                                                                                                                                                                                                               | On-demand events  Web Analytics Plus add-on                                                                                                                                                                                   |
| Email support                                                            | -                                                                                                                                                                                                                                                                                                                                                                                                     | Yes                                                                                                                                                                                                                           |
| [RBAC](/docs/rbac/access-roles) available                                | N/A                                                                                                                                                                                                                                                                                                                                                                                                   | [Owner](/docs/rbac/access-roles#owner-role), [Member](/docs/rbac/access-roles#member-role), [Billing](/docs/rbac/access-roles#billing-role), [Viewer Pro](/docs/rbac/access-roles#pro-viewer-role)                            |
| [Comments](/docs/comments)                                               | Available                                                                                                                                                                                                                                                                                                                                                                                             | Available for team collaboration                                                                                                                                                                                              |
| [Drains](/docs/drains)                                                   | -                                                                                                                                                                                                                                                                                                                                                                                                     | [Configurable](/docs/drains/using-drains) (not on a trial)                                                                                                                                                                    |
| Spend Management                                                         | N/A                                                                                                                                                                                                                                                                                                                                                                                                   | [Configurable](/docs/spend-management)                                                                                                                                                                                        |
| [Vercel Toolbar](/docs/vercel-toolbar)                                   | Available for certain features                                                                                                                                                                                                                                                                                                                                                                        | Available                                                                                                                                                                                                                     |
| [Storage](/docs/storage)                                                 | Blob                                                                                                                                                                                                                                                                                                                                                                                                  | Blob                                                                                                                                                                                                                          |
| [Activity Logs](/docs/activity-log)                                      | Available                                                                                                                                                                                                                                                                                                                                                                                             | Available                                                                                                                                                                                                                     |
| [Runtime Logs](/docs/logs/runtime)                                       | 1 hour of logs                                                                                                                                                                                                                                                                                                                                                                                        | 1 day of logs                                                                                                                                                                                                                 |
| [DDoS Mitigation](/docs/vercel-firewall/ddos-mitigation)                 | On by default. Optional [Attack Mode](/docs/vercel-firewall/attack-mode).                                                                                                                                                                                                                                                                                                                             | On by default. Optional [Attack Mode](/docs/vercel-firewall/attack-mode).                                                                                                                                                     |
| [Vercel WAF IP Blocking](/docs/vercel-firewall/vercel-waf/ip-blocking)   | Up to 10                                                                                                                                                                                                                                                                                                                                                                                              | Up to 40                                                                                                                                                                                                                      |
| [Vercel WAF Custom Rules](/docs/vercel-firewall/vercel-waf/custom-rules) | Up to 3                                                                                                                                                                                                                                                                                                                                                                                               | Up to 40                                                                                                                                                                                                                      |
| [Deployment Protection](/docs/deployment-protection/usage-and-pricing)   | [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) for preview and production deployments, [Deployment Protection Exceptions](/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions), and [Shareable Links](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links) | The Hobby features, plus [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection) for $20 per month per protected project                                                        |
| [Connect Token Requests](/docs/connect/pricing#token-requests)           | 500 included                                                                                                                                                                                                                                                                                                                                                                                          | Unlimited (on-demand)                                                                                                                                                                                                         |
| [Connect Triggers](/docs/connect/pricing#triggers)                       | 1,000 included                                                                                                                                                                                                                                                                                                                                                                                        | Unlimited (on-demand)                                                                                                                                                                                                         |

## Upgrading to Pro

You can take advantage of Vercel's Pro trial to explore [Pro features](/docs/plans/pro-plan) for free during the trial period, with some [limitations](/docs/plans/pro-plan/trials#trial-limitations).

The [free first-year domain offer](/docs/plans/pro-plan#free-first-year-domain-with-pro) is not available during the Pro trial. It applies to paid Pro teams: a team becomes eligible once it is on a paid Pro plan.

To upgrade from a Hobby plan:

1. Go to your [dashboard](/dashboard). If you're upgrading a team, make sure to select the team you want to upgrade
2. Open **Settings** in the sidebar and select [**Billing**](/d?to=%2F%5Bteam%5D%2F%7E%2Fsettings%2Fbilling\&title=Go+to+Billing)
3. Under **Plan**, if your team is eligible for an upgrade, you can click the **Upgrade** button. Or, you may need to create or select a team to upgrade. In that case, you can click **Create a Team** or **Upgrade a Team**
4. Optionally, add team members. Developer seats cost **$20 per user / month**, while Viewer seats are free
5. Enter your card details
6. Click **Confirm and Upgrade**

If you would like to end your paid plan, you can [downgrade to Hobby](/docs/plans/pro-plan#downgrading-to-hobby).

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vercel.com/docs/deployment-protection · 16:09:04</summary>

**url:** `https://vercel.com/docs/deployment-protection`

**prompt:**

```text
Quote exactly what it says about default protection: are production deployment domains public by default on Hobby, and are preview/generated deployment URLs protected behind login by default? Report the page's last-updated date verbatim if shown.
```

</details>

<details>
<summary>Output of tool call 5 · 16:09:05</summary>

````text
Fetched https://vercel.com/docs/deployment-protection (HTTP 200 OK, text/markdown, 13973 characters).
<fetched-web-content>
---
title: Deployment Protection on Vercel
description: "Learn how to control access to your Vercel project's preview and production URLs with Deployment Protection. Configure protection methods and scope at the project level."
url: "https://vercel.com/docs/deployment-protection"
docs_index: /llms.txt
lastUpdated: 2026-11-24
navTitle: "Deployment Protection"
related:
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/passport
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
  - /docs/deployment-protection/protected-source-maps
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Deployment Protection lets you control who can access your preview and production URLs. You configure it at the project level, choosing both a **protection method** (how you protect) and a **protection scope** (what you protect).

Deployment Protection requires authentication for all requests, including those to Routing Middleware.

## What protection methods are available

You can choose from several methods to protect your deployments:

- [**Vercel Authentication**](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication): Restricts access to only Vercel users with suitable access rights
- [**Passport**](/docs/passport): Restricts access to visitors who authenticate through your identity provider. **Available on the Enterprise plan**
- [**Password Protection**](/docs/deployment-protection/methods-to-protect-deployments/password-protection): Restricts access to users with the correct password. **Available on Pro for $20 per month per protected project and included on Enterprise at the team level. Not available on Hobby**
- [**Trusted IPs**](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips): Restricts access to users with the correct IP address. **Available on the Enterprise plan**

## Choose which URLs to protect

The protection scope determines which URLs you protect:

- [**Standard Protection**](#standard-protection): Protects all deployments **except** production domains
- [**All Deployments**](#all-deployments): Protects **all** URLs, including production domains
- [**(Legacy) Standard Protection**](#legacy-standard-protection): Protects all preview URLs and deployment URLs. All up-to-date production URLs remain unprotected.
- [**(Legacy) Pre-Production Deployments**](#legacy-pre-production-deployments): Protects only preview URLs. Does not protect past production deployments.

To protect [**only production URLs**](#only-production-deployments), use [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips). This option is **only available on the Enterprise plan**.

## Restrict access to source maps

[Protected Source Maps](/docs/deployment-protection/protected-source-maps) gates `.map` file requests behind [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), so you can ship browser source maps to production without exposing source code.

## Where to find Deployment Protection settings

You manage Deployment Protection through your project settings:

1. From the [dashboard](/dashboard), select the project you want to configure
2. Open **Settings** in the sidebar and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings)

### How team default settings apply to new projects

You can set a default Deployment Protection configuration for new projects in your team settings. You can override this default on individual projects as needed.

When setting a team default, choose the protection level (All Deployments, Standard Protection, or None) and one of the available protection methods, including Vercel Authentication, Passport, or Password Protection.

![Team default Deployment Protection](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/deployment-protection/deployment-protection-team-default-light.png)

Team default Deployment Protection

## Standard Protection

> Standard Protection is available on [all plans](/docs/plans)

**Standard Protection** is the recommended option for most projects. It protects all domains except [production domains](/docs/domains/working-with-domains/add-a-domain).

![Selecting Standard Protection in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/contentful/image/e5382hct74si/7LHNvuRkcDlKMWswY7c8xd/858a8627a82bcec2c456bcd42618b3f5/Screenshot_2025-07-09_at_5.05.58%C3%A2__pm.png)

Selecting Standard Protection in the Vercel Dashboard.

You can combine Standard Protection with any of the following methods:

- [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
- [Passport](/docs/passport)
- [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection)
- [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)

### How to migrate to Standard Protection

When you enable Standard Protection, the production [generated deployment URL](/docs/deployments/generated-urls) becomes restricted. Update any fetch requests that use `VERCEL_URL` or `VERCEL_BRANCH_URL` from [System Environment Variables](/docs/environment-variables/system-environment-variables#system-environment-variables) to target the same domain the user requested, since those variables will no longer be publicly accessible.

> **Note:**
>
> The Framework Environment Variable `VERCEL_URL` is prefixed with the name of
> the framework. For example, `VERCEL_URL` for Next.js is
> `NEXT_PUBLIC_VERCEL_URL`, and `VERCEL_URL` for Nuxt is `NUXT_ENV_VERCEL_URL`.
> See the [Framework Environment
> Variables](/docs/environment-variables/framework-environment-variables)
> documentation for more information.

For client-side requests, use relative paths in the fetch call to target the current domain. This automatically includes the user's authentication cookie for protected URLs:

```ts
// Before
fetch(`${process.env.VERCEL_URL}/some/path`);

// After
fetch('/some/path');
// Note: For operations requiring fully qualified URLs, such as generating OG images,
// replace '/some/path' with the actual domain (e.g. 'https://yourdomain.com/some/path').
```

For server-side requests, use the origin from the incoming request and manually add request cookies to pass the user's authentication cookie:

```ts
export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const headers = { cookie: request.headers.get('cookie') ?? '' };

  return fetch(`${origin}/some/path`, { headers });
}
```

Bypassing protection using [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) is an option but not required for requests targeting the same domain.

## All Deployments

> Protecting all deployments is available on [all plans](/docs/plans)

Select **All Deployments** to secure all deployments (both preview and production), restricting public access entirely.

With this configuration, all URLs are protected, including your production domain `example.com` and [generated URLs](/docs/deployments/generated-urls) like `my-project-1234.vercel.app`.

![Selecting All Deployments in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/all-deployments-light.png)

Selecting All Deployments in the Vercel Dashboard.

You can combine All Deployments protection with any of the following methods:

- [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
- [Passport](/docs/passport)
- [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection)
- [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)

### Which requests All Deployments still allows

All Deployments restricts public access, but Deployment Protection still admits requests that pass its checks. With [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), Vercel users with suitable access rights can open protected URLs. Requests that carry a valid [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) secret skip the Password Protection, Vercel Authentication, and Trusted IPs checks. Other [bypass methods](/docs/deployment-protection/methods-to-bypass-deployment-protection) can also let requests through.

To block requests from users who pass Vercel Authentication, add a [Web Application Firewall (WAF) custom rule](/docs/vercel-firewall/vercel-waf/custom-rules) with the [Deny action](/docs/vercel-firewall/firewall-concepts#deny). After Deployment Protection allows a request, Vercel [checks it against your project's WAF rules](/docs/vercel-firewall/firewall-concepts#how-vercel-secures-requests). When a request matches a rule with the Deny action, Vercel returns a `403 Forbidden` response and the request doesn't reach your application. WAF custom rules are available on all plans, and a rule change takes effect as soon as you publish it from **Review Changes**, without a redeploy.

To stop requests that use a Protection Bypass for Automation secret, regenerate or delete the secret in your project settings. Each secret works on all deployments in the project until you revoke it. Vercel sets the secret as the `VERCEL_AUTOMATION_BYPASS_SECRET` environment variable when it builds a deployment, so regenerating or deleting it also breaks automation that uses the old value, such as CI or end-to-end tests. Redeploy to use the new secret.

## Only Production Deployments

> Protecting production deployments is available on [Enterprise](/docs/plans/enterprise) plan

Use [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips) to restrict access to production deployments to a specific list of IPv4 addresses.

Preview deployment URLs remain publicly accessible. This feature is **only available on the Enterprise plan**. To get access, [contact our sales team](/contact/sales).

![Selecting Only Production Deployments in the Vercel Dashboard.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/prod-deployments-light.png)

Selecting Only Production Deployments in the Vercel Dashboard.

## (Legacy) Standard Protection

**(Legacy) Standard Protection** protects all preview URLs and [deployment URLs](/docs/deployments/generated-urls). All [up to date production URLs](/docs/deployments/generated-urls) remain unprotected.

## (Legacy) Pre-Production Deployments

Select **(Legacy) Pre-Production Deployments** to protect preview URLs while the production environment remains publicly accessible.

For example, Vercel generates a preview URL such as `my-preview-5678.vercel.app`, which will be protected. In contrast, all production URLs, including any past or current generated production branch URLs like `*-main.vercel.app`, remain accessible.

## Password Protection pricing

Password Protection pricing depends on your plan and when your team started using the feature:

| Plan or billing model                                                     | Price                               | Coverage                                             |
| ------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| Hobby                                                                     | Not available                       | Upgrade to Pro to enable Password Protection         |
| Pro                                                                       | $20 per month per protected project | The project where you enable Password Protection     |
| Enterprise                                                                | Included                            | Every project through Team Level Password Protection |
| Existing Pro teams with the legacy Advanced Deployment Protection package | $150 per month per team             | Every project through Team Level Password Protection |

For project-priced Pro teams, enabling Password Protection adds a charge for that project. [Disable Password Protection from the project's settings](/docs/deployment-protection/methods-to-protect-deployments/password-protection#how-to-enable-and-manage-password-protection) to stop future charges for the project.

Vercel Authentication for All Deployments and Deployment Protection Exceptions do not require a paid add-on.

See [Usage & Pricing for Deployment Protection](/docs/deployment-protection/usage-and-pricing) for the full feature and plan comparison.

## Related resources

- [Methods to protect deployments](/docs/deployment-protection/methods-to-protect-deployments): Learn about each protection method in detail
- [Methods to bypass deployment protection](/docs/deployment-protection/methods-to-bypass-deployment-protection): Configure exceptions and shareable links
- [Usage & Pricing](/docs/deployment-protection/usage-and-pricing): Compare feature availability and pricing by plan
- [Vercel plans](/docs/plans): Compare plan features and pricing

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 6 · WebFetch: https://vercel.com/docs/functions/runtimes/node-js · 16:09:05</summary>

**url:** `https://vercel.com/docs/functions/runtimes/node-js`

**prompt:**

```text
Quote exactly: how /api directory functions work without a framework; the Web-standard handler signature (e.g. export function POST(request) or a default fetch export); and the supported Node.js versions. Report the page's last-updated date verbatim if shown.
```

</details>

<details>
<summary>Output of tool call 6 · 16:09:05</summary>

````text
Fetched https://vercel.com/docs/functions/runtimes/node-js (HTTP 200 OK, text/markdown, 12957 characters).
<fetched-web-content>
---
title: Using the Node.js Runtime with Vercel Functions
description: Look up Node.js handler signatures, request and response helpers, and dependency installation for JavaScript and TypeScript Vercel Functions.
url: "https://vercel.com/docs/functions/runtimes/node-js"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Node.js"
related:
  - /docs/functions/configuring-functions/runtime
  - /docs/functions/functions-api-reference
  - /docs/fluid-compute
  - /docs/frameworks/backend/hono
  - /docs/routing/rewrites
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel Functions use [Node.js by default](/docs/functions/configuring-functions/runtime#node.js) for JavaScript and TypeScript. You can use a [Web handler](/docs/functions/functions-api-reference#function-signature) or a [Node.js handler](#node.js-request-and-response-objects) with request and response helpers.

## Create a Node.js function in /api

Vercel creates a separate function for each supported source file in the root `api/` directory. Avoid creating a separate function for each API endpoint. Keep related routes in a shared function so [Fluid compute](/docs/fluid-compute#optimized-concurrency) can reuse instances across routes and Vercel builds fewer functions.

For example, you can use [Next.js Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers), a framework with routing support such as [Hono](/docs/frameworks/backend/hono), or define a single [`fetch` handler](/docs/functions/functions-api-reference?framework=other\&language=ts#fetch-web-standard) that receives requests for all HTTP methods and routes them by URL pathname. Keep shared utilities and route modules outside `api/` and import them from your function entry point.

Create a shared API entry point in the root `api/` directory using the [`fetch` Web Standard export](/docs/functions/functions-api-reference?framework=other\&language=ts#fetch-web-standard). As your API grows, add routing logic to this handler and configure [rewrites](/docs/routing/rewrites) to send related API paths to the same function:

```ts title="api/index.ts"
export default {
  fetch(request: Request) {
    return new Response('Hello from Vercel!');
  },
};
```

Alternatively, you can export each HTTP method as a separate export instead of using the `fetch` Web Standard export:

```ts title="api/index.ts"
export function GET(request: Request) {
  return new Response('Hello from Vercel!');
}
```

> **Note:**
>
> To use native ES modules in JavaScript handlers, use `.mjs` (for example,
> `api/index.mjs`) or set `"type": "module"` in the nearest `package.json`.
> Otherwise, Vercel compiles ES module syntax in `.js` files to CommonJS.

Check the [Functions API reference](/docs/functions/functions-api-reference) for handler signatures. For custom build steps and private npm packages, see [advanced Node.js configuration](/docs/functions/runtimes/node-js/advanced-node-configuration).

## Supported APIs

Vercel Functions using the Node.js runtime support [all Node.js APIs](https://nodejs.org/docs/latest/api/), including the web-standard [`Request` and `Response` APIs](/docs/functions/functions-api-reference#function-signature).

For functions with large dependencies, check the [bundle size limits](/docs/functions/limitations#bundle-size-limits).

## Node.js version

Choose a [supported Node.js version](/docs/functions/runtimes/node-js/node-js-versions) in your project settings. The `engines.node` field in `package.json` overrides that selection.

## Node.js dependencies

For dependencies listed in a `package.json` file at the root of a project, Vercel checks for lockfiles in the following order and uses the first match:

- If `yarn.lock` and either `bun.lock` or `bun.lockb` are present, `bun install` is executed
- If `yarn.lock` is present, `yarn install` is executed
- If `pnpm-lock.yaml` is present, `pnpm install` is executed
  - See [supported package managers](/docs/package-managers#supported-package-managers) for pnpm detection details
- If `package-lock.json` is present, `npm install` is executed
- If `bun.lock` or `bun.lockb` is present, `bun install` is executed
- If `vlt-lock.json` is present, `vlt install` is executed
- Otherwise, `npm install` is executed

If you need to select a specific version of a package manager, see [corepack](/docs/builds/configure-a-build#corepack).

## Using TypeScript with the Node.js runtime

The Node.js runtime supports TypeScript files inside the `/api` directory.

For example, export a `fetch` handler from `api/hello.ts`:

```typescript title="api/hello.ts"
export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const name = url.searchParams.get('name') || 'World';

    return Response.json({ message: `Hello ${name}!` });
  },
};
```

You can use a `tsconfig.json` file at the root of your project to configure the TypeScript compiler. Most options are supported aside from ["Path Mappings"](https://www.typescriptlang.org/docs/handbook/module-resolution.html#path-mapping) and ["Project References"](https://www.typescriptlang.org/docs/handbook/project-references.html).

## Node.js request and response objects

Node.js handlers that take `(request, response)` receive an [`IncomingMessage`](https://nodejs.org/api/http.html#http_class_http_incomingmessage) and a [`ServerResponse`](https://nodejs.org/api/http.html#http_class_http_serverresponse). Web handlers such as `fetch(request)` receive a web-standard `Request` and return a `Response`.

### Node.js helpers

The following helpers apply to Node.js handlers with `(request, response)` parameters. For web-standard handlers, use the [Web APIs](/docs/functions/functions-api-reference#function-signature) instead:

| method                               | description                                                                                                                                                                                         | object   |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `request.query`                      | An object containing the request's [query string](https://en.wikipedia.org/wiki/Query_string), or `{}` if the request does not have a query string.                                                 | Request  |
| `request.cookies`                    | An object containing the cookies sent by the request, or `{}` if the request contains no cookies.                                                                                                   | Request  |
| [`request.body`](#request-body)      | The parsed request body, or `undefined` if the request has no `Content-Type` header or an unsupported one.                                                                                          | Request  |
| `response.status(code)`              | A function to set the status code sent with the response where `code` must be a valid [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes). Returns `response` for chaining. | Response |
| `response.send(body)`                | A function to set the content of the response where `body` can be a `string`, an `object` or a `Buffer`.                                                                                            | Response |
| `response.json(obj)`                 | A function to send a JSON response where `obj` is the JSON object to send.                                                                                                                          | Response |
| `response.redirect(url)`             | A function to redirect to the URL derived from the specified path with status code "307 Temporary Redirect".                                                                                        | Response |
| `response.redirect(statusCode, url)` | A function to redirect to the URL derived from the specified path, with specified [HTTP status code](https://en.wikipedia.org/wiki/List_of_HTTP_status_codes).                                      | Response |

In `api/hello.ts`, read `who` from the request body, query string, or cookies:

```ts title="api/hello.ts"
import { VercelRequest, VercelResponse } from "@vercel/node";

module.exports = (request: VercelRequest, response: VercelResponse) => {
  let who = 'anonymous';

  if (request.body && request.body.who) {
    who = request.body.who;
  } else if (request.query.who) {
    who = request.query.who;
  } else if (request.cookies.who) {
    who = request.cookies.who;
  }

  response.status(200).send(`Hello ${who}!`);
};
```

Example Node.js Vercel Function using the `request.query`, `request.cookies`,
and `request.body` helpers. It returns greetings for the user specified using
`response.send()`.

> **Note:**
>
> If needed, you can opt-out of Vercel providing `helpers` using [advanced
> configuration](/docs/functions/runtimes/node-js/advanced-node-configuration).

### Request body

Vercel parses `request.body` according to the `Content-Type` header:

| `Content-Type` header               | Value of `request.body`                                                                 |
| ----------------------------------- | --------------------------------------------------------------------------------------- |
| No header                           | `undefined`                                                                             |
| `application/json`                  | An object representing the parsed JSON sent by the request.                             |
| `application/x-www-form-urlencoded` | An object representing the parsed data sent with the request.                           |
| `text/plain`                        | A string containing the text sent by the request.                                       |
| `application/octet-stream`          | A [Buffer](https://nodejs.org/api/buffer.html) containing the data sent by the request. |

With the `request.body` helper, you can build applications without extra dependencies or having to parse the content of the request manually.

> **Note:**
>
> The `request.body` helper is set using a [JavaScript
> getter](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Functions/get).
> In turn, it is only computed when it is accessed.

When the request body contains malformed JSON, accessing `request.body` will throw an error. You can catch that error by wrapping `request.body` with [`try...catch`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/try...catch):

```ts title="api/hello.ts"
try {
  request.body;
} catch (error) {
  return response.status(400).json({ error: 'My custom 400 error' });
}
```

Catching the error thrown by `request.body` with
[`try...catch`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Statements/try...catch).

The `request.body` helper returns the parsed body. If you need the unparsed body, for example to verify a webhook signature, write your function with the web-standard `Request` signature and [read the raw request body](/docs/functions/functions-api-reference#read-the-raw-request-body).

### Cancelled requests

Request cancellation must be enabled on a per-route basis. See [Functions API Reference](/docs/functions/functions-api-reference#cancel-requests) for more information.

You can listen for the `error` event on the request object to detect request cancellation:

```typescript title="api/cancel.ts" {5-8}
import { VercelRequest, VercelResponse } from '@vercel/node';

export default async (request: VercelRequest, response: VercelResponse) => {
  let cancelled = false;
  request.on('error', (error) => {
    if (error.message === 'aborted') {
      console.log('request aborted');
    }
    cancelled = true;
  });

  response.writeHead(200);

  for (let i = 1; i < 5; i++) {
    if (cancelled) {
      // the response must be explicitly ended
      response.end();
      return;
    }

    response.write(`Count: ${i}\n`);

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  response.end('All done!');
};
```

## Using Express with Vercel

[Deploy an Express app on Vercel](/docs/frameworks/backend/express) by exporting the app or keeping your existing `app.listen()` call. Vercel runs the router and middleware in a single function.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 7 · WebFetch: https://vercel.com/docs/environment-variables · 16:09:05</summary>

**url:** `https://vercel.com/docs/environment-variables`

**prompt:**

```text
Quote exactly what it says about server-side environment variables and whether a redeploy is needed after changing them. Report the page's last-updated date verbatim if shown.
```

</details>

<details>
<summary>Output of tool call 7 · 16:09:05</summary>

````text
Fetched https://vercel.com/docs/environment-variables (HTTP 200 OK, text/markdown, 14659 characters).
<fetched-web-content>
---
title: Environment variables
description: Learn more about environment variables on Vercel.
url: "https://vercel.com/docs/environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-11-08
navTitle: "Environment Variables"
related:
  - /docs/deployments/environments
  - /docs/environment-variables/sensitive-environment-variables
  - /docs/rbac/access-roles
  - /docs/environment-variables/rotating-secrets
  - /docs/builds/configure-a-build
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Environment variables are key-value pairs you configure outside your source code. You can set a different value for each [environment](/docs/deployments/environments). Vercel encrypts these values at rest.

When you add a variable in the dashboard or CLI, choose [**Config** or **Secret**](/docs/environment-variables/sensitive-environment-variables). Team members whose [role](/docs/rbac/access-roles) grants access can read Config values. Secret values are write-only after you save them. To replace an API key or token without downtime, follow the steps for [rotating environment variables](/docs/environment-variables/rotating-secrets).

## Build-time and runtime environment variables

You can read the same project environment variable at build time and at runtime. For example, a blog can use one API key for its content service:

| Phase         | When to read the variable                                                            | Example                                                               |
| ------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| At build time | Your [build step](/docs/builds/configure-a-build) needs the value to generate files. | Fetch blog posts with the API key and save each post as an HTML page. |
| At runtime    | Your [Vercel Function](/docs/functions) needs the value to handle a request.         | Use the API key to search for posts that match a visitor's query.     |

Keep credentials out of generated HTML, browser JavaScript, and API responses. Use your [framework's public prefix](/docs/environment-variables/framework-environment-variables) only for values visitors can see. For example, Next.js replaces `process.env.NEXT_PUBLIC_ANALYTICS_ID` in client code with its value at build time.

After changing a variable, [redeploy your project](/docs/deployments/managing-deployments#redeploy-a-project) in the affected environment. Existing deployments keep their original values, even when a function reads the variable at runtime.

## Creating environment variables

Environment variables can either be declared at the team or project level. When declared at the team level, they are available only to the projects that you [link them to](/docs/environment-variables/shared-environment-variables#linking-to-projects). When declared at the project level, they are only available to that project.

To learn how to create and manage environment variables, see [Managing environment variables](/docs/environment-variables/managing-environment-variables).

### Add variables in bulk

To add many variables at once, such as when you move a project from another platform, use an existing `.env` file. In the **Add Environment Variable** form, paste the file's contents into the **Key** field, or select **Import .env** and choose the file. Vercel creates one variable for each line. Review the type and environments for each variable before you save.

### Choose Config or Secret from the CLI

[`vercel env add`](/docs/cli/env#type) accepts these flags to set a variable's type. `vercel env update` accepts `--type` and `--sensitive`:

| Type   | Flag            | Equivalent flag  |
| ------ | --------------- | ---------------- |
| Config | `--type config` | `--no-sensitive` |
| Secret | `--type secret` | `--sensitive`    |

`--visibility` is a deprecated alias for `--type`, so `--visibility secret` still creates a Secret. Passing `--sensitive` or `--no-sensitive` with a conflicting `--type` returns an error. If you omit all of these flags, the CLI uses the [default type for the target environment](/docs/cli/env#type).

## Environment variable size

Developers on all plans using the runtimes stated below can use a total of **64 KB** in Environment Variables **per-Deployment** on Vercel. This [limit](/docs/limits#environment-variables) is for all variables combined, and so no **single** variable can be larger than 64 KB. The total size includes any variables configured through the dashboard or the [CLI](/docs/cli).

With support for 64 KB of environment variables, you can add large values for authentication tokens, JWTs, or certificates.

Deployments using the following runtimes can support environment variables up to 64 KB:

- Node.js
- Python
- Ruby
- Go

Vercel also provides support for custom runtimes, through the Build Output API. For information on creating custom runtime support, see the following guides:

- [Guides for runtime builders](https://github.com/vercel/vercel/blob/main/DEVELOPING_A_RUNTIME.md#supporting-large-environment)
- [Build Output API documentation](/docs/build-output-api/primitives#base-config)

> **Note:**
>
> While Vercel allows environment variables up to a total of 64KB in size,
> functions and Middleware using the `edge` runtime are limited to 5KB per
> Environment Variable.

## Environments

For each Environment Variable, you can select one or more Environments to apply the Variable to:

| Environment                                                                   | Description                                                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**Production**](/docs/deployments/environments#production-environment)       | When selected, the Environment Variable will be applied to your next Production Deployment. To create a Production Deployment, push a commit to the [Production Branch](/docs/git#production-branch) (usually `main`) or run `vercel --prod`.                                                        |
| [**Preview**](#preview-environment-variables)                                 | The Environment Variable is applied to your next Preview Deployment. Preview Deployments are created when you push to a branch that is not the [Production Branch](/docs/git#production-branch) or run `vercel`.                                                                                     |
| [**Custom environments**](/docs/deployments/environments#custom-environments) | With custom environments you can choose to [import environment variables](/docs/deployments/environments#custom-environments) from another environment and [detach](/docs/deployments/environments#custom-environments) when you need to update the environment variable for your custom environment |
| **[Development](#development-environment-variables)**                         | The Environment Variable is used when running your project locally with `vercel dev` or your preferred development command. To download Development Environment Variables, run [`vercel env pull`](/docs/cli/env).                                                                                   |

### Preview environment variables

> **Note:**
>
> You need Vercel CLI version 22.0.0 or higher to use the features described in
> this section.

Preview environment variables are applied to deployments from any Git branch that does not match the [Production Branch](/docs/git#production-branch). When you add a preview environment variable, you can choose to apply to all non-production branches or you can select a specific branch.

![Adding an Environment Variable](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/environment-variables/env-var-section-light.png)

Adding an Environment Variable

Any branch-specific variables will override other preview environment variables with the same name. This means you don't need to replicate all your existing preview environment variables for each branch – you only need to add the values you wish to override.

### Development environment variables

> **Note:**
>
> You need Vercel CLI version 21.0.1 or higher to use the features described in
> this section.

Environment variables for local development are defined in the `.env.local` file. This is a plain text file that contains `key=value` pairs of environment variables, that you can manually create in your project's root directory to define specific variables.

You can use the `vercel env pull` command to automatically create and populate the `.env.local` file with the environment variables from your Vercel project:

```text
vercel env pull
Downloading Development Environment Variables for Project my-lovely-project
✅ Created .env.local file [510ms]
```

This command creates a `.env.local` file in your project's current directory with the environment variables from your Vercel project's **Development** environment.

If you're using [`vercel dev`](/docs/cli/dev), there's no need to run `vercel env pull`, as `vercel dev` automatically downloads the Development Environment Variables into memory. For more information on the `vercel env` command, see the [CLI](/docs/cli/env) docs.

For more information, see [Environment variables for local development](/docs/deployments/environments#local-development-environment).

## Integration environment variables

[Integrations](/docs/integrations) can automatically add environment variables to your Project Settings.
In that case, the Integration that added the Variable will be displayed in your project settings:

![An Environment Variable added by the MongoDB Integration.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/environment-variables/integration-env-variable-light.png)

An Environment Variable added by the MongoDB Integration.

For Native Marketplace resources, the variable scope matches the environments on the project connection. The scope can include Production, Preview, Development, and individual Custom Environments. A Custom Environment uses the provider's Preview secret value when one exists. Otherwise, the Custom Environment uses the default secret value.

## Troubleshooting environment variables

If a variable doesn't have the value you expect, find your symptom in the following table:

| Symptom                                                     | Cause                                                                                                                                                                                            | Fix                                                                                                                                                                                                     |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A change in the dashboard has no effect                     | The deployment serving the request predates the change.                                                                                                                                          | [Redeploy](/docs/deployments/managing-deployments#redeploy-a-project) the project and check that the new deployment serves the request.                                                                 |
| A `NEXT_PUBLIC_` variable is `undefined` in the browser     | Next.js doesn't inline dynamic lookups such as `process.env[name]`.                                                                                                                              | Reference the public variable by its full name, check that it's set for the environment you build, and redeploy.                                                                                        |
| A preview deployment reads the wrong values                 | The variable isn't scoped to Preview, or code that branches on `VERCEL_ENV` runs in a [custom environment](/docs/deployments/environments#custom-environments), where `VERCEL_ENV` is `preview`. | Check the variable's environments. To identify a custom environment, read [`VERCEL_TARGET_ENV`](/docs/environment-variables/system-environment-variables), which returns the custom environment's name. |
| A Turborepo build uses values from another environment      | Turborepo leaves environment variables out of its cache key unless `turbo.json` lists them, so it can reuse a build made with different values.                                                  | List the variables in `env` for each task or in `globalEnv` in `turbo.json`.                                                                                                                            |
| System environment variables are empty in local development | Deployment-specific [system environment variables](/docs/environment-variables/system-environment-variables), such as `VERCEL_GIT_REPO_OWNER`, are set only when Vercel builds a deployment.     | Set the values you need in `.env.local` for local development.                                                                                                                                          |

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 8 · WebFetch: https://vercel.com/docs/builds/configure-a-build · 16:09:06</summary>

**url:** `https://vercel.com/docs/builds/configure-a-build`

**prompt:**

```text
Quote exactly what it says about zero-config static output from a public directory with no framework or build step. Report the page's last-updated date verbatim if shown.
```

</details>

<details>
<summary>Output of tool call 8 · 16:09:06</summary>

````text
Fetched https://vercel.com/docs/builds/configure-a-build (HTTP 200 OK, text/markdown, 31936 characters).
<fetched-web-content>
---
title: Configuring a Build
description: Vercel automatically configures the build settings for many front-end frameworks, but you can also customize the build according to your requirements.
url: "https://vercel.com/docs/builds/configure-a-build"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "Configuring a Build"
related:
  - /docs/deployments
  - /docs/functions/runtimes/node-js/node-js-versions
  - /docs/builds/managing-builds
  - /docs/project-configuration/vercel-json
  - /docs/projects
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

When you make a [deployment](/docs/deployments), Vercel **builds** your project. During this time, Vercel performs a "shallow clone" on your Git repository using the command `git clone --depth=10 (...)` and fetches ten levels of git commit history. This means that only the latest ten commits are pulled and not the entire repository history.

Vercel automatically configures the build settings for many front-end frameworks, but you can also customize the build according to your requirements.

To configure your Vercel build with customized settings, choose a project from the [dashboard](/dashboard) and go to its **Settings** section in the sidebar.

The **Build and Deployment** section of the Settings tab offers the following options to customize your build settings:

- [Framework Settings](#framework-settings)
- [Root Directory](#root-directory)
- [Node.js Version](/docs/functions/runtimes/node-js/node-js-versions#setting-the-node.js-version-in-project-settings)
- [Prioritizing Production Builds](/docs/builds/managing-builds#prioritize-production-builds)
- [On-Demand Concurrent Builds](/docs/builds/managing-builds#on-demand-concurrent-builds)

## Framework Settings

If you'd like to override the settings or specify a different framework, you can do so from
the **Framework Settings** section.

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/build-step/framework-settings-light.png)

Framework settings.

### Framework Preset

You have a wide range of frameworks to choose from, including Next.js, Svelte, and Nuxt. In several use cases, Vercel automatically detects your project's framework and sets the best settings for you.

Inside the Framework Preset settings, use the drop-down menu to select the framework of your choice. This selection will be used for **all deployments** within your Project. The available frameworks are listed below:

- **Angular**: Angular is a TypeScript-based cross-platform framework from Google.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/angular) · [View Demo](https://angular-template.vercel.app)

- **Astro**: Astro is a new kind of static site builder for the modern web. Powerful developer experience meets lightweight output.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/astro) · [View Demo](https://astro-template.vercel.app)

- **Brunch**: Brunch is a fast and simple webapp build tool with seamless incremental compilation for rapid development.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/brunch) · [View Demo](https://brunch-template.vercel.app)

- **Container**: Deploy any project as a container image built from a Dockerfile.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/container)

- **React**: Create React App allows you to get going with React in no time.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/create-react-app) · [View Demo](https://create-react-template.vercel.app)

- **Django**: Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.&#x20;

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/django)

- **Docusaurus (v1)**: Docusaurus makes it easy to maintain Open Source documentation websites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/docusaurus) · [View Demo](https://docusaurus-template.vercel.app)

- **Docusaurus (v2+)**: Docusaurus makes it easy to maintain Open Source documentation websites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/docusaurus-2) · [View Demo](https://docusaurus-2-template.vercel.app)

- **Dojo**: Dojo is a modern progressive, TypeScript first framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/dojo) · [View Demo](https://dojo-template.vercel.app)

- **Eleventy**: 11ty is a simpler static site generator written in JavaScript, created to be an alternative to Jekyll.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/eleventy) · [View Demo](https://eleventy-template.vercel.app)

- **Elysia**: Ergonomic framework for humans

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/elysia)

- **Ember.js**: Ember.js helps webapp developers be more productive out of the box.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ember) · [View Demo](https://ember-template.vercel.app)

- **eve**: A filesystem-first framework for durable backend agents on Vercel.

  [Deploy](https://vercel.com/new/clone?demo-title=eve+Chat+Template\&demo-description=A+persisted+Next.js+chat+template+for+eve%2C+built+with+shadcn%2Fui%2C+Tailwind+CSS%2C+Streamdown%2C+Better+Auth%2C+Drizzle%2C+and+Neon.\&demo-url=https%3A%2F%2Feve-chat-template.labs.vercel.dev%2F\&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2FYXYTquqpBmvVFbASdIvrC%2F04d5a87ebe706ed31adc65193f3b4cdd%2Feve-chat__1_.png\&project-name=eve+Chat+Template\&repository-name=eve-chat-template\&repository-url=https%3A%2F%2Fgithub.com%2Fvercel-labs%2Feve-chat-template\&from=templates\&skippable-integrations=1) · [View Demo](https://eve-chat-template.labs.vercel.dev/)

- **Express**: Fast, unopinionated, minimalist web framework for Node.js

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/express) · [View Demo](https://express-vercel-example-demo.vercel.app/)

- **Factory (Eve)**: A software factory built with Eve.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/factory-eve)

- **FastAPI**: FastAPI framework, high performance, easy to learn, fast to code, ready for production

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fastapi) · [View Demo](https://vercel-fastapi-gamma-smoky.vercel.app/)

- **FastHTML**: The fastest way to create an HTML app

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fasthtml) · [View Demo](https://fasthtml-template.vercel.app)

- **Fastify**: Fast and low overhead web framework, for Node.js

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/fastify)

- **Flask**: The Python micro web framework

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/flask)

- **Gatsby.js**: Gatsby helps developers build blazing fast websites and apps with React.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/gatsby) · [View Demo](https://gatsby.vercel.app)

- **Go**: An open-source programming language supported by Google.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/go)

- **Gridsome**: Gridsome is a Vue.js-powered framework for building websites & apps that are fast by default.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/gridsome) · [View Demo](https://gridsome-template.vercel.app)

- **H3**: Universal, Tiny, and Fast Servers

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/h3)

- **Hexo**: Hexo is a fast, simple & powerful blog framework powered by Node.js.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hexo) · [View Demo](https://hexo-template.vercel.app)

- **Hono**: Web framework built on Web Standards

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hono) · [View Demo](https://hono.vercel.dev)

- **Hugo**: Hugo is the world’s fastest framework for building websites, written in Go.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hugo) · [View Demo](https://hugo-template.vercel.app)

- **Hydrogen (v1)**: React framework for headless commerce

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/hydrogen) · [View Demo](https://hydrogen-template.vercel.app)

- **Ionic Angular**: Ionic Angular allows you to build mobile PWAs with Angular and the Ionic Framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ionic-angular) · [View Demo](https://ionic-angular-template.vercel.app)

- **Ionic React**: Ionic React allows you to build mobile PWAs with React and the Ionic Framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/ionic-react) · [View Demo](https://ionic-react-template.vercel.app)

- **Jekyll**: Jekyll makes it super easy to transform your plain text into static websites and blogs.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/jekyll) · [View Demo](https://jekyll-template.vercel.app)

- **Koa**: Expressive middleware for Node.js using ES2017 async functions

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/koa)

- **Mastra**: Build AI agents with a modern TypeScript stack

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/mastra)

- **Middleman**: Middleman is a static site generator that uses all the shortcuts and tools in modern web development.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/middleman) · [View Demo](https://middleman-template.vercel.app)

- **NestJS**: Framework for building efficient, scalable Node.js server-side applications

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nestjs)

- **Next.js**: Next.js makes you productive with React instantly — whether you want to build static or dynamic sites.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nextjs) · [View Demo](https://nextjs-template.vercel.app)

- **Nitro**: Nitro is a next generation server toolkit.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nitro) · [View Demo](https://nitro-template.vercel.app)

- **Node**: Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/node)

- **Nuxt**: Nuxt is the open source framework that makes full-stack development with Vue.js intuitive.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/nuxtjs) · [View Demo](https://nuxtjs-template.vercel.app)

- **Parcel**: Parcel is a zero configuration build tool for the web that scales to projects of any size and complexity.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/parcel) · [View Demo](https://parcel-template.vercel.app)

- **Polymer**: Polymer is an open-source webapps library from Google, for building using Web Components.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/polymer) · [View Demo](https://polymer-template.vercel.app)

- **Preact**: Preact is a fast 3kB alternative to React with the same modern API.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/preact) · [View Demo](https://preact-template.vercel.app)

- **Python**: Python is a programming language that lets you work quickly and integrate systems more effectively.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/python)

- **React Router**: Declarative routing for React

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/react-router) · [View Demo](https://react-router-v7-template.vercel.app)

- **RedwoodJS**: RedwoodJS is a full-stack framework for the Jamstack.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/redwoodjs) · [View Demo](https://redwood-template.vercel.app)

- **Remix**: Build Better Websites

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/remix) · [View Demo](https://remix-run-template.vercel.app)

- **Saber**: Saber is a framework for building static sites in Vue.js that supports data from any source.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/saber)

- **Sanity**: The back-end built for AI content operations. Power web, mobile, and agentic applications at scale.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sanity) · [View Demo](https://template-studio-clean.sanity.dev)

- **Sanity (v2 - legacy)**: The structured content platform.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sanity-v2) · [View Demo](https://sanity-studio-template.vercel.app)

- **Scully**: Scully is a static site generator for Angular.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/scully) · [View Demo](https://scully-template.vercel.app)

- **Services**: Multiple services deployed as serverless functions within your project.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/services)

- **SolidStart (v0)**: Simple and performant reactivity for building user interfaces.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/solidstart) · [View Demo](https://solid-start-template.vercel.app)

- **SolidStart (v1)**: Simple and performant reactivity for building user interfaces.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/solidstart-1) · [View Demo](https://solid-start-template.vercel.app)

- **Stencil**: Stencil is a powerful toolchain for building Progressive Web Apps and Design Systems.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/stencil) · [View Demo](https://stencil.vercel.app)

- **Storybook**: Frontend workshop for UI development

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/storybook)

- **SvelteKit**: SvelteKit is a framework for building web applications of all sizes.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/sveltekit-1) · [View Demo](https://sveltekit-1-template.vercel.app)

- **TanStack Start**: Full-stack Framework powered by TanStack Router for React and Solid.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/tanstack-start)

- **TanStack Start**: Full-stack Framework powered by TanStack Router imported from Lovable

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/tanstack-start-lovable)

- **UmiJS**: UmiJS is an extensible enterprise-level React application framework.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/umijs) · [View Demo](https://umijs-template.vercel.app)

- **Vite**: Vite is a new breed of frontend build tool that significantly improves the frontend development experience.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vite) · [View Demo](https://vite-vue-template.vercel.app)

- **VitePress**: VitePress is VuePress' little brother, built on top of Vite.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vitepress) · [View Demo](https://vitepress-starter-template.vercel.app)

- **Vue.js**: Vue.js is a versatile JavaScript framework that is as approachable as it is performant.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vue) · [View Demo](https://vue-template.vercel.app)

- **VuePress**: Vue-powered Static Site Generator

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/vuepress) · [View Demo](https://vuepress-starter-template.vercel.app)

- **xmcp**: The MCP framework for building AI-powered tools

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/xmcp) · [View Demo](https://xmcp-template.vercel.app/)

- **Zola**: Everything you need to make a static site engine in one binary.

  [Deploy](https://vercel.com/new/clone?repository-url=https://github.com/vercel/vercel/tree/main/examples/zola) · [View Demo](https://zola-template.vercel.app)

However, if no framework is detected, "Other" will be selected. In this case, the Override toggle for the Build Command will be enabled by default so that you can enter the build command manually. The remaining deployment process is that for default frameworks.

If you would like to override Framework Preset for a **specific deployment**, add [`framework`](/docs/project-configuration/vercel-json#framework) to your `vercel.json` configuration.

#### Deploying Storybook alongside your application

[Storybook](https://storybook.js.org/) has its own Framework Preset. Storybook usually lives in the same repository as an application that uses another framework, so Vercel selects the application's framework when it detects both. To deploy Storybook as its own site:

1. Create a second [project](/docs/projects) from the same Git repository, and set its [root directory](#root-directory) to the directory that contains your `.storybook` folder
2. In the new project's **Framework Settings**, select **Storybook** as the Framework Preset
3. Deploy the project

With the Storybook preset, Vercel runs `storybook build` as the Build Command and serves the static site from the `storybook-static` Output Directory. If your Storybook build uses a different command or output directory, override the [Build Command](#build-command) and [Output Directory](#output-directory) in the same settings.

Each push then creates a deployment for both projects, so every pull request gets a preview URL for the application and another for your component library.

### Build Command

Vercel uses your framework's default Build Command unless you override it. With [Next.js](https://nextjs.org/), Vercel runs the `build` script in `package.json` if it exists and falls back to `next build` otherwise.

To change the command for the whole project, turn on **Override** for **Build Command** and enter your command. The `buildCommand` property in [`vercel.json`](/docs/project-configuration/vercel-json#buildcommand) or [`vercel.ts`](/docs/project-configuration/vercel-ts#buildcommand) takes precedence over the dashboard setting for deployments from that commit.

> **Note:**
>
> If you update the **Override** setting, it will be applied on your next
> deployment.

#### Conditional build commands

To run a different build command for each environment or Git branch, set **Build Command** to `sh vercel.sh`. To cancel a deployment instead, use the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step). Exiting the Build Command with `0` signals success.

This example runs a production or staging build based on the environment, then checks for the `docs` branch on other deployments. Define the corresponding npm scripts in `package.json` and commit `vercel.sh` in your project's [Root Directory](#root-directory):

```bash title="vercel.sh"
if [ "$VERCEL_ENV" = "production" ]; then
  npm run build:production
elif [ "$VERCEL_TARGET_ENV" = "staging" ]; then
  npm run build:staging
elif [ "$VERCEL_GIT_COMMIT_REF" = "docs" ]; then
  npm run build:docs
else
  npm run build
fi
```

`VERCEL_ENV` is `production`, `preview`, or `development`. It reports `preview` for [custom environments](/docs/deployments/environments#custom-environments). Use `VERCEL_TARGET_ENV` to read the environment name. For pushes to deploy to `staging`, open **Settings** > **Environments**, select `staging`, and set **Branch Tracking** to match your branch. `VERCEL_GIT_COMMIT_REF` holds the Git branch name regardless of the environment.

To keep the command in Git, add `"buildCommand": "sh vercel.sh"` to `vercel.json` or `buildCommand: 'sh vercel.sh'` to the `config` export in `vercel.ts`. Use only one configuration file.

To test a `staging` build locally, [pull the project settings and environment variables](/docs/cli/pull) and [build for the same environment](/docs/cli/build#environment). If you use `vercel build --target=staging` in an older script, switch to `--environment=staging`:

```bash
vercel pull --environment=staging
vercel build --environment=staging
```

If the script runs the wrong command, [enable access to system environment variables](/docs/environment-variables/system-environment-variables#enable-system-environment-variables) and print the branch and environment names in your build logs. If you get a permission error, use `sh vercel.sh` so the script doesn't need execute permission. Vercel ignores dashboard build settings when `vercel.json` contains a legacy [`builds` array](/docs/project-configuration/vercel-json#builds).

#### Set a custom build timeout

Vercel ends a build when it reaches the [maximum build duration](/docs/builds#limits-and-resources). To fail a build sooner, wrap your Build Command with the Linux [`timeout`](https://man7.org/linux/man-pages/man1/timeout.1.html) command. `timeout` runs a command and ends it after the duration you set.

For example, this Build Command stops a Next.js build that runs for longer than 15 minutes:

```bash title="Build Command"
timeout 15m next build
```

The duration is a number with an optional unit: `s` for seconds, `m` for minutes, or `h` for hours. Without a unit, `timeout` reads the number as seconds.

When the build runs past the duration, `timeout` ends it with exit status `124`. The deployment fails, and the build logs show this error:

**Source language:** `txt`

```text
Error: Command "timeout 15m next build" exited with 124
```

To find the command to wrap, check the Build Command in your project settings or the [`buildCommand`](/docs/project-configuration/vercel-json#buildcommand) value in `vercel.json`. If neither is set, wrap your framework's default build command.

### Output Directory

After building a project, most frameworks output the resulting build in a directory. Only the contents of this **Output Directory** will be served statically by Vercel.

If Vercel detects a framework, the output directory will automatically be configured.

> **Note:**
>
> If you update the **Override** setting, it will be applied on your next
> deployment.

For projects that [do not require building](#skip-build-step), you might want to serve the files in the root directory. In this case, do the following:

- Choose "Other" as the Framework Preset. This sets the output directory as `public` if it exists or `.` (root directory of the project) otherwise
- If your project doesn’t have a `public` directory, it will serve the files from the root directory
- Alternatively, you can turn on the **Override** toggle and leave the field empty (in which case, the build step will be skipped)

If you would like to override the Output Directory for a **specific deployment**, add [`outputDirectory`](/docs/project-configuration/vercel-json#outputdirectory) to your `vercel.json` configuration.

### Install Command

Vercel auto-detects the install command during the build step. It installs dependencies from `package.json`, including `devDependencies` ([which can be excluded](/docs/deployments/troubleshoot-a-build#excluding-development-dependencies)). If `devDependencies` are missing during a build, see [Missing development dependencies](/docs/deployments/troubleshoot-a-build#missing-development-dependencies). The install path is set by the [root directory](#root-directory).

The install command can be managed in two ways: through a project override, or per-deployment. See [manually specifying a package manager](/docs/package-managers#manually-specifying-a-package-manager) for more details.

To learn what package managers are supported on Vercel, see the [package manager support](/docs/package-managers) documentation.

#### Corepack

> **Warning:**
>
> Corepack is considered
> [experimental](https://nodejs.org/docs/latest-v16.x/api/documentation.html#stability-index)
> and therefore, breaking changes or removal may occur in any future release of
> Node.js.

[Corepack](https://nodejs.org/docs/latest-v16.x/api/corepack.html) is an experimental tool that allows a Node.js project to pin a specific version of a package manager.

You can enable Corepack by adding an [environment variable](/docs/environment-variables) with name `ENABLE_EXPERIMENTAL_COREPACK` and value `1` to your Project.

Then, set the [`packageManager`](https://nodejs.org/docs/latest-v16.x/api/packages.html#packagemanager) property in the `package.json` file in the root of your repository. For example:

```json title="package.json"
{
  "packageManager": "pnpm@7.5.1"
}
```

A `package.json` file with [pnpm](https://pnpm.io/)
version 7.5.1

If an install step that uses Corepack fails with `Cannot find matching keyid`, see [Corepack cannot find matching keyid](/docs/errors/error-list#corepack-cannot-find-matching-keyid).

#### Custom Install Command for your API

The Install Command defined in the Project Settings will be used for front-end frameworks that support Vercel functions for APIs.

If you're using [Vercel functions](/docs/functions) defined in the natively supported `api` directory, a different Install Command will be used depending on the language of the Vercel Function.

For Node.js functions, you can replace this Install Command in `vercel.json`. Add the `installCommand` property to the [`functions`](/docs/project-configuration/vercel-json#functions) entry whose glob pattern matches your functions. An empty string skips the install. You cannot customize the Install Command for other runtimes.

For example, this configuration installs dependencies with `pnpm install` for the JavaScript functions in the `api` directory:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/**/*.js": {
      "installCommand": "pnpm install"
    }
  }
}
```

This property is separate from the top-level [`installCommand`](/docs/project-configuration/vercel-json#installcommand) property, which overrides the Install Command in Project Settings.

### Development Command

This setting is relevant only if you’re using `vercel dev` locally to develop your project. Use `vercel dev` only if you need to use Vercel platform features like [Vercel functions](/docs/functions). Otherwise, it's recommended to use the development command your framework provides (such as `next dev` for Next.js).

The Development Command settings allow you to customize the behavior of `vercel dev`. If Vercel detects a framework, the development command will automatically be configured.

If you’d like to use a custom command for `vercel dev`, you can turn on the **Override** toggle. Please note the following:

- If you specify a custom command, your command must pass your framework's `$PORT` variable (which contains the port number). For example, in [Next.js](https://nextjs.org/) you should use: `next dev --port $PORT`
- If the development command is not specified, `vercel dev` will fail. If you've selected "Other" as the framework preset, the default development command will be empty
- You must create a deployment and have your local project linked to the project on Vercel (using `vercel`). Otherwise, `vercel dev` will not work correctly

If you would like to override the Development Command, add [`devCommand`](/docs/project-configuration/vercel-json#devcommand) to your `vercel.json` configuration.

### Skip Build Step

Some static projects do not require building. For example, a website with only HTML/CSS/JS source files can be served as-is.

In such cases, you should:

- Specify "Other" as the framework preset
- Enable the **Override** option for the Build Command
- Leave the Build Command empty

This prevents running the build, and your content is served directly.

## Root Directory

In some projects, the top-level directory of the repository may not be the root directory of the app you’d like to build. For example, your repository might have a front-end directory containing a stand-alone [Next.js](https://nextjs.org/) app.

For such cases, you can specify the project Root Directory. If you do so, please note the following:

- By default, your build can access files outside of that directory, and your commands can use `..` to move up a level. If you turn off **Include files outside the root directory in the Build Step** in the **Root Directory** settings, your build cannot access files outside of that directory
- This setting also applies to [Vercel CLI](/docs/cli). Instead of running `vercel <directory-name>` to deploy, specify `<directory-name>` here so you can just run `vercel`

To configure the Root Directory:

1. Navigate to the **Build and Deployment** page of your **Project Settings**
2. Scroll down to **Root Directory**
3. Enter the path to the root directory of your app
4. Click **Save** to apply the changes

> **Note:**
>
> If you update the root directory setting, it will be applied on your next
> deployment.

#### Skipping unaffected projects

In a monorepo, you can [skip deployments](/docs/monorepos#skipping-unaffected-projects) for projects that were not affected by a commit. To configure:

1. Navigate to the **Build and Deployment** page of your **Project Settings**
2. Scroll down to **Root Directory**
3. Enable the **Skip deployment** switch

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

### Helper · 29 December 2026, 16:09:24 IST

All 8 pages fetched with HTTP 200. None failed.

**1. Region (https://vercel.com/docs/functions/configuring-functions/region), lastUpdated 2026-12-16**
- Default: "New projects default to Washington, D.C., USA (`iad1`)."
- Hobby: the Limits table lists "Hobby | Single region", and "Pro | 3 regions". The page does not say Hobby can't pick bom1, but it also doesn't say Hobby can. Hobby is limited to one region.
- Setting it: dashboard (Settings > Functions > Function Regions), `vercel.json` with `"regions": ["sfo1"]` as the example, or CLI `--regions`.
- Deploying to more regions than the plan allows "causes the deployment to fail."

**2. Regions (https://vercel.com/docs/regions), lastUpdated 2026-12-09**
- Confirmed: the table row reads "bom1 | ap-south-1 | Mumbai, India".

**3. Duration (https://vercel.com/docs/functions/configuring-functions/duration), lastUpdated 2026-12-16**
- Hobby row: "Hobby | 300 seconds | 300 seconds | Not available" (Default | Maximum | Extended maximum beta).

**4. Hobby plan (https://vercel.com/docs/plans/hobby), lastUpdated 2026-11-12**
- Price: "The Hobby plan is **free**", with prices in USD excluding taxes.
- Selected limits: Function Invocations 1,000,000; Active CPU 4 CPU-hrs; Provisioned Memory 360 GB-hrs; Fast Data Transfer 100 GB; Projects 200; Deployments per day 100; Build vCPUs 2; Runtime logs 1 hour.
- Commercial use: the page has no commercial-use restriction text. I did not fetch the linked terms or fair-use pages, so that question is unanswered here.

**5. Deployment Protection (https://vercel.com/docs/deployment-protection), lastUpdated 2026-11-24**
- Production domains: Standard Protection "protects all domains except production domains." It is "available on all plans." The page does not explicitly state the default for new Hobby projects.
- Preview/generated URLs: under Standard Protection they are protected. The Hobby plan page lists "Vercel Authentication for preview and production deployments" as included. Password Protection is "Not available" on Hobby.
- Net: preview URLs are behind login when protection applies. Whether it is on by default for a new Hobby project is not stated in what I read.

**6. Node.js runtime (https://vercel.com/docs/functions/runtimes/node-js), lastUpdated 2026-12-16**
- `/api` without a framework: "Vercel creates a separate function for each supported source file in the root `api/` directory."
- Web-standard signatures: the page shows `export default { fetch(request: Request) { ... } }`. It also says: "export each HTTP method as a separate export," with the example `export function GET(request: Request) { return new Response('Hello from Vercel!'); }`. So `export function POST(request)` is the same pattern.
- Node versions: not listed on this page. It says "Choose a [supported Node.js version](...) in your project settings. The `engines.node` field in `package.json` overrides that selection." The versions page (`/docs/functions/runtimes/node-js/node-js-versions`) was not fetched.

**7. Environment variables (https://vercel.com/docs/environment-variables), lastUpdated 2026-11-08**
- Redeploy: "After changing a variable, redeploy your project in the affected environment. Existing deployments keep their original values, even when a function reads the variable at runtime."
- Server-side: the page says to "Keep credentials out of generated HTML, browser JavaScript, and API responses," and to use a framework public prefix "only for values visitors can see."

**8. Configuring a build (https://vercel.com/docs/builds/configure-a-build), lastUpdated 2026-12-15**
- Yes, with the "Other" preset: "Choose "Other" as the Framework Preset. This sets the output directory as `public` if it exists or `.` (root directory of the project) otherwise."
- Also: "If no framework is detected, "Other" will be selected." For no build at all, the page says to enable the Build Command Override and leave it empty. It describes a site "with only HTML/CSS/JS source files" as "served as-is."
- These are dashboard settings. The page does not use the term "zero-config" for this case.
