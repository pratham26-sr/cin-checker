# Helper 13: Check Vercel fair use and Node versions

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 16:09:51 IST to 29 December 2026, 16:10:20 IST |
| Contains | 7 tool calls |
| Agent ID | `agent-a06942d5763a52d09` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 16:09:51 IST

Quote verbatim, with dates, from official Vercel pages; say what fails:
1. https://vercel.com/docs/limits/fair-use-guidelines — exact text on Hobby being non-commercial/personal use and the definition of commercial usage
2. https://vercel.com/docs/functions/runtimes/node-js/node-js-versions — supported/default Node versions (is 24.x supported?)
3. https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication — is Vercel Authentication/Standard Protection on by default for new projects; are production domains exempt
4. https://vercel.com/docs/project-configuration/vercel-json — "regions", "functions.maxDuration" and "outputDirectory" properties; any Hobby restriction on regions

<details>
<summary>Tool call 1 · WebFetch: https://vercel.com/docs/limits/fair-use-guidelines · 16:09:53</summary>

**url:** `https://vercel.com/docs/limits/fair-use-guidelines`

**prompt:**

```text
Quote verbatim the exact text about Hobby plan being for non-commercial / personal use only, and the exact definition of commercial usage. Include any dates shown on the page (last updated, effective dates). Quote each passage under 125 characters.
```

</details>

<details>
<summary>Output of tool call 1 · 16:09:53</summary>

```text
Fetched https://vercel.com/docs/limits/fair-use-guidelines (HTTP 200 OK, text/markdown, 6129 characters).
<fetched-web-content>
---
title: Fair Use Guidelines
description: Learn how Vercel applies fair use guidelines across plans and usage-based resources.
url: "https://vercel.com/docs/limits/fair-use-guidelines"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "Fair Use Guidelines"
related:
  - /docs/pricing/regional-pricing
  - /docs/functions/usage-and-pricing
  - /docs/image-optimization/limits-and-pricing
  - /docs/global-config/global-config-limits
  - /docs/plans/hobby
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel usage is subject to these fair use guidelines across plans and usage-based resources. Below is a rule-of-thumb for determining which projects fall within our definition of "fair use" and which do not.

### Examples of fair use

- Static sites
- Hybrid apps
- Frontend apps
- Single page applications
- Functions that query DBs or APIs
- Blogs, ecommerce, and marketing sites

### Never fair use

- Proxies and VPNs
- Media hosting for hot-linking
- Scrapers
- Crypto Mining
- Load Testing without authorization
- Penetration testing

## Usage guidelines

As a guideline for our community, we expect most users to fall within the below ranges for each plan. These guidelines are not Pro plan entitlements; Vercel bills Pro usage through included credit and on-demand rates. We will notify you if your usage is an outlier. Vercel aims to be as permissive as possible without allowing an unreasonable burden on our infrastructure. Where possible, we'll reach out before taking action to address unreasonable usage and work with you to correct it.

### Typical monthly usage guidelines

| Resource | Included (Pro) | Included (Hobby) |
| --- | --- | --- |
| [Fast Data Transfer](/docs/pricing/regional-pricing) | Flat Rate CDN | First 100 GB |
| [Function Invocations](/docs/functions/usage-and-pricing#invocations) | Usage-based | First 1,000,000 |
| [Fast Origin Transfer](/docs/pricing/regional-pricing) | Usage-based | First 10 GB |
| [Active CPU](/docs/functions/usage-and-pricing#active-cpu) | Usage-based | 4 hours |
| [Provisioned Memory](/docs/functions/usage-and-pricing#provisioned-memory) | Usage-based | 360 GB-hrs |
| [Image Optimization Transformations](/docs/image-optimization/limits-and-pricing#image-transformations) | Usage-based | 5K/month |
| [Image Optimization Cache Reads](/docs/image-optimization/limits-and-pricing#image-cache-reads) | Usage-based | 300K/month |
| [Image Optimization Cache Writes](/docs/image-optimization/limits-and-pricing#image-cache-writes) | Usage-based | 100K/month |

For storage limits, see [Global Config limits](/docs/global-config/global-config-limits).

For Teams on the Pro plan, you can pay for [additional usage](/docs/limits/fair-use-guidelines#additional-resources) as you go.

Vercel can pause a Hobby team that exceeds its included usage limits. In most cases, a Hobby team must wait until 30 days have passed before it can use the feature whose limit it exceeded, as described in [Hobby billing cycle](/docs/plans/hobby#hobby-billing-cycle), and a paused Hobby team doesn't resume on its own when that period ends. To learn how to restore access, see the [guide to paused accounts and deployments](/docs/errors/deployment_paused). For the fluid compute allowances, see [What happens when a Hobby team exceeds its fluid compute allowance](/docs/functions/usage-and-pricing#what-happens-when-a-hobby-team-exceeds-its-fluid-compute-allowance).

### Other guidelines

**Middleware with the `edge` runtime configured CPU Limits** - Middleware with the `edge` runtime configured can use no more than **50ms of CPU time on average**. This limitation refers to the actual net CPU time, not the execution time. For example, when you are blocked from talking to the network, the time spent waiting for a response does not count toward CPU time limitations.

For [on-demand concurrent builds](/docs/builds/managing-builds#on-demand-concurrent-builds), there is a fair usage limit of 500 concurrent builds per team. If you exceed this limit, any new on-demand build request will be queued until your total concurrent builds goes below 500.

### Additional resources

On Pro, Vercel charges for additional usage once you use your included credit. The table shows starting rates for [Image Optimization](/docs/image-optimization/limits-and-pricing) because prices vary by region.

| Resource | Price |
| --- | --- |
| [Fast Data Transfer](/docs/pricing/regional-pricing) | Regional |
| [Function Invocations](/docs/functions/usage-and-pricing#invocations) | $0.60 per 1,000,000 Invocations |
| [Fast Origin Transfer](/docs/pricing/regional-pricing) | Regional |
| [Active CPU](/docs/functions/usage-and-pricing#active-cpu) | Starting at $0.128 per hour |
| [Provisioned Memory](/docs/functions/usage-and-pricing#provisioned-memory) | Starting at $0.0106 per GB-hr |
| [Image Optimization Transformations](/docs/image-optimization/limits-and-pricing#image-transformations) | $0.05 per 1K transformations |
| [Image Optimization Cache Reads](/docs/image-optimization/limits-and-pricing#image-cache-reads) | $0.40 per 1M reads |
| [Image Optimization Cache Writes](/docs/image-optimization/limits-and-pricing#image-cache-writes) | $4.00 per 1M writes |

### General Limits

[**Take a look at our Limits documentation**](/docs/limits#general-limits) for the limits we apply to all accounts.

### Learn More

Circumventing or otherwise misusing Vercel's limits or usage guidelines is a violation of our fair use guidelines.

For further information regarding these guidelines and acceptable use of our services, refer to our [Terms of Service](/legal/terms#fair-use) or your Enterprise Service Agreement.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions · 16:09:53</summary>

**url:** `https://vercel.com/docs/functions/runtimes/node-js/node-js-versions`

**prompt:**

```text
List the supported Node.js versions, which is default for new projects, and whether 24.x is supported. Quote the exact relevant lines verbatim with any dates shown (e.g., end-of-life dates). Include any last-updated date.
```

</details>

<details>
<summary>Output of tool call 2 · 16:09:54</summary>

````text
Fetched https://vercel.com/docs/functions/runtimes/node-js/node-js-versions (HTTP 200 OK, text/markdown, 3693 characters).
<fetched-web-content>
---
title: Supported Node.js Versions on Vercel
description: Check which Node.js versions Vercel supports for builds and Vercel Functions, how package.json overrides project settings, and how to verify the deployed version.
url: "https://vercel.com/docs/functions/runtimes/node-js/node-js-versions"
docs_index: /llms.txt
lastUpdated: 2026-10-29
navTitle: "Node.js Versions"
related:
  - /docs/functions/runtimes/node-js/advanced-node-configuration
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

New Vercel projects use the latest available Node.js LTS version (26.x) by default for builds and Vercel Functions. Set `engines.node` in `package.json` to override the version in your project settings.

## Default and available versions

Vercel supports these Node.js major versions:

- **26.x** (default)
- **24.x**
- **22.x**

Only major versions are available. Vercel automatically rolls out minor and patch updates when needed, such as to fix a security issue. These updates apply to builds and Vercel Functions. The exact minor version can differ between the build and the function runtime.

## Setting the Node.js version in project settings

To override the [default](#default-and-available-versions) version and set a different Node.js version for new deployments:

1. From your [dashboard](/dashboard), select your project.
2. Open **Settings** in the sidebar.
3. On the [**Build and Deployment**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fbuild-and-deployment\&title=Go+to+Build+Settings) page, navigate to the **Node.js Version** section.
4. Select the version you want to use from the dropdown. This Node.js version will be used for new deployments.

![Select your Node.js version in Project Settings.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/functions/node-version-light.png)

Select your Node.js version in Project Settings.

## Version overrides in `package.json`

You can define the major Node.js version in the `engines.node` field of `package.json` to override the one you have selected in the [Project Settings](#setting-the-node.js-version-in-project-settings):

```json title="package.json"
{
  "engines": {
    "node": "26.x"
  }
}
```

For instance, when you set the Node.js version to **24.x** in the **Project Settings** and you specify a valid [semver range](https://semver.org/) for **Node.js 26** (e.g. `26.x`) in `package.json`, Vercel deploys your project with the **latest 26.x** version of Node.js.

The following table lists some example version ranges and the available Node.js version they map to:

| Version in `package.json`     | Version deployed        |
| ----------------------------- | ----------------------- |
| `26.x`  `^26.0.0`  `>=22.0.0` | latest **26.x** version |
| `24.x`  `^24.0.0`             | latest **24.x** version |
| `22.x`  `^22.0.0`             | latest **22.x** version |

For Node.js 26 `fetch` behavior and the HTTP/1.1 opt-out, see [advanced Node.js configuration](/docs/functions/runtimes/node-js/advanced-node-configuration).

## Checking your deployment's Node.js version

To check the build's Node.js version, run `node -v` in the Build Command. To check a function's Node.js version, log `process.version` inside the function.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 3 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication · 16:09:54</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication`

**prompt:**

```text
Answer: Is Vercel Authentication (Standard Protection) enabled by default for new projects? Are production domains exempt from it? Quote the exact relevant sentences verbatim with any dates shown (last updated etc.).
```

</details>

<details>
<summary>Output of tool call 3 · 16:09:54</summary>

````text
Fetched https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication (HTTP 200 OK, text/markdown, 13628 characters).
<fetched-web-content>
---
title: Restrict access to deployments with Vercel Authentication
description: Vercel Authentication restricts access to your deployments so only authorized users can view and comment on your site.
url: "https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication"
docs_index: /llms.txt
lastUpdated: 2026-12-15
navTitle: "Restrict access to deployments with Vercel Authentication"
related:
  - /docs/plans
  - /docs/rbac/access-roles
  - /docs/deployment-protection
  - /docs/organizations
  - /docs/rbac/access-groups
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Vercel Authentication is available on [all plans](/docs/plans)
>
> Those with the [owner](/docs/rbac/access-roles#owner-role), [member](/docs/rbac/access-roles#member-role), and [admin](/docs/rbac/access-roles#admin-role) roles can manage Vercel Authentication

Vercel Authentication lets you restrict access to your public and non-public deployments. It is the **recommended** approach to protecting your deployments. When enabled, it allows only users with deployment access to view and comment on your site.

Users attempting to access the deployment will encounter a Vercel login redirect. If already logged into Vercel, Vercel will authenticate them automatically.

After login, Vercel redirects the user and sets a cookie in the browser if they have view access. If the user does not have access to view the deployment, Vercel redirects them to [request access](#access-requests).

New projects start with [Standard Protection](/docs/deployment-protection#standard-protection) and Vercel Authentication, unless your team or [organization](/docs/organizations#set-deployment-protection-defaults-for-new-projects) sets a different default.

## Who can access protected deployments?

- Logged in [team members](/docs/rbac/access-roles#team-level-roles) with at least a viewer role ([Viewer Pro](/docs/rbac/access-roles#pro-viewer-role) or [Viewer Enterprise](/docs/rbac/access-roles#enterprise-viewer-role))
- Logged in [project members](/docs/rbac/access-roles#project-level-roles) with at least the [project Viewer](/docs/rbac/access-roles#project-viewer) role
- Logged in members of an [access group](/docs/rbac/access-groups) that has access to the project the deployment belongs to
- Logged in Vercel users who have been [granted access](#access-requests)
- Anyone who has been given a [Shareable Link](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links) to the deployment
- Tools using the [protection bypass for automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) header

## Access requests

> Access requests are available on [all plans](/docs/plans)
>
> Those with the [owner](/docs/rbac/access-roles#owner-role), [member](/docs/rbac/access-roles#member-role), [admin](/docs/rbac/access-roles#admin-role), and [developer](/docs/rbac/access-roles#developer-role) roles can accept or reject access requests

When a Vercel user visits your protected deployment, but they do not have permission to access it, they have the option to request access for their Vercel account.
This request triggers an email and Vercel notification to the branch authors.

![External users can request access to protected deployments.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/request-access.png)

External users can request access to protected deployments.

The access request can be approved or declined. Additionally, granted access can be revoked for a user at any time.

Users granted access can view the latest deployment from a specific branch when logged in with their Vercel account.
They can also leave preview [Comments](/docs/comments) if these are enabled on your team.

Those on the Hobby plan can only have one external user per account. If you need more, you can upgrade to a [Pro plan](/docs/plans/pro-plan/trials).

You can manage access requests in the following way.

1. From your [dashboard](/dashboard), go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar
2. Choose the **Requests** section in the sidebar to see pending requests
3. Choose **Access** to manage existing access

![Access requests can be approved and declined on the Dashboard > Settings > Deployment Protection > Requests section.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/manage-requests.png)

Access requests can be approved and declined on the Dashboard > Settings > Deployment Protection > Requests section.

![Granted access requests can be managed on the Dashboard > Settings > Deployment Protection > Access section.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/granted-access-list.png)

Granted access requests can be managed on the Dashboard > Settings > Deployment Protection > Access section.

You can also manage access requests using the share modal on the deployment page.

![Access requests can be approved, declined and revoked in the deployment share modal.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/manage-access-v2-light.png)

Access requests can be approved, declined and revoked in the deployment share modal.

## Vercel Authentication security considerations

Disabling Vercel Authentication renders all existing deployments unprotected. When you re-enable it, previously authenticated users can maintain access without a new login, provided they already authenticated to the specific deployment and have a cookie set in their browser. The authentication token sent as a cookie is restricted to one URL and isn't transferable, even between URLs pointing to the same deployment.

| Consideration                 | Description                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Environment configuration** | Can be enabled for different environments. See [Choose which URLs to protect](/docs/deployment-protection#choose-which-urls-to-protect)                                                                                                                                                                                                                                                              |
| **Compatibility**             | Works alongside [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection) and [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)                                                                                                                                                                                      |
| **Bypass methods**            | Can be bypassed using [Shareable Links](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links) and [Protection bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation), or by callers listed in [Trusted Sources](/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources) |
| **Disabling**                 | All existing deployments become unprotected when Vercel Authentication is disabled                                                                                                                                                                                                                                                                                                                   |
| **Re-enabling**               | Users who have logged in previously will still have access without re-authenticating                                                                                                                                                                                                                                                                                                                 |
| **Token scope**               | Tokens are valid for a single URL and are not reusable across different URLs                                                                                                                                                                                                                                                                                                                         |

## Managing Vercel Authentication

Admins and members can enable or disable Vercel Authentication for their team. Hobby teams can also enable or disable for their own projects. Vercel Authentication is managed on a **per-project** basis.

You can manage Vercel Authentication through the dashboard, API, or Terraform:

### How to manage Vercel Authentication from the dashboard

### 1. Go to project deployment protection settings

From your Vercel [dashboard](/dashboard):

1. **Select the project** that you wish to enable Vercel Authentication for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Enable and configure Vercel Authentication

From the **Vercel Authentication** section:

1. Use the toggle to enable the feature
2. Select the [deployment environment](/docs/deployments/environments) you want to protect
3. Select **Save**

Vercel Authentication now protects all your existing and future deployments in the environments you selected. Next time when you access a deployment, you will be asked to log in with Vercel if you aren't already logged in, you will be redirected to the deployment URL and a cookie will be set in your browser for that deployment URL.

![Enabling Vercel Authentication.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/projects/sso-protection-light.png)

Enabling Vercel Authentication.

### How to manage Vercel Authentication with the API

You can manage Vercel Authentication using the Vercel API endpoint to [update an existing project](/docs/rest-api/projects/update-an-existing-project) with the following body. Set `deploymentType` to one of these values:

- `all_except_custom_domains`: Standard Protection
- `prod_deployment_urls_and_all_previews`: (Legacy) Standard Protection
- `all`: All Deployments
- `preview`: (Legacy) Pre-Production Deployments

To enable or update Vercel Authentication, send the `ssoProtection` object:

```json
{
  "ssoProtection": {
    "deploymentType": "all_except_custom_domains"
  }
}
```

To disable Vercel Authentication, set `ssoProtection` to `null`:

```json
{
  "ssoProtection": null
}
```

### How to manage Vercel Authentication with Terraform

You can configure Vercel Authentication using `vercel_authentication` in the `vercel_project` data source in the [Vercel Terraform Provider](https://registry.terraform.io/providers/vercel/vercel/latest/docs/data-sources/project).

## Troubleshoot cross-origin static asset errors

Use relative paths such as `/styles.css` for static assets on protected deployments. In your browser's **Network** panel, compare the URL of a failing CSS or JavaScript request with the URL in the address bar.

If you visit a branch alias or custom domain, URLs built from [`VERCEL_URL`](/docs/environment-variables/system-environment-variables) can point to a different hostname for the same deployment. The browser doesn't send the alias's Vercel Authentication cookie to that hostname. The asset request can return `401 Unauthorized`, and the browser may report `net::ERR_BLOCKED_BY_ORB`.

For Sitecore JSS with Next.js, open [**Environment Variables**](/docs/environment-variables/managing-environment-variables) in your project. In non-editing environments, set `PUBLIC_URL` to an empty string to generate relative paths. Deleting the variable can make Sitecore JSS fall back to `VERCEL_URL`. If you need absolute URLs, set `PUBLIC_URL` to the stable origin visitors use, such as `https://www.example.com`.

Redeploy and reload the alias. Confirm that the browser requests assets from the same hostname as the page and loads them with Vercel Authentication still on.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 4 · WebFetch: https://vercel.com/docs/project-configuration/vercel-json · 16:09:55</summary>

**url:** `https://vercel.com/docs/project-configuration/vercel-json`

**prompt:**

```text
Quote verbatim the descriptions of the "regions", "functions" (specifically maxDuration), and "outputDirectory" properties. State any Hobby plan restriction on regions, quoting exact text. Include any last-updated date.
```

</details>

<details>
<summary>Output of tool call 4 · 16:09:59</summary>

````text
Fetched https://vercel.com/docs/project-configuration/vercel-json (HTTP 200 OK, text/markdown, 100623 characters, truncated to the first 39930, then a model-extracted summary of the rest).
<fetched-web-content>
---
title: Static Configuration with vercel.json
description: "Learn how to use vercel.json to configure and override the default behavior of Vercel from within your project. "
url: "https://vercel.com/docs/project-configuration/vercel-json"
docs_index: /llms.txt
lastUpdated: 2026-10-06
navTitle: "vercel.json"
related:
  - /docs/builds/configure-a-build
  - /docs/release-phases
  - /docs/plans
  - /docs/functions
  - /docs/routing-middleware
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The `vercel.json` file lets you configure, and override the default behavior of Vercel from within your project.

This file should be created in your project's root directory and allows you to set:

- [schema autocomplete](#schema-autocomplete)
- [buildCommand](#buildcommand)
- [bunVersion](#bunversion)
- [cleanUrls](#cleanurls)
- [crons](#crons)
- [devCommand](#devcommand)
- [fluid](#fluid)
- [framework](#framework)
- [functions](#functions)
- [headers](#headers)
- [ignoreCommand](#ignorecommand)
- [images](#images)
- [installCommand](#installcommand)
- [outputDirectory](#outputdirectory)
- [proxy](#proxy)
- [publishContainerImages](#publishcontainerimages)
- [redirects](#redirects)
- [bulkRedirectsPath](#bulkredirectspath)
- [regions](#regions)
- [functionFailoverRegions](#functionfailoverregions)
- [rewrites](#rewrites)
- [routes](#routes)
- [skipMiddlewareRequestBody](#skipmiddlewarerequestbody)
- [trailingSlash](#trailingslash)

## schema autocomplete

To add autocompletion, type checking, and schema validation to your `vercel.json` file, add the following to the top of your file:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json"
}
```

## buildCommand

**Type:** `string | null`

The `buildCommand` property can be used to override the Build Command in the Project Settings dashboard, and the `build` script from the `package.json` file for a given deployment. For more information on the default behavior of the Build Command, visit the [Configure a Build - Build Command](/docs/builds/configure-a-build#build-command) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "next build"
}
```

This value overrides the [Build Command](/docs/builds/configure-a-build#build-command) in Project Settings.

## bunVersion

> The Bun runtime is available in [Beta](/docs/release-phases#beta) on [all plans](/docs/plans)

**Type:** `string`

**Value:** `"1.4.x" | "1.x"`

The `bunVersion` property configures your project to use the Bun runtime instead of Node.js. When set, all [Vercel Functions](/docs/functions) and [Routing Middleware](/docs/routing-middleware) not using the [Edge runtime](/docs/functions/runtimes/edge) will run using the specified Bun version.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "bunVersion": "1.4.x"
}
```

> **Note:**
>
> Vercel manages the Bun minor versions automatically. `1.4.x` and `1.x` are the
> only valid values currently.

If the `engines` field of your `package.json` sets a Node.js version and no Bun version, `package.json` takes precedence over `bunVersion`. The build logs a warning, and your functions run on Node.js. To run on Bun, remove [`engines.node`](/docs/functions/runtimes/node-js/node-js-versions#version-overrides-in-package.json) from `package.json`.

When using Next.js with [ISR](/docs/incremental-static-regeneration) (Incremental Static Regeneration), you must also update your `build` and `dev` commands in `package.json`:

```json title="package.json"
{
  "scripts": {
    "dev": "bun run --bun next dev",
    "build": "bun run --bun next build"
  }
}
```

To learn more about using Bun with Vercel Functions, see the [Bun runtime documentation](/docs/functions/runtimes/bun).

## cleanUrls

**Type**: `Boolean`.

**Default Value**: `false`.

When set to `true`, all HTML files and Vercel functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.

For example, a static file named `about.html` will be served when visiting the `/about` path. Visiting `/about.html` will redirect to `/about`.

Similarly, a Vercel Function named `api/user.go` will be served when visiting `/api/user`. Visiting `/api/user.go` will redirect to `/api/user`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "cleanUrls": true
}
```

If you are using Next.js and running `vercel dev`, you will get a 404 error when visiting a route configured with `cleanUrls` locally. It does however work fine when deployed to Vercel. In the example above, visiting `/about` locally will give you a 404 with `vercel dev` but `/about` will render correctly on Vercel.

## crons

Used to configure [cron jobs](/docs/cron-jobs) for the production deployment of a project.

> **Warning:**
>
> Cron Jobs are a legacy feature and will be migrated to [Schedules](/docs/schedules) in the future. Schedules include timezones, private function and queue targets. You can also create schedules at runtime. [Migrate your Cron Jobs to Schedules](/docs/schedules/migrate-from-cron-jobs).

**Type**: `Array` of cron `Object`.

**Limits**:

- A maximum of string length of 512 for the `path` value.
- A maximum of string length of 256 for the `schedule` value.

### Cron object definition

- `path` - **Required** - The path to invoke when the cron job is triggered. Must start with `/`.
- `schedule` - **Required** - The [cron schedule expression](/docs/cron-jobs#cron-expressions) to use for the cron job.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "crons": [
    {
      "path": "/api/every-minute",
      "schedule": "* * * * *"
    },
    {
      "path": "/api/every-hour",
      "schedule": "0 * * * *"
    },
    {
      "path": "/api/every-day",
      "schedule": "0 0 * * *"
    }
  ]
}
```

## devCommand

This value overrides the [Development Command](/docs/builds/configure-a-build#development-command) in Project Settings.

**Type:** `string | null`

The `devCommand` property can be used to override the Development Command in the Project Settings dashboard. For more information on the default behavior of the Development Command, visit the [Configure a Build - Development Command](/docs/builds/configure-a-build#development-command) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "devCommand": "next dev"
}
```

## fluid

This value allows you to enable [Fluid compute](/docs/fluid-compute) programmatically.

**Type:** `boolean`

The `fluid` property allows you to test Fluid compute on a per-deployment or per [custom environment](/docs/deployments/environments#custom-environments) basis when using branch tracking, without needing to enable Fluid in production.

> **Note:**
>
> As of April 23, 2025, Fluid compute is enabled by default for new projects.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "fluid": true
}
```

## framework

This value overrides the [Framework](/docs/builds/configure-a-build#framework-preset) in Project Settings.

**Type:** `string | null`

Available framework slugs:

- [`nextjs`](https://nextjs.org)
- [`nuxtjs`](https://nuxt.com)
- [`svelte`](https://svelte.dev)
- [`create-react-app`](https://create-react-app.dev)
- [`gatsby`](https://gatsbyjs.org)
- [`remix`](https://remix.run)
- [`react-router`](https://reactrouter.com)
- [`solidstart`](https://solidjs.com)
- [`sveltekit`](https://kit.svelte.dev)
- [`container`](https://docs.docker.com/reference/dockerfile/)
- [`blitzjs`](https://blitzjs.com)
- [`astro`](https://astro.build)
- [`hexo`](https://hexo.io)
- [`eleventy`](https://www.11ty.dev)
- [`docusaurus-2`](https://v2.docusaurus.io)
- [`docusaurus`](https://docusaurus.io/)
- [`preact`](https://preactjs.com)
- [`solidstart-1`](https://start.solidjs.com)
- [`dojo`](https://dojo.io)
- [`ember`](https://emberjs.com/)
- [`vue`](https://vuejs.org)
- [`scully`](https://github.com/scullyio/scully)
- [`ionic-angular`](https://ionicframework.com)
- [`angular`](https://angular.io)
- [`polymer`](https://www.polymer-project.org/)
- [`sveltekit-1`](https://kit.svelte.dev)
- [`ionic-react`](https://ionicframework.com)
- [`gridsome`](https://gridsome.org/)
- [`umijs`](https://umijs.org)
- [`sapper`](https://sapper.svelte.dev)
- [`saber`](https://saber.egoist.dev)
- [`stencil`](https://stenciljs.com/)
- [`redwoodjs`](https://redwoodjs.com)
- [`hugo`](https://gohugo.io)
- [`jekyll`](https://jekyllrb.com/)
- [`brunch`](https://brunch.io/)
- [`middleman`](https://middlemanapp.com/)
- [`zola`](https://www.getzola.org)
- [`hydrogen`](https://hydrogen.shopify.dev)
- [`vite`](https://vitejs.dev)
- [`tanstack-start`](https://tanstack.com/start)
- [`tanstack-start-lovable`](https://lovable.dev/)
- [`vitepress`](https://vitepress.vuejs.org/)
- [`vuepress`](https://vuepress.vuejs.org/)
- [`parcel`](https://parceljs.org)
- [`fastapi`](https://fastapi.tiangolo.com)
- [`flask`](https://flask.palletsprojects.com)
- [`fasthtml`](https://fastht.ml)
- [`django`](https://www.djangoproject.com)
- `factory-eve`
- `eve`
- [`sanity`](https://www.sanity.io)
- [`sanity-v2`](https://www.sanity.io)
- [`storybook`](https://storybook.js.org)
- [`nitro`](https://nitro.build/)
- [`hono`](https://hono.dev)
- [`express`](https://expressjs.com)
- [`h3`](https://h3.dev/)
- [`koa`](https://koajs.com)
- [`nestjs`](https://nestjs.com/)
- [`elysia`](https://elysiajs.com/)
- [`fastify`](https://fastify.dev/)
- [`xmcp`](https://xmcp.dev)
- [`python`](https://python.org)
- [`node`](https://nodejs.org)
- [`go`](https://go.dev)
- [`services`](https://vercel.com)
- [`mastra`](https://mastra.ai)

The `framework` property can be used to override the Framework Preset in the Project Settings dashboard. The value must be a valid framework slug. For more information on the default behavior of the Framework Preset, visit the [Configure a Build - Framework Preset](/docs/builds/configure-a-build#framework-preset) section.

> **Note:**
>
> To select "Other" as the Framework Preset, use `null`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs"
}
```

## functions

**Type:** `Object` of key `String` and value `Object`.

### Key definition

A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern that matches the paths of the Vercel functions you would like to customize:

- `api/*.js` (matches one level e.g. `api/hello.js` but not `api/hello/world.js`)
- `api/**/*.ts` (matches all levels `api/hello.ts` and `api/hello/world.ts`)
- `src/pages/**/*` (matches all functions from `src/pages`)
- `api/test.js`

### Value definition

- `runtime` (optional): The npm package name of a [Runtime](/docs/functions/runtimes), including its version.
- `memory`: Memory cannot be set in `vercel.json` with [Fluid compute](/docs/fluid-compute) enabled. Instead set it in the **Functions** section in your project dashboard sidebar. See [setting default function memory](/docs/functions/configuring-functions/memory#setting-your-default-function-memory-/-cpu-size) for more information.
- `maxDuration` (optional): How long your Vercel Function can run on each request. Set an integer number of seconds between `1` and your plan's maximum limit. See [max duration](/docs/functions/limitations#max-duration). `"max"` is also accepted and resolves to your plan's maximum at deploy time, but not to the [extended max duration](/docs/functions/configuring-functions/duration#extended-max-duration-beta) beta.
- `supportsCancellation` (optional): A boolean defining whether your Vercel Function should [support request cancellation](/docs/functions/functions-api-reference#cancel-requests). This is only available when you're using the Node.js runtime.
- `includeFiles` (optional): A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern to match files that should be included in your Vercel Function. If you’re using a Community Runtime, the behavior might vary. Please consult its documentation for more details. (Not supported in Next.js, instead use [`outputFileTracingIncludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats) in `next.config.js` )
- `excludeFiles` (optional): A [glob](https://github.com/isaacs/node-glob#glob-primer) pattern to match files that should be excluded from your Vercel Function. If you’re using a Community Runtime, the behavior might vary. Please consult its documentation for more details. (Not supported in Next.js, instead use [`outputFileTracingExcludes`](https://nextjs.org/docs/app/api-reference/config/next-config-js/output#caveats) in `next.config.js` )
- `regions` (optional): An array of [region](/docs/regions) identifiers specifying where this specific function should be deployed. This overrides the project-level [`regions`](/docs/project-configuration/vercel-json#regions) setting for the matched functions. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.
- `functionFailoverRegions` (optional): An array of [region](/docs/regions) identifiers specifying passive regions this specific function can fail over to during an outage. This overrides the project-level [`functionFailoverRegions`](/docs/project-configuration/vercel-json#functionfailoverregions) setting for the matched functions. Enterprise only. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.

### Description

By default, no configuration is needed to deploy Vercel functions to Vercel.

For all [officially supported runtimes](/docs/functions/runtimes), the only requirement is to create an `api` directory at the root of your project directory, placing your Vercel functions inside.

The `functions` property cannot be used in combination with `builds`. Since the latter is a legacy configuration property, we recommend dropping it in favor of the new one.

Because [Incremental Static Regeneration (ISR)](/docs/incremental-static-regeneration) uses Vercel functions, the same configurations apply. The ISR route can be defined using a glob pattern, and accepts the same properties as when using Vercel functions.

When deployed, each Vercel Function uses your project's default memory and maximum duration. See [Vercel Functions limits](/docs/functions/limitations) for plan limits and defaults.

With Fluid compute enabled, set memory in the **Functions** section of your project dashboard, not in `vercel.json`. To override the maximum duration for matched functions, add the `functions` property.

#### `functions` property with Vercel functions

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/test.js": {
      "maxDuration": 30
    },
    "api/*.js": {
      "maxDuration": 30
    }
  }
}
```

#### `functions` property with ISR

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "pages/blog/[hello].tsx": {
      "maxDuration": 5
    },
    "src/pages/isr/**/*": {
      "maxDuration": 10
    }
  }
}
```

#### Per-function `regions` and `functionFailoverRegions`

You can set `regions` and `functionFailoverRegions` on individual functions to override the project-level defaults. This is useful when different functions need to run in different regions, for example when they access different data sources.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["iad1"],
  "functions": {
    "api/eu-data.js": {
      "regions": ["cdg1"],
      "functionFailoverRegions": ["lhr1"]
    },
    "api/us-data.js": {
      "regions": ["sfo1", "iad1"],
      "functionFailoverRegions": ["pdx1"]
    }
  }
}
```

In the example above, `api/eu-data.js` runs in Paris (`cdg1`) with London (`lhr1`) as a failover, while `api/us-data.js` runs in San Francisco (`sfo1`) and Washington, D.C. (`iad1`) with Portland (`pdx1`) as a failover. All other functions use the project-level default of `iad1`.

### Using unsupported runtimes

To use a runtime that is not [officially supported](/docs/functions/runtimes), you can add a `runtime` property to the definition:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functions": {
    "api/test.php": {
      "runtime": "vercel-php@0.5.2"
    }
  }
}
```

In the example above, the `api/test.php` Vercel Function does not use one of the [officially supported runtimes](/docs/functions/runtimes). In turn, a `runtime` property was added to invoke the [vercel-php](https://www.npmjs.com/package/vercel-php) community runtime.

For more information on Runtimes, see the [Runtimes documentation](/docs/functions/runtimes):

## headers

**Type:** `Array` of header `Object`.

**Valid values:** a list of header definitions.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    {
      "source": "/service-worker.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    },
    {
      "source": "/:path*",
      "has": [
        {
          "type": "query",
          "key": "authorized"
        }
      ],
      "headers": [
        {
          "key": "x-authorized",
          "value": "true"
        }
      ]
    }
  ]
}
```

This example configures custom response headers for static files, [Vercel functions](/docs/functions), and a wildcard that matches all routes.

### Header object definition

| Property  | Description                                                                                                                                                                |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`  | A pattern that matches each incoming pathname (excluding querystring).                                                                                                     |
| `headers` | A non-empty array of key/value pairs representing each response header.                                                                                                    |
| `has`     | An optional array of `has` objects with the `type`, `key` and `value` properties. Used for conditional path matching based on the **presence** of specified properties.    |
| `missing` | An optional array of `missing` objects with the `type`, `key` and `value` properties. Used for conditional path matching based on the **absence** of specified properties. |

### Header `has` or `missing` object definition

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.                                                                                                                                                                                         |
| `key`    | `String`                            | The key from the selected type to match against. For example, if the `type` is `header` and the `key` is `X-Custom-Header`, we will match against the `X-Custom-Header` header key.                                                                                                                                                                                              |
| `value`  | `String` or `Object` or `undefined` | The value to check for, if `undefined` any value will match. A regex like string can be used to capture a specific part of the value. For example, if the value `first-(?<paramName>.*)` is used for `first-second` then `second` will be usable in the destination with `:paramName`. If an object is provided, it will match when all conditions are met for its fields below. |

If `value` is an object, it has one or more of the following fields:

| Condition | Type                       | Description                          |
| --------- | -------------------------- | ------------------------------------ |
| `eq`      | `String` (optional)        | Check for equality                   |
| `neq`     | `String` (optional)        | Check for inequality                 |
| `inc`     | `Array<String>` (optional) | Check for inclusion in the array     |
| `ninc`    | `Array<String>` (optional) | Check for non-inclusion in the array |
| `pre`     | `String` (optional)        | Check for prefix                     |
| `suf`     | `String` (optional)        | Check for suffix                     |
| `re`      | `String` (optional)        | Check for a regex match              |
| `gt`      | `Number` (optional)        | Check for greater than               |
| `gte`     | `Number` (optional)        | Check for greater than or equal to   |
| `lt`      | `Number` (optional)        | Check for less than                  |
| `lte`     | `Number` (optional)        | Check for less than or equal to      |

This example demonstrates using the expressive `value` object to append the header `x-authorized: true` if the `X-Custom-Header` request header's value is prefixed by `valid` and ends with `value`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    {
      "source": "/:path*",
      "has": [
        {
          "type": "header",
          "key": "X-Custom-Header",
          "value": {
            "pre": "valid",
            "suf": "value"
          }
        }
      ],
      "headers": [
        {
          "key": "x-authorized",
          "value": "true"
        }
      ]
    }
  ]
}
```

Learn more about [headers](/docs/headers) on Vercel and see [limitations](/docs/caching/cdn-cache#limits).

## ignoreCommand

This value overrides the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) in Project Settings.

**Type:** `string | null`

This `ignoreCommand` property will override the Command for Ignoring the Build Step for a given deployment. When the command exits with code 1, the build will continue. When the command exits with 0, the build is ignored. For more information on the default behavior of the Ignore Command, visit the [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "ignoreCommand": "git diff --quiet HEAD^ HEAD ./"
}
```

## installCommand

This value overrides the [Install Command](/docs/builds/configure-a-build#install-command) in Project Settings.

**Type:** `string | null`

The `installCommand` property can be used to override the Install Command in the Project Settings dashboard for a given deployment. This setting is useful for trying out a new package manager for the project. An empty string value will cause the Install Command to be skipped. For more information on the default behavior of the install command visit the [Configure a Build - Install Command](/docs/builds/configure-a-build#install-command)
section.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "installCommand": "npm install"
}
```

## images

The `images` property defines the behavior of [Vercel's native Image Optimization API](/docs/image-optimization), which allows on-demand optimization of images at runtime.

**Type**: `Object`

### Value definition

- `sizes` - **Required** - Array of allowed image widths. The Image Optimization API will return an error if the `w` parameter is not defined in this list.
- `localPatterns` - Allow-list of local image paths which can be used with the Image Optimization API.
- `remotePatterns` - Allow-list of external domains which can be used with the Image Optimization API.
- `minimumCacheTTL` - Cache duration (in seconds) for the optimized images.
- `qualities` - Array of allowed image qualities. The Image Optimization API will return an error if the `q` parameter is not defined in this list.
- `formats` - Supported output image formats. Allowed values are either `"image/avif"` and/or `"image/webp"`.
- `dangerouslyAllowSVG` - Allow SVG input image URLs. This is disabled by default for security purposes.
- `contentSecurityPolicy` - Specifies the [Content Security Policy](https://developer.mozilla.org/docs/Web/HTTP/CSP) of the optimized images.
- `contentDispositionType` - Specifies the value of the `"Content-Disposition"` response header. Allowed values are `"inline"` or `"attachment"`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "images": {
    "sizes": [256, 640, 1080, 2048, 3840],
    "localPatterns": [{
      "pathname": "^/assets/.*$",
      "search": ""
    }],
    "remotePatterns": [
      {
        "protocol": "https",
        "hostname": "example.com",
        "port": "",
        "pathname": "^/account123/.*$",
        "search": "?v=1"
      }
    ],
    "minimumCacheTTL": 60,
    "qualities": [25, 50, 75],
    "formats": ["image/webp"],
    "dangerouslyAllowSVG": false,
    "contentSecurityPolicy": "script-src 'none'; frame-src 'none'; sandbox;",
    "contentDispositionType": "inline"
  }
}
```

## outputDirectory

This value overrides the [Output Directory](/docs/builds/configure-a-build#output-directory) in Project Settings.

**Type:** `string | null`

The `outputDirectory` property can be used to override the Output Directory in the Project Settings dashboard for a given deployment.

In the following example, the deployment will look for the `build` directory rather than the default `public` or `.` root directory. For more information on the default behavior of the Output Directory see the [Configure a Build - Output Directory](/docs/builds/configure-a-build#output-directory) section. The following example is a `vercel.json` file that overrides the `outputDirectory` to `build`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "outputDirectory": "build"
}
```

## proxy

**Type:** `Object`

The `proxy` property can be used to explicitly configure the file Vercel builds as [Routing Middleware](/docs/routing-middleware). Without it, Vercel looks for a `middleware.ts` or `middleware.js` file at your project root.

### Value definition

- `entrypoint` (required): Your Routing Middleware entrypoint, relative to your project root. It must reference an existing file and can live in a subdirectory. Use one of these forms:
  - TypeScript or JavaScript: a file path ending in `.ts` or `.js`, such as `src/proxy.ts`. See the [JS reference](/docs/routing-middleware/js-reference).
  - Python: a `module:attribute` value that names an ASGI or WSGI app, such as `proxy:proxy`. See the [Python reference](/docs/routing-middleware/python-reference).
- `matcher` (optional): A path matcher starting with `/`, or an array of path matchers starting with `/`, that defines which requests run your Routing Middleware. See [path matching](/docs/routing-middleware#path-matching) for the supported syntax.

### Description

The following configuration builds your entrypoint as Routing Middleware and runs it on requests under `/api`:

#### TypeScript

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy.ts",
    "matcher": "/api/:func*"
  }
}
```

```ts title="proxy.ts"
export default function proxy(request: Request) {
  return new Response('Hello from your Routing Middleware!');
}
```

#### Python

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy:proxy",
    "matcher": "/api/:func*"
  }
}
```

```python title="proxy.py"
from vercel.proxy import PlainTextResponse, Proxy, Request, Response

proxy = Proxy()


@proxy.route("/api/{path:path}")
def hello(request: Request) -> Response:
    return PlainTextResponse("Hello from your Routing Middleware!")
```

### Runtime

TypeScript and JavaScript entrypoints run on the [Node.js runtime](/docs/functions/runtimes/node-js), or on the [Bun runtime](/docs/functions/runtimes/bun) if you set [`bunVersion`](#bunversion). Python entrypoints run on the [Python runtime](/docs/functions/runtimes/python). Your Routing Middleware must use the same runtime as your app.

### Setting the matcher

You can set `proxy.matcher` in `vercel.json`. In TypeScript and JavaScript, you can instead export a `config` object with a `matcher` property from your entrypoint.

The matcher accepts a single path or an array of paths:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "src/proxy.ts",
    "matcher": ["/about/:path*", "/dashboard/:path*"]
  }
}
```

Without a matcher, your Routing Middleware runs on every request.

### Setting function options

Set duration, memory, and other per-function options with the [`functions`](#functions) property:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "proxy": {
    "entrypoint": "proxy.ts"
  },
  "functions": {
    "proxy.ts": {
      "maxDuration": 10
    }
  }
}
```

Use your entrypoint's file path as the key in `functions`, such as `proxy.ts` or `proxy.py`.

## publishContainerImages

**Type:** `boolean`

**Default:** `false`

Set `publishContainerImages` to `true` to push images built from a `Dockerfile` or `Containerfile` to [Vercel Container Registry (VCR)](/docs/container-registry) during the build.

When omitted or `false`, Vercel builds container images for your functions and command schedules without creating a VCR repository or pushing to VCR. In projects with [Services](/docs/services) or `Dockerfile`-backed [command schedules](/docs/schedules/configuration#command-schedules), the top-level setting applies as the default unless an individual service or schedule overrides it with its own `publishContainerImages` property.

Enable VCR publishing in `vercel.json`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "publishContainerImages": true
}
```

Override the top-level setting on an individual service in `vercel.json`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "publishContainerImages": true,
  "services": {
    "frontend": {
      "root": "frontend/",
      "entrypoint": "Dockerfile",
      "publishContainerImages": false
    },
    "backend": {
      "root": "backend/",
      "entrypoint": "Dockerfile"
    }
  }
}
```

`publishContainerImages` applies only to builds from a `Dockerfile` or `Containerfile`. Services using other runtimes ignore it, and setting it on a service that uses a prebuilt `image` fails the deployment's configuration validation. See [Publishing images to Vercel Container Registry](/docs/functions/runtimes/container#publishing-images-to-vercel-container-registry) for repository names and tags.

## redirects

**Type:** `Array` of redirect `Object`.

**Valid values:** a list of redirect definitions.

### Redirects examples

This example redirects requests to the path `/me` from your site's root to the `profile.html` file relative to your site's root with a [307 Temporary Redirect](https://developer.mozilla.org/docs/Web/HTTP/Status/307):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/me", "destination": "/profile.html", "permanent": false }
  ]
}
```

This example redirects requests to the path `/me` from your site's root to the `profile.html` file relative to your site's root with a [308 Permanent Redirect](https://developer.mozilla.org/docs/Web/HTTP/Status/308):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/me", "destination": "/profile.html", "permanent": true }
  ]
}
```

This example redirects requests to the path `/user` from your site's root to the api route `/api/user` relative to your site's root with a [301 Moved Permanently](https://developer.mozilla.org/docs/Web/HTTP/Status/301):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    { "source": "/user", "destination": "/api/user", "statusCode": 301 }
  ]
}
```

This example redirects requests to the path `/view-source` from your site's root to the absolute path `https://github.com/vercel/vercel` of an external site with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/view-source",
      "destination": "https://github.com/vercel/vercel"
    }
  ]
}
```

This example redirects requests to all the paths (including all sub-directories and pages) from your site's root to the absolute path `https://vercel.com/docs` of an external site with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/(.*)",
      "destination": "https://vercel.com/docs"
    }
  ]
}
```

This example uses wildcard path matching to redirect requests to any path (including subdirectories) under `/blog/` from your site's root to a corresponding path under `/news/` relative to your site's root with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/blog/:path*",
      "destination": "/news/:path*"
    }
  ]
}
```

This example uses regex path matching to redirect requests to any path under `/posts/` that only contain numerical digits from your site's root to a corresponding path under `/news/` relative to your site's root with a redirect status of 308:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/posts/:path(\\d{1,})",
      "destination": "/news/:path*"
    }
  ]
}
```

This example redirects requests to any path from your site's root that does not start with `/uk/` and has `x-vercel-ip-country` header value of `GB` to a corresponding path under `/uk/` relative to your site's root with a redirect status of 307:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/:path((?!uk/).*)",
      "has": [
        {
          "type": "header",
          "key": "x-vercel-ip-country",
          "value": "GB"
        }
      ],
      "destination": "/uk/:path*",
      "permanent": false
    }
  ]
}
```

> **Note:**
>
> Using `has` does not yet work locally while using
> `vercel dev`, but does work when deployed.

### Redirect object definition

| Property      | Description                                                                                                                                                                                                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`      | A pattern that matches each incoming pathname (excluding querystring).                                                                                                                                                                                                                 |
| `destination` | A location destination defined as an absolute pathname or external URL.                                                                                                                                                                                                                |
| `permanent`   | An optional boolean to toggle between permanent and temporary redirect (default `true`). When `true`, the status code is [308](https://developer.mozilla.org/docs/Web/HTTP/Status/308). When `false` the status code is [307](https://developer.mozilla.org/docs/Web/HTTP/Status/307). |
| `statusCode`  | An optional integer to define the status code of the redirect. Used when you need a value other than 307/308 from `permanent`, and therefore cannot be used with `permanent` boolean.                                                                                                  |
| `has`         | An optional array of `has` objects with the `type`, `key` and `value` properties. Used for conditional redirects based on the **presence** of specified properties.                                                                                                                    |
| `missing`     | An optional array of `missing` objects with the `type`, `key` and `value` properties. Used for conditional redirects based on the **absence** of specified properties.                                                                                                                 |

### Redirect `has` or `missing` object definition

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.           

[The verbatim page text stops here, 39930 of 100623 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 60693 characters.]
The page you provided includes the **regions** section, but not the **functions** (`maxDuration`) or **outputDirectory** sections, so I can't quote those. It also has no last-updated date.

## regions

The section text, quoted verbatim:

> This value overrides the [Vercel Function Region](/docs/functions/configuring-functions/region) in Project Settings.
>
> **Type:** `Array` of region identifier `String`.
>
> **Valid values:** List of [regions](/docs/regions), defaults to `iad1`.
>
> You can define the **regions** where your [Vercel functions](/docs/functions) are executed. Users on Pro and Enterprise can deploy to multiple regions. Hobby plans can select any single region. To learn more, see [Configuring Regions](/docs/functions/configuring-functions/region#project-configuration).

**Hobby plan restriction (exact text):** "Hobby plans can select any single region."

Example from the page:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```

## functions (maxDuration) and outputDirectory

These sections are not in the provided content. The page only links to `functions` from other sections (for example, "[`functions`](/docs/project-configuration/vercel-json#functions)"), so I can't quote their descriptions. To get the exact wording, see the full page at `/docs/project-configuration/vercel-json` or the sitemap at `/sitemap.md`.
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vercel.com/docs/plans/hobby · 16:10:05</summary>

**url:** `https://vercel.com/docs/plans/hobby`

**prompt:**

```text
Quote verbatim any text stating that the Hobby plan is for personal, non-commercial use only, and any definition or description of commercial usage. Quote each passage under 125 characters. Include any lastUpdated date.
```

</details>

<details>
<summary>Output of tool call 5 · 16:10:06</summary>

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
<summary>Tool call 6 · WebFetch: https://vercel.com/docs/deployment-protection · 16:10:06</summary>

**url:** `https://vercel.com/docs/deployment-protection`

**prompt:**

```text
Quote verbatim the text describing Standard Protection: what it covers, whether production domains/production deployments are excluded or exempt, and what the default is for new projects. Quote each passage under 125 characters. Include any lastUpdated date.
```

</details>

<details>
<summary>Output of tool call 6 · 16:10:06</summary>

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
<summary>Tool call 7 · WebFetch: https://vercel.com/docs/project-configuration/vercel-json · 16:10:07</summary>

**url:** `https://vercel.com/docs/project-configuration/vercel-json`

**offset:** `39930`

**prompt:**

```text
Quote verbatim the full text of the "regions" section, including any Hobby plan restriction sentence, and the "functions" section's maxDuration description if present. Quote exactly as written.
```

</details>

<details>
<summary>Output of tool call 7 · 16:10:10</summary>

````text
Fetched https://vercel.com/docs/project-configuration/vercel-json (HTTP 200 OK, text/markdown, 100623 characters, truncated to the first 39930 from character 39930, then a model-extracted summary of the rest).
<fetched-web-content>
                                                                                                                                                                              |
| `key`    | `String`                            | The key from the selected type to match against. For example, if the `type` is `header` and the `key` is `X-Custom-Header`, we will match against the `X-Custom-Header` header key.                                                                                                                                                                                              |
| `value`  | `String` or `Object` or `undefined` | The value to check for, if `undefined` any value will match. A regex like string can be used to capture a specific part of the value. For example, if the value `first-(?<paramName>.*)` is used for `first-second` then `second` will be usable in the destination with `:paramName`. If an object is provided, it will match when all conditions are met for its fields below. |

If `value` is an object, it has one or more of the following fields:

| Condition | Type                       | Description                          |
| --------- | -------------------------- | ------------------------------------ |
| `eq`      | `String` (optional)        | Check for equality                   |
| `neq`     | `String` (optional)        | Check for inequality                 |
| `inc`     | `Array<String>` (optional) | Check for inclusion in the array     |
| `ninc`    | `Array<String>` (optional) | Check for non-inclusion in the array |
| `pre`     | `String` (optional)        | Check for prefix                     |
| `suf`     | `String` (optional)        | Check for suffix                     |
| `re`      | `String` (optional)        | Check for a regex match              |
| `gt`      | `Number` (optional)        | Check for greater than               |
| `gte`     | `Number` (optional)        | Check for greater than or equal to   |
| `lt`      | `Number` (optional)        | Check for less than                  |
| `lte`     | `Number` (optional)        | Check for less than or equal to      |

This example uses the expressive `value` object to define a route that redirects users with a redirect status of 308 to `/end` only if the `X-Custom-Header` header's value is prefixed by `valid` and ends with `value`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "redirects": [
    {
      "source": "/start",
      "destination": "/end",
      "has": [
        {
          "type": "header",
          "key": "X-Custom-Header",
          "value": {
            "pre": "valid",
            "suf": "value"
          }
        }
      ]
    }
  ]
}
```

Learn more about [redirects on Vercel](/docs/routing/redirects) and see [limitations](/docs/routing/redirects/configuration-redirects#limits).

## bulkRedirectsPath

Learn more about [bulk redirects on Vercel](/docs/routing/redirects/bulk-redirects) and see [limits and pricing](/docs/routing/redirects/bulk-redirects#limits-and-pricing).

**Type:** `string` path to a file or folder.

The `bulkRedirectsPath` property can be used to import many thousands of redirects per project. These redirects do not support wildcard or header matching.

CSV, JSON, and JSONL file formats are supported, and the redirect files can be generated at build time as long as they end up in the location specified by `bulkRedirectsPath`. This can point to either a single file or a folder containing multiple redirect files.

### CSV

> **Note:**
>
> CSV headers must match the field names below and can appear in any order. Optional fields can be omitted.

**Source language:** `csv`

```text title="redirects.csv"
source,destination,permanent
/source/path,/destination/path,true
/source/path-2,https://destination-site.com/destination/path,true
https://old-domain.com/page,/new-page,true
```

### JSON

```json title="redirects.json"
[
    {
        "source": "/source/path",
        "destination": "/destination/path",
        "permanent": true
    },
    {
        "source": "/source/path-2",
        "destination": "https://destination-site.com/destination/path",
        "permanent": true
    },
    {
        "source": "https://old-domain.com/page",
        "destination": "/new-page",
        "permanent": true
    }
]
```

### JSONL

**Source language:** `jsonl`

```text title="redirects.jsonl"
{"source": "/source/path", "destination": "/destination/path", "permanent": true}
{"source": "/source/path-2", "destination": "https://destination-site.com/destination/path", "permanent": true}
{"source": "https://old-domain.com/page", "destination": "/new-page", "permanent": true}
```

> **Note:**
>
> You can test bulk redirects locally with [`vercel dev`](/docs/cli/dev) when you configure `bulkRedirectsPath` in `vercel.json`.

### Bulk redirect field definition

| Field                 | Type      | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| --------------------- | --------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`              | `string`  | Yes      | An absolute path or fully qualified URL that matches each incoming request, excluding the query string. The `source` field does not support query parameters. Vercel ignores any query parameters you include in `source`. Max 2048 characters.                                                                                                                                                                                                   |
| `destination`         | `string`  | Yes      | A location destination defined as an absolute pathname or external URL. Max 2048 characters.                                                                                                                                                                                                                                                                                                                                                      |
| `permanent`           | `boolean` | No       | Toggle between permanent ([308](https://developer.mozilla.org/docs/Web/HTTP/Status/308)) and temporary ([307](https://developer.mozilla.org/docs/Web/HTTP/Status/307)) redirect. Default: `false`.                                                                                                                                                                                                                                                |
| `statusCode`          | `integer` | No       | Specify the exact status code. Can be [301](https://developer.mozilla.org/docs/Web/HTTP/Status/301), [302](https://developer.mozilla.org/docs/Web/HTTP/Status/302), [303](https://developer.mozilla.org/docs/Web/HTTP/Status/303), [307](https://developer.mozilla.org/docs/Web/HTTP/Status/307), or [308](https://developer.mozilla.org/docs/Web/HTTP/Status/308). Overrides permanent when set, otherwise defers to permanent value or default. |
| `caseSensitive`       | `boolean` | No       | Toggle whether source path matching is case sensitive. Default: `false`.                                                                                                                                                                                                                                                                                                                                                                          |
| `preserveQueryParams` | `boolean` | No       | Toggle whether to preserve the query string on the redirect. Default: `false`.                                                                                                                                                                                                                                                                                                                                                                    |

To improve space efficiency, all boolean values can be the single characters `t` (true) or `f` (false) while using the CSV format.

## regions

This value overrides the [Vercel Function Region](/docs/functions/configuring-functions/region) in Project Settings.

**Type:** `Array` of region identifier `String`.

**Valid values:** List of [regions](/docs/regions), defaults to `iad1`.

You can define the **regions** where your [Vercel functions](/docs/functions) are executed. Users on Pro and Enterprise can deploy to multiple regions. Hobby plans can select any single region. To learn more, see [Configuring Regions](/docs/functions/configuring-functions/region#project-configuration).

Function responses [can be cached](/docs/caching/cdn-cache) in the requested regions. Selecting a Vercel Function region does not impact static files, which are deployed to every region by default.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```

You can also set `regions` on individual functions using the [`functions`](/docs/project-configuration/vercel-json#functions) property to override the project-level default. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.

## functionFailoverRegions

> Setting failover regions for Vercel functions are available on [Enterprise](/docs/plans/enterprise) plan

Set this property to specify the [region](/docs/functions/configuring-functions/region) to which a Vercel Function should fallback when the default region(s) are unavailable.

**Type:** `Array` of region identifier `String`.

**Valid values:** List of [regions](/docs/regions).

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "functionFailoverRegions": ["iad1", "sfo1"]
}
```

You can also set `functionFailoverRegions` on individual functions using the [`functions`](/docs/project-configuration/vercel-json#functions) property to override the project-level default. See [per-function region configuration](/docs/functions/configuring-functions/region#per-function-configuration) for more details.

These regions serve as a fallback to any regions specified in the [`regions` configuration](/docs/project-configuration/vercel-json#regions). The region Vercel selects to invoke your function depends on availability and ingress. For instance:

- Vercel always attempts to invoke the function in the primary region. If you specify more than one primary region in the `regions` property, Vercel selects the region geographically closest to the request
- If all primary regions are unavailable, Vercel automatically fails over to the regions specified in `functionFailoverRegions`, selecting the region geographically closest to the request
- The order of the regions in `functionFailoverRegions` does not matter as Vercel automatically selects the region geographically closest to the request

To learn more about automatic failover for Vercel Functions, see [Automatic failover](/docs/functions/configuring-functions/region#automatic-failover). Vercel Functions using the Edge runtime will [automatically failover](/docs/functions/configuring-functions/region#automatic-failover) with no configuration required.

Region failover is supported with Secure Compute, see [Region Failover](/docs/networking/secure-compute#region-failover) to learn more.

If your team isn't on the Enterprise plan, [contact our sales team](/contact/sales) to get access to the `functionFailoverRegions` property.

## rewrites

**Type:** `Array` of rewrite `Object`.

**Valid values:** a list of rewrite definitions.

If [`cleanUrls`](/docs/project-configuration/vercel-json#cleanurls) is set to `true` in
your project's `vercel.json`, do not include the file extension in the source
or destination path. For example, `/about-our-company.html` would be
`/about-our-company`

### Rewrites examples

- This example rewrites requests to the path `/about` from your site's root to the `/about-our-company.html` file relative to your site's root:

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
      { "source": "/about", "destination": "/about-our-company.html" }
    ]
  }
  ```

- This example rewrites all requests to the root path which is often used for a Single Page Application (SPA).

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

- This example rewrites requests to the paths under `/resize` with 2 path levels (defined as variables `width` and `height` that can be used in the destination value) to the api route `/api/sharp` relative to your site's root:

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
      { "source": "/resize/:width/:height", "destination": "/api/sharp" }
    ]
  }
  ```

- This example uses wildcard path matching to rewrite requests to any path (including subdirectories) under `/proxy/` from your site's root to a corresponding path under the root of an external site `https://example.com/`:

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
      {
        "source": "/proxy/:match*",
        "destination": "https://example.com/:match*"
      }
    ]
  }
  ```

- This example rewrites requests to any path from your site's root that does not start with /uk/ and has x-vercel-ip-country header value of GB to a corresponding path under /uk/ relative to your site's root:

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
      {
        "source": "/:path((?!uk/).*)",
        "has": [
          {
            "type": "header",
            "key": "x-vercel-ip-country",
            "value": "GB"
          }
        ],
        "destination": "/uk/:path*"
      }
    ]
  }
  ```

- This example rewrites requests to the path `/dashboard` from your site's root that **does not** have a cookie with key `auth_token` to the path `/login` relative to your site's root:

  ```json title="vercel.json"
  {
    "$schema": "https://openapi.vercel.sh/vercel.json",
    "rewrites": [
      {
        "source": "/dashboard",
        "missing": [
          {
            "type": "cookie",
            "key": "auth_token"
          }
        ],
        "destination": "/login"
      }
    ]
  }
  ```

### Rewrite object definition

| Property      | Description                                                                                                                                                           |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`      | A pattern that matches each incoming pathname (excluding querystring).                                                                                                |
| `destination` | A location destination defined as an absolute pathname or external URL.                                                                                               |
| `has`         | An optional array of `has` objects with the `type`, `key` and `value` properties. Used for conditional rewrites based on the **presence** of specified properties.    |
| `missing`     | An optional array of `missing` objects with the `type`, `key` and `value` properties. Used for conditional rewrites based on the **absence** of specified properties. |

### Rewrite `has` or `missing` object definition

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.                                                                                                                                                                                         |
| `key`    | `String`                            | The key from the selected type to match against. For example, if the `type` is `header` and the `key` is `X-Custom-Header`, we will match against the `X-Custom-Header` header key.                                                                                                                                                                                              |
| `value`  | `String` or `Object` or `undefined` | The value to check for, if `undefined` any value will match. A regex like string can be used to capture a specific part of the value. For example, if the value `first-(?<paramName>.*)` is used for `first-second` then `second` will be usable in the destination with `:paramName`. If an object is provided, it will match when all conditions are met for its fields below. |

If `value` is an object, it has one or more of the following fields:

| Condition | Type                       | Description                          |
| --------- | -------------------------- | ------------------------------------ |
| `eq`      | `String` (optional)        | Check for equality                   |
| `neq`     | `String` (optional)        | Check for inequality                 |
| `inc`     | `Array<String>` (optional) | Check for inclusion in the array     |
| `ninc`    | `Array<String>` (optional) | Check for non-inclusion in the array |
| `pre`     | `String` (optional)        | Check for prefix                     |
| `suf`     | `String` (optional)        | Check for suffix                     |
| `re`      | `String` (optional)        | Check for a regex match              |
| `gt`      | `Number` (optional)        | Check for greater than               |
| `gte`     | `Number` (optional)        | Check for greater than or equal to   |
| `lt`      | `Number` (optional)        | Check for less than                  |
| `lte`     | `Number` (optional)        | Check for less than or equal to      |

This example demonstrates using the expressive `value` object to define a route that rewrites users to `/end` only if the `X-Custom-Header` header's value is prefixed by `valid` and ends with `value`.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    {
      "source": "/start",
      "destination": "/end",
      "has": [
        {
          "type": "header",
          "key": "X-Custom-Header",
          "value": {
            "pre": "valid",
            "suf": "value"
          }
        }
      ]
    }
  ]
}
```

The `source` property should **NOT** be a file because precedence is given to the filesystem prior to rewrites being applied. Instead, you should rename your static file or Vercel Function.

> **Note:**
>
> Using `has` does not yet work locally while using&#x20;
> `vercel dev`, but does work when deployed.

Learn more about [rewrites](/docs/routing/rewrites) on Vercel.

## routes

The `routes` property lets you define routing rules using [PCRE-compatible regular expressions](https://en.wikipedia.org/wiki/Perl_Compatible_Regular_Expressions). You can use `routes` alongside [`rewrites`](/docs/project-configuration/vercel-json#rewrites), [`redirects`](/docs/project-configuration/vercel-json#redirects), [`headers`](/docs/project-configuration/vercel-json#headers), [`cleanUrls`](/docs/project-configuration/vercel-json#cleanurls), and [`trailingSlash`](/docs/project-configuration/vercel-json#trailingslash).

For common use cases, use those higher-level properties instead. See [Routes vs higher-level properties](#routes-vs-higher-level-properties) for guidance on when to use each.

**Type:** `Array` of route `Object`.

**Valid values:** a list of route definitions.

### Route object definition

| Property     | Alias         | Type       | Description                                                                                                                                                                                                                                                                                                |
| ------------ | ------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src`        | `source`      | `String`   | A PCRE-compatible regular expression that matches each incoming pathname (excluding querystring).                                                                                                                                                                                                          |
| `methods`    |               | `String[]` | A set of HTTP method types. If you omit this property, the route matches any HTTP method.                                                                                                                                                                                                                  |
| `dest`       | `destination` | `String`   | A destination pathname or full URL, including querystring, with the ability to embed capture groups as $1, $2…  When used with the route's `env` property, you can also reference environment variables using `$VAR`or`${VAR}` syntax.                                                                     |
| `headers`    |               | `Object`   | A set of headers to apply for responses.                                                                                                                                                                                                                                                                   |
| `status`     | `statusCode`  | `Number`   | A status code to respond with. Can be used in tandem with `Location:` header to implement redirects.                                                                                                                                                                                                       |
| `continue`   |               | `Boolean`  | If `true`, routing will continue even when the `src` is matched.                                                                                                                                                                                                                                           |
| `has`        |               | `Array`    | An array of [`has` objects](#conditional-matching-with-has-and-missing) with the `type`, `key`, and `value` properties. Used for conditional path matching based on the **presence** of specified properties.                                                                                              |
| `missing`    |               | `Array`    | An array of [`missing` objects](#conditional-matching-with-has-and-missing) with the `type`, `key`, and `value` properties. Used for conditional path matching based on the **absence** of specified properties.                                                                                           |
| `mitigate`   |               | `Object`   | An object with the property `action`, which can either be "challenge" or "deny". The specified action performs [mitigation](/docs/vercel-firewall/vercel-waf/custom-rules#custom-rule-configuration) on requests that match the route.                                                                     |
| `transforms` |               | `Array`    | An array of `transform` objects. Transform rules let you append, set, or remove request/response headers and query parameters at the edge. See [transform examples](#transform-examples).                                                                                                                  |
| `env`        |               | `String[]` | A whitelist of [environment variable](/docs/environment-variables) names whose values replace `$VAR` or `${VAR}` references in `dest` values at request time. Only variables listed here are available for expansion. See [using environment variables in routes](#using-environment-variables-in-routes). |

The `source`, `destination`, and `statusCode` aliases provide consistency with the `rewrites`, `redirects`, and `headers` properties, which use the same naming conventions.

Vercel processes routes in the order you define them in the array, so wildcard/catch-all patterns should usually be last.

### Deprecated route properties

The following route properties are deprecated:

- `handle`: A special route type (e.g., `"handle": "filesystem"`) that controls routing phases. Use [`rewrites`](/docs/project-configuration/vercel-json#rewrites) instead, which checks the filesystem by default.
- `important`: A boolean that forces the route to take precedence. Use [`redirects`](/docs/project-configuration/vercel-json#redirects) or [`headers`](/docs/project-configuration/vercel-json#headers) instead.
- `override`: A boolean that overrides the matched path in the filesystem. Use [`rewrites`](/docs/project-configuration/vercel-json#rewrites) instead.

### Conditional matching with `has` and `missing`

| Property | Type                                | Description                                                                                                                                                                                                                                                                                                                                                                      |
| -------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                            | Must be either `header`, `cookie`, `host`, or `query`. The `type` property only applies to **request** headers sent by clients, not response headers sent by your functions or backends.                                                                                                                                                                                         |
| `key`    | `String`                            | The key from the selected type to match against. For example, if the `type` is `header` and the `key` is `X-Custom-Header`, we will match against the `X-Custom-Header` header key.                                                                                                                                                                                              |
| `value`  | `String` or `Object` or `undefined` | The value to check for, if `undefined` any value will match. A regex like string can be used to capture a specific part of the value. For example, if the value `first-(?<paramName>.*)` is used for `first-second` then `second` will be usable in the destination with `:paramName`. If an object is provided, it will match when all conditions are met for its fields below. |

If `value` is an object, it has one or more of the following fields:

| Condition | Type                       | Description                          |
| --------- | -------------------------- | ------------------------------------ |
| `eq`      | `String` (optional)        | Check for equality                   |
| `neq`     | `String` (optional)        | Check for inequality                 |
| `inc`     | `Array<String>` (optional) | Check for inclusion in the array     |
| `ninc`    | `Array<String>` (optional) | Check for non-inclusion in the array |
| `pre`     | `String` (optional)        | Check for prefix                     |
| `suf`     | `String` (optional)        | Check for suffix                     |
| `re`      | `String` (optional)        | Check for a regex match              |
| `gt`      | `Number` (optional)        | Check for greater than               |
| `gte`     | `Number` (optional)        | Check for greater than or equal to   |
| `lt`      | `Number` (optional)        | Check for less than                  |
| `lte`     | `Number` (optional)        | Check for less than or equal to      |

This example uses the `value` object to define a route that only rewrites to `/end` if the `X-Custom-Header` header's value starts with `valid` and ends with `value`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "routes": [
    {
      "src": "/start",
      "dest": "/end",
      "has": [
        {
          "type": "header",
          "key": "X-Custom-Header",
          "value": {
            "pre": "valid",
            "suf": "value"
          }
        }
      ]
    }
  ]
}
```

This example configures custom routes that map to static files and [Vercel functions](/docs/functions):

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "routes": [
    {
      "src": "/redirect",
      "status": 308,
      "headers": { "Location": "https://example.com/" }
    },
    {
      "src": "/custom-page",
      "headers": { "cache-control": "s-maxage=1000" },
      "dest": "/index.html"
    },
    { "src": "/api", "dest": "/my-api.js" },
    { "src": "/users", "methods": ["POST"], "dest": "/users-api.js" },
    { "src": "/users/(?<id>[^/]*)", "dest": "/users-api.js?id=$id" },
    { "src": "/legacy", "status": 404 },
    { "src": "/.*", "dest": "https://my-old-site.com" }
  ]
}
```

### Transform object definition

| Property | Type                                  | Description                                                                                                                                                                                                                                                                                                                                                                  |
| -------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`   | `String`                              | Must be `request.query`, `request.headers`, `response.headers`, or `request.path`. This specifies the scope of what your transforms will apply to.                                                                                                                                                                                                                           |
| `op`     | `String`                              | These specify the possible operations: - `append` appends `args` to the value of the key, and will set if missing - `set` sets the key and value if missing - `delete` deletes the key entirely if `args` is not provided; otherwise, it will delete the value of `args` from the matching key  The `request.path` transform only supports `set`.                            |
| `target` | `Object`                              | An object with key `key`, which is either a `String` or an `Object`. If it is a string, the transform uses it as the header or query key. If it is an object, it may contain one or more of the properties [seen below.](#transform-target-object-definition)  Not used for `request.path` transforms, which operate on the request path as a whole rather than a named key. |
| `args`   | `String` or `String[]` or `undefined` | If `args` is a string or string array, it will be used as the value for the target according to the `op` property.  The `request.path` transform requires `args` to be a single `String`; an array is rejected.  When `env` is also set, `$VAR` and `${VAR}` references in `args` are replaced with environment variable values at request time.                             |
| `env`    | `String[]` or `undefined`             | A whitelist of [environment variable](/docs/environment-variables) names whose values replace `$VAR` or `${VAR}` references in `args` at request time. Only variables listed here are available for expansion. A maximum of 64 entries. See [using environment variables in transforms](#in-transforms).                                                                     |

#### Transform target object definition

Target is an object with a `key` property. For the `set` operation, the transform uses `key` as the header or query key. For other operations, `key` acts as a matching condition to determine if the transform should apply.

| Property | Type                 | Description                                                                                                                                                                               |
| -------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`    | `String` or `Object` | It may be a string or an object. If it is an object, it must have one or more of the properties defined in the [Transform key object definition](#transform-key-object-definition) below. |

#### Transform key object definition

When the `key` property is an object, it can contain one or more of the following conditional matching properties:

| Property | Type                 | Description                                |
| -------- | -------------------- | ------------------------------------------ |
| `eq`     | `String` or `Number` | Check equality on a value                  |
| `neq`    | `String`             | Check inequality on a value                |
| `inc`    | `String[]`           | Check inclusion in an array of values      |
| `ninc`   | `String[]`           | Check non-inclusion in an array of values  |
| `pre`    | `String`             | Check if value starts with a prefix        |
| `suf`    | `String`             | Check if value ends with a suffix          |
| `gt`     | `Number`             | Check if value is greater than             |
| `gte`    | `Number`             | Check if value is greater than or equal to |
| `lt`     | `Number`             | Check if value is less than                |
| `lte`    | `Number`             | Check if value is less than or equal to    |

#### Request path transform

The `request.path` transform overrides the path that the target runtime observes for a request. This is the URL path your Function reads from `req.url`. It does not change route selection or the destination, and it does not terminate routing. Routing continues after the override, so later routes can still match and rewrite. Adjusting the path and rewriting are separate steps, so you can do both.

Because the path is a single value rather than a named target or key, the only supported `op` is `set`, and `args` must be a single string:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "routes": [
    {
      "src": "/home",
      "transforms": [
        {
          "type": "request.path",
          "op": "set",
          "args": "/new/path"
        }
      ]
    }
  ]
}
```

The `args` value must follow these rules, otherwise the transform is rejected with an error:

- It must start with `/`.
- It must not be scheme-relative (no leading `//host`).
- It must not contain a query string.
- It must not contain whitespace or control characters. Carriage return and line feed characters are rejected as a request-smuggling guard.

You can use the same substitution support as the other transforms in `args`:

- Capture groups from the matched route `src`: numbered (`$1`), named (`$name`), and the built-ins `$host` and `$wildcard`.
- Environment variable expansion when the transform declares an `env` allowlist.

When multiple matching routes set `request.path`, the transform composes across them and is last-write-wins. A later `request.path` set overrides an earlier one. The override is included in the CDN cache key, so two requests that differ only by their `request.path` override are cached as separate entries.

#### Request path transform in a service

Within a [service](/docs/services), a `request.path` transform in the service's own `routes` changes the path the service's runtime observes. A top-level rewrite selects which service handles a request, and the service receives the original path. A `request.path` transform inside the service then rewrites the path its code reads from a request, without changing what was routed.

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "services": {
    "my_backend": {
      "root": "backend/",
      "entrypoint": "main:app",
      "routes": [
        {
          "src": "/api/(.*)",
          "transforms": [
            {
              "type": "request.path",
              "op": "set",
              "args": "/$1"
            }
          ]
        }
      ]
    }
  },
  "rewrites": [
    { "source": "/api/(.*)", "destination": { "service": "my_backend" } }
  ]
}
```

A public request to `/api/users` is routed to `my_backend`, and the service's code observes `/users`. See [Services routing](/docs/services/routing) for how the path a service sees relates to route selection.

#### Transform examples

In this example, you remove the incoming request header `x-custom-header` from all requests and responses to the `/home` route:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "routes": [
    {
      "src": "/home",
      "transforms": [
        {
          "type": "request.headers

[The verbatim page text stops here, 79860 of 100623 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 20763 characters.]
The provided content doesn't include a "regions" section or a "functions" section with a `maxDuration` description, so I can't quote them. The excerpt starts partway through the `routes` documentation and covers these sections:

- **`routes`** (transforms, environment variables in routes, and how routes compare with `rewrites`, `redirects`, `headers`, `cleanUrls`, and `trailingSlash`)
- **`skipMiddlewareRequestBody`**: a boolean, default `false`, that skips forwarding the client request body to Routing Middleware.
- **`trailingSlash`**: `true`, `false`, or `undefined`, which control 308 redirects for trailing slashes.
- **`public`**: no longer supported, and including it causes deployment failures.
- **Legacy properties**: `name`, `version`, `alias`, `scope`, `env`, `build.env`, and `builds`.

For the sections you asked about, you'll need the full page, typically at the `vercel.json` reference in the Vercel docs, or the sitemap at `/sitemap.md` linked at the bottom of the content.
</fetched-web-content>
````

</details>

### Helper · 29 December 2026, 16:10:20 IST

## Findings

**1. Fair use: the page has no Hobby non-commercial rule and no definition of commercial usage.**
- Page: https://vercel.com/docs/limits/fair-use-guidelines (lastUpdated 2026-12-15). Nothing on it says Hobby is for personal or non-commercial use, and it does not define commercial usage.
- The closest text is the "Examples of fair use" list, which includes "Blogs, ecommerce, and marketing sites." That is an example of fair use, not a commercial-use rule.
- The Hobby plan page, https://vercel.com/docs/plans/hobby (lastUpdated 2026-11-12), also has no non-commercial or commercial-use wording in the text I read. It describes the Hobby plan as "**free**" and says that if you exceed usage limits, "you will have to wait until 30 days have passed before you can use the feature again."
- The fair-use page links to `/legal/terms#fair-use` and to an Enterprise agreement. I did not fetch either, so the non-commercial rule may be in the Terms of Service. Check that page directly.

**2. Node.js: 24.x is supported but is not the default.**
- Page: https://vercel.com/docs/functions/runtimes/node-js/node-js-versions (lastUpdated 2026-10-29).
- Quoted: "New Vercel projects use the latest available Node.js LTS version (26.x) by default for builds and Vercel Functions."
- Supported list: "**26.x** (default)", "**24.x**", "**22.x**".
- Only major versions are selectable. Setting `engines.node` in `package.json` overrides the project setting.
- The page gives no end-of-life dates.

**3. Vercel Authentication and Standard Protection: on by default for new projects, with production domains excluded from Standard Protection.**
- Page: https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication (lastUpdated 2026-12-15).
- Quoted: "New projects start with Standard Protection and Vercel Authentication, unless your team or organization sets a different default."
- Also on this page: "Vercel Authentication is available on all plans." The Hobby plan page lists Vercel Authentication for "preview and production deployments."
- Deployment Protection page, https://vercel.com/docs/deployment-protection (lastUpdated 2026-11-24): "**Standard Protection** is the recommended option for most projects. It protects all domains except [production domains]."
- Also quoted: "Standard Protection: Protects all deployments **except** production domains."
- Nuance: the migration section says that when Standard Protection is enabled, "the production [generated deployment URL] becomes restricted." So the `*.vercel.app` production deployment URL is protected, while custom production domains are not.
- The API value for Standard Protection is `all_except_custom_domains`.
- Team defaults can change this. The page says "unless your team or organization sets a different default."

**4. vercel.json: all three properties are documented. Hobby can select only one region.**
- Page: https://vercel.com/docs/project-configuration/vercel-json (lastUpdated 2026-10-06). I read the first 39,930 characters and then the rest from offset 39930. The `regions` text came from the second read, and it is verbatim.
- **regions**: "Users on Pro and Enterprise can deploy to multiple regions. Hobby plans can select any single region." Valid values: "List of regions, defaults to `iad1`."
- **Hobby restriction**: Hobby may select one region. Multi-region is for Pro and Enterprise.
- **functions.maxDuration**: "How long your Vercel Function can run on each request. Set an integer number of seconds between `1` and your plan's maximum limit."
- Hobby maximum duration, from the plans page table: "Vercel Function maximum duration | 300s (5 minutes)".
- **outputDirectory**: "The `outputDirectory` property can be used to override the Output Directory in the Project Settings dashboard for a given deployment." Type: `string | null`.
- My earlier model-extracted summary was wrong to say the `functions` and `outputDirectory` sections were missing. They are in the verbatim text.

**URLs read:** the four requested pages, plus https://vercel.com/docs/plans/hobby and https://vercel.com/docs/deployment-protection, and the vercel.json page at offset 39930.

**Did not fetch:** https://vercel.com/legal/terms#fair-use (linked from the fair-use page). It may contain the non-commercial rule.
