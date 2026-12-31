# Helper 18: Verify preview protection and region docs

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 30 December 2026, 10:10:00 IST to 30 December 2026, 10:10:50 IST |
| Contains | 14 tool calls |
| Agent ID | `agent-a68f0252d9d0bf9b8` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 30 December 2026, 10:10:00 IST

Using official Vercel docs only, answer with short exact quotes plus the URL for each. Say plainly where the docs don't state something; do not guess.

A. Deployment protection (https://vercel.com/docs/deployment-protection , https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication , https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection and its sub-pages)
 1. Exact dashboard path and names of the setting that requires login for preview URLs (Vercel Authentication / Standard Protection), and what options exist on Hobby.
 2. Who can get in once logged in: only team/project members, or any Vercel account? What about "request access"?
 3. Does protection cover every request to the deployment, including API routes / Vercel Functions, not just pages? What does an unauthenticated request receive (401, redirect)?
 4. Which domains are NOT protected under Standard Protection? Is the generated branch URL (project-git-branch-...vercel.app) protected?
 5. All ways to bypass (shareable links, protection bypass for automation, exceptions, OPTIONS allowlist), whether each is off by default, and which are on Hobby.
 6. Do changes to protection apply to existing deployments immediately?
B. Region
 1. https://vercel.com/docs/environment-variables/system-environment-variables : exact text for VERCEL_REGION and VERCEL_ENV, and the exact wording about the "Enable access to System Environment Variables" / "Automatically expose" setting: where it is, whether on by default, whether VERCEL_REGION depends on it.
 2. https://vercel.com/docs/environment-variables/reserved-environment-variables : is VERCEL_REGION or AWS_REGION mentioned?
 3. https://vercel.com/docs/headers/response-headers (or /docs/edge-network/headers/response-headers): exact text about x-vercel-id and whether it shows the region in which the function executed.
 4. https://vercel.com/docs/functions/configuring-functions/region and https://vercel.com/docs/project-configuration/vercel-json : does `regions` in vercel.json override dashboard setting; is there any failover to other regions on Hobby; anything about preview deployments?

<details>
<summary>Tool call 1 · WebFetch: https://vercel.com/docs/deployment-protection · 10:10:03</summary>

**url:** `https://vercel.com/docs/deployment-protection`

**prompt:**

```text
Quote exactly (short quotes, max 125 chars each) the text covering: the dashboard path and name of the setting that requires login for preview deployments (Vercel Authentication / Standard Protection); what options exist on Hobby; who can access a protected deployment once logged in (team/project members vs any Vercel account); whether there is a "request access" feature; whether protection covers all requests including API routes/Vercel Functions and what unauthenticated requests receive (401 or redirect); which domains are not protected under Standard Protection and whether generated branch URLs are protected. Also list the bypass methods named on the page and whether each is on by default or available on Hobby. Say explicitly if something is not stated.
```

</details>

<details>
<summary>Output of tool call 1 · 10:10:04</summary>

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
<summary>Tool call 2 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication · 10:10:04</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication`

**prompt:**

```text
Quote exactly (short quotes, max 125 chars each) the text covering: dashboard path and setting names; options on Hobby; who can access after logging in (team/project members vs any Vercel account); "request access" feature; whether all requests including API routes/Vercel Functions are protected and what unauthenticated requests receive (401 or redirect); which domains are not protected under Standard Protection; whether generated branch URLs are protected; whether changes apply to existing deployments immediately. Say explicitly if something is not stated.
```

</details>

<details>
<summary>Output of tool call 2 · 10:10:04</summary>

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
<summary>Tool call 3 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection · 10:10:05</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection`

**prompt:**

```text
List every bypass method named (shareable links, protection bypass for automation, exceptions, OPTIONS allowlist, etc.). For each, quote briefly (max 125 chars) what it is, whether it is on by default, and whether it is available on Hobby. Note links to sub-pages. Say explicitly if something is not stated.
```

</details>

<details>
<summary>Output of tool call 3 · 10:10:05</summary>

```text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection (HTTP 200 OK, text/markdown, 7096 characters).
<fetched-web-content>
---
title: Bypass Deployment Protection for testing, sharing, and automation
description: Learn how to bypass Deployment Protection for specific domains, or for all deployments in a project.
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection"
docs_index: /llms.txt
lastUpdated: 2026-11-18
navTitle: "Bypass Deployment Protection"
related:
  - /docs/plans
  - /docs/oidc
  - /docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources
  - /docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation
  - /docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Deployment Protection secures your deployments, but sometimes you need to grant access for testing, sharing, or automation. You can bypass protection selectively while keeping your overall security intact.

- [**Trusted Sources**](#trusted-sources): Let other Vercel projects or external services reach this project's protected deployments by presenting an OIDC token
- [**Protection Bypass for Automation**](#protection-bypass-for-automation): Use a secret to bypass protection features for all deployments in a project, such as for end-to-end (E2E) testing
- [**OPTIONS Allowlist**](#options-allowlist): Specify paths to be unprotected for CORS preflight `OPTIONS` requests
- [**Deployment Protection Exceptions**](#deployment-protection-exceptions): Specify preview domains that should be exempt from deployment protection
- [**Shareable Links**](#shareable-links): Enable external users to access specific branch deployments by appending a secure query parameter to the URL

## Trusted Sources

> Trusted Sources are available on [all plans](/docs/plans)

With Trusted Sources you can allow other Vercel projects or external services such as GitHub Actions to reach this project's protected deployments. Each caller authenticates by attaching a short-lived [OIDC token](/docs/oidc), so you don't need to share a secret or open the deployment to the public.

The setting groups callers as **Vercel Projects** (other projects in the same team, with this project pinned for self-access) and **External Services** (non-Vercel workloads that present a token from their own identity provider). By default, access is limited to matching environments. You can define custom access rules to expand or restrict this.

Learn more about [Trusted Sources](/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources), and how to add and remove them.

## Protection Bypass for Automation

> Protection Bypass for Automation is available on [all plans](/docs/plans)

For automated tasks like end-to-end (E2E) testing and third-party webhook integrations, you can use Protection Bypass for Automation. When enabled, it generates a secret that can be used as a System Environment Variable (`VERCEL_AUTOMATION_BYPASS_SECRET`) or as a query parameter in URLs to bypass protection features for all deployments in a project.

You can provide the bypass secret in two ways:

- **As an HTTP header** (recommended for testing tools): `x-vercel-protection-bypass: your-secret`
- **As a query parameter** (required for webhook URLs): `?x-vercel-protection-bypass=your-secret`

Common use cases for Protection Bypass for Automation include:

- E2E tests that run on protected deployments
- Slack bot webhook verification and events
- Third-party webhook services (Stripe, GitHub, etc.) that cannot set custom headers

Learn more about [Protection Bypass for Automation](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation), and how to enable and disable it.

## OPTIONS Allowlist

> OPTIONS Allowlist is available on [all plans](/docs/plans)

With OPTIONS Allowlist you can specify paths to be unprotected for preflight OPTIONS requests. This can be used to enable [CORS preflight](https://developer.mozilla.org/en-US/docs/Glossary/Preflight_request) requests to your project's protected deployments, as browsers do not send authentication on preflight requests.

Vercel compares incoming request paths against the paths in the allowlist. If a request path **starts with** one of the specified paths and has the method `OPTIONS`, it bypasses Deployment Protection.

For example, if you specify `/api`, all requests to paths that start with `/api` (such as `/api/v1/users` and `/api/v2/projects`) will be unprotected for any `OPTIONS` request.

Learn more about [OPTIONS Allowlist](/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist).

## Deployment Protection Exceptions

> Deployment Protection Exceptions are available on [all plans](/docs/plans)

With Deployment Protection Exceptions you can specify preview domains that should be exempt from deployment protection. Adding a domain to Deployment Protection Exceptions makes it publicly accessible, bypassing features like [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection), and [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips).

For example, if you add **`preview-branch-name.vercel.app`** to Deployment Protection Exceptions, this domain becomes publicly accessible, bypassing the project's deployment protection settings. When removed, it reverts to the default protection settings.

Learn more about [Deployment Protection Exceptions](/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions), and how to add and remove domains.

## Shareable Links

> Shareable Links are available on [all plans](/docs/plans)

Shareable Links allow external access to specific branch deployments through a secure query parameter. Users with this link can see the latest deployment and leave [comments](/docs/comments) (if enabled and logged in with their Vercel account).

For example, if you generate a Shareable Link for the `feature-new-ui` branch, users with this link can view the latest deployment and comment.

Learn more about [Shareable Links](/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links), and how to generate and revoke them.

## Related resources for Deployment Protection

- [Understanding Deployment Protection by environment](/docs/deployment-protection#choose-which-urls-to-protect)
- [Methods to protect deployments](/docs/deployment-protection/methods-to-protect-deployments)

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://vercel.com/docs/environment-variables/system-environment-variables · 10:10:06</summary>

**url:** `https://vercel.com/docs/environment-variables/system-environment-variables`

**prompt:**

```text
Quote exactly (max 125 chars each) the text for VERCEL_REGION and VERCEL_ENV entries, and the exact wording about the "Enable access to System Environment Variables" / "Automatically expose System Environment Variables" setting: where it is located, whether it is on by default, and whether VERCEL_REGION depends on it. Say explicitly if something is not stated.
```

</details>

<details>
<summary>Output of tool call 4 · 10:10:06</summary>

````text
Fetched https://vercel.com/docs/environment-variables/system-environment-variables (HTTP 200 OK, text/markdown, 11003 characters).
<fetched-web-content>
---
title: System environment variables
description: System environment variables are automatically populated by Vercel, such as the URL of the deployment or the name of the Git branch deployed.
url: "https://vercel.com/docs/environment-variables/system-environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-11-17
navTitle: "System Environment Variables"
related:
  - /docs/skew-protection
  - /docs/environment-variables
  - /docs/deployments/environments
  - /docs/deployments/generated-urls
  - /docs/security/deployment-protection
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

Vercel provides a set of environment variables that are automatically populated by the system, such as the URL of the deployment or the name of the Git branch deployed.

## Enable system environment variables

To enable these environment variables to your deployments:

1. Navigate to your project on your [dashboard](/dashboard).
2. Select [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) in the sidebar.
3. Select the **Enable access to System Environment Variables** checkbox.

> **Warning:**
>
> If you disable this setting, no deployment ID will be made available for supported frameworks (like Next.js) to use, which means [Skew Protection](/docs/skew-protection) will also be disabled.

## System environment variables

If you are using a framework for your project, Vercel provides the following prefixed environment variables:

> **Note:**
>
> When you enable system environment variables, Create React App builds can
> fail on warnings. See [Create React App treats warnings as
> errors](#create-react-app-treats-warnings-as-errors) for the fix.

### VERCEL

**Available at:** Both build and runtime

An indicator to show that system environment variables have been exposed to your project's Deployments.

```bash title=".env"
VERCEL=1
```

### CI

**Available at:** Build time

An indicator that the code is running in a [Continuous Integration](https://en.wikipedia.org/wiki/Continuous_integration) environment.

```bash title=".env"
CI=1
```

### VERCEL\_ENV

**Available at:** Both build and runtime

The [environment](/docs/environment-variables#environments) that the app is deployed and running on. The value can be either `production`, `preview`, or `development`.

```bash title=".env"
VERCEL_ENV=production
```

### VERCEL\_TARGET\_ENV

**Available at:** Both build and runtime

The [system or custom environment](/docs/environment-variables#environments) that the app is deployed and running on. The value can be either `production`, `preview`, `development`, or the name of a [custom environment](/docs/deployments/environments#custom-environments).

```bash title=".env"
VERCEL_TARGET_ENV=production
```

### VERCEL\_URL

**Available at:** Both build and runtime

The domain name of the [generated deployment URL](/docs/deployments/generated-urls). Example: `*.vercel.app`. The value **does not** include the protocol scheme `https://`.

> **Note:**
>
> This variable cannot be used in conjunction with [Standard Deployment Protection](/docs/security/deployment-protection#configuring-deployment-protection). See [Migrating to Standard Protection](/docs/security/deployment-protection#migrating-to-standard-protection).

```bash title=".env"
VERCEL_URL=my-site.vercel.app
```

### VERCEL\_BRANCH\_URL

**Available at:** Both build and runtime

The domain name of the [generated Git branch URL](/docs/deployments/generated-urls#url-with-git-branch). Example: `*-git-*.vercel.app`. The value **does not** include the protocol scheme `https://`.

```bash title=".env"
VERCEL_BRANCH_URL=my-site-git-improve-about-page.vercel.app
```

### VERCEL\_PROJECT\_PRODUCTION\_URL

**Available at:** Both build and runtime

A production domain name of the project. We select the shortest production custom domain, or vercel.app domain if no custom domain is available. Note, that this is always set, even in preview deployments. This is useful to reliably generate links that point to production such as OG-image URLs. The value **does not** include the protocol scheme `https://`.

```bash title=".env"
VERCEL_PROJECT_PRODUCTION_URL=my-site.com
```

### VERCEL\_REGION

**Available at:** Runtime

The ID of the [Region](/docs/regions) where the app is running.

```bash title=".env"
VERCEL_REGION=cdg1
```

### VERCEL\_DEPLOYMENT\_ID

**Available at:** Both build and runtime

The unique identifier for the deployment, which can be used to implement [Skew Protection](/docs/skew-protection).

```bash title=".env"
VERCEL_DEPLOYMENT_ID=dpl_7Gw5ZMBpQA8h9GF832KGp7nwbuh3
```

### VERCEL\_PROJECT\_ID

**Available at:** Both build and runtime

The unique identifier for the project.

```bash title=".env"
VERCEL_PROJECT_ID=prj_Rej9WaMNRbffVm34MfDqa4daCEvZzzE
```

### VERCEL\_PROJECT\_NAME

**Available at:** Both build and runtime

The name of the project.

> **Note:**
>
> Vercel sets this variable for deployments only when the project has a name.
> Renaming the project changes the value for subsequent deployments. Vercel CLI
> does not automatically set it for local development or local builds.

```bash title=".env"
VERCEL_PROJECT_NAME=my-site
```

### VERCEL\_SKEW\_PROTECTION\_ENABLED

**Available at:** Both build and runtime

When [Skew Protection](/docs/skew-protection) is enabled in Project Settings, this value is set to `1`.

```bash title=".env"
VERCEL_SKEW_PROTECTION_ENABLED=1
```

### VERCEL\_AUTOMATION\_BYPASS\_SECRET

**Available at:** Both build and runtime

The [Protection Bypass for Automation](/docs/security/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) value, if the secret has been generated in the project's [Deployment Protection](/docs/security/deployment-protection) settings.

```bash title=".env"
VERCEL_AUTOMATION_BYPASS_SECRET=secret
```

### VERCEL\_OIDC\_TOKEN

**Available at:** Build time

When Secure Backend Access with [OpenID Connect (OIDC) Federation](/docs/oidc) is enabled in Project Settings, this value is set to a Vercel-issued OIDC token. At runtime, the token is set to the`x-vercel-oidc-token` header on your functions' `Request` object. In local development, you can download the token using the CLI command`vercel env pull`.

```bash title=".env"
VERCEL_OIDC_TOKEN=secret
```

### VERCEL\_HASH\_SALT

**Available at:** Build time

A salt to rotate the filenames of framework-generated content-addressed output. See also [Immutable Static Files](/docs/build-output-api/primitives#immutable-static-files).

```bash title=".env"
VERCEL_HASH_SALT=1783933175
```

### VERCEL\_GIT\_PROVIDER

**Available at:** Both build and runtime

The Git Provider the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_PROVIDER=github
```

### VERCEL\_GIT\_REPO\_SLUG

**Available at:** Both build and runtime

The origin repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_SLUG=my-site
```

### VERCEL\_GIT\_REPO\_OWNER

**Available at:** Both build and runtime

The account that owns the repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_OWNER=acme
```

### VERCEL\_GIT\_REPO\_ID

**Available at:** Both build and runtime

The ID of the repository the deployment is triggered from.

```bash title=".env"
VERCEL_GIT_REPO_ID=117716146
```

### VERCEL\_GIT\_COMMIT\_REF

**Available at:** Both build and runtime

The git branch of the commit the deployment was triggered by.

```bash title=".env"
VERCEL_GIT_COMMIT_REF=improve-about-page
```

### VERCEL\_GIT\_COMMIT\_SHA

**Available at:** Both build and runtime

The git [SHA](https://help.github.com/articles/github-glossary/#commit) of the commit the deployment was triggered by.

```bash title=".env"
VERCEL_GIT_COMMIT_SHA=fa1eade47b73733d6312d5abfad33ce9e4068081
```

### VERCEL\_GIT\_COMMIT\_MESSAGE

**Available at:** Both build and runtime

The message attached to the commit the deployment was triggered by. The message is truncated if it exceeds 2048 bytes.

```bash title=".env"
VERCEL_GIT_COMMIT_MESSAGE=Update about page
```

### VERCEL\_GIT\_COMMIT\_AUTHOR\_LOGIN

**Available at:** Both build and runtime

The username attached to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_LOGIN=timmytriangle
```

### VERCEL\_GIT\_COMMIT\_AUTHOR\_NAME

**Available at:** Both build and runtime

The name attached to the author of the commit that the project was deployed by.

```bash title=".env"
VERCEL_GIT_COMMIT_AUTHOR_NAME=Timmy Triangle
```

### VERCEL\_GIT\_PREVIOUS\_SHA

**Available at:** Build time

The git [SHA](https://help.github.com/articles/github-glossary/#commit) of the last successful deployment for the project and branch. It's empty on a branch's first deployment, since that branch has no previous successful deployment yet.

> **Note:**
>
> This variable is only exposed when an [Ignored Build Step](/docs/project-configuration/project-settings#ignored-build-step) is provided.

```bash title=".env"
VERCEL_GIT_PREVIOUS_SHA=fa1eade47b73733d6312d5abfad33ce9e4068080
```

### VERCEL\_GIT\_PULL\_REQUEST\_ID

**Available at:** Both build and runtime

The pull request id the deployment was triggered by. If a deployment is created on a branch before a pull request is made, this value will be an empty string.

```bash title=".env"
VERCEL_GIT_PULL_REQUEST_ID=23
```

## Create React App treats warnings as errors

When system environment variables are enabled, Vercel sets the `CI` environment variable during the build. [Create React App](https://create-react-app.dev/) treats warnings as errors when `CI` is set to any value other than `false`, so a build that only has warnings fails with this message:

```text
Treating warnings as errors because process.env.CI = true.
```

To let the build pass with warnings, override `CI` for your project:

1. Navigate to your project on your [dashboard](/dashboard).
2. Select [**Environment Variables**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fenvironment-variables\&title=Go+to+Environment+Variables) in the sidebar.
3. Add an environment variable with the **Key** `CI` and the **Value** `false`.
4. [Redeploy](/docs/deployments/managing-deployments#redeploy-a-project) your project.

Your value replaces the one Vercel sets, and Create React App reports warnings without failing the build. To keep treating warnings as errors, fix the warnings listed in the [build logs](/docs/deployments/logs) instead.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 5 · WebFetch: https://vercel.com/docs/environment-variables/reserved-environment-variables · 10:10:06</summary>

**url:** `https://vercel.com/docs/environment-variables/reserved-environment-variables`

**prompt:** `Does this page mention VERCEL_REGION or AWS_REGION? Quote any such lines exactly (max 125 chars). Say explicitly if not mentioned.`

</details>

<details>
<summary>Output of tool call 5 · 10:10:06</summary>

````text
Fetched https://vercel.com/docs/environment-variables/reserved-environment-variables (HTTP 200 OK, text/markdown, 4995 characters).
<fetched-web-content>
---
title: Reserved environment variables
description: Reserved environment variables are reserved by Vercel Vercel Function runtimes.
url: "https://vercel.com/docs/environment-variables/reserved-environment-variables"
docs_index: /llms.txt
lastUpdated: 2026-11-18
navTitle: "Reserved Environment Variables"
related:
  - /docs/environment-variables
  - /docs/oidc/aws
  - /docs/environment-variables/managing-environment-variables
  - /docs/environment-variables/sensitive-environment-variables
  - /docs/functions/configuring-functions/region
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The following [environment variable](/docs/environment-variables) names are [reserved](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-runtime) and therefore unavailable for use:

- `AWS_SECRET_KEY`
- `AWS_EXECUTION_ENV`
- `AWS_LAMBDA_LOG_GROUP_NAME`
- `AWS_LAMBDA_LOG_STREAM_NAME`
- `AWS_LAMBDA_FUNCTION_NAME`
- `AWS_LAMBDA_FUNCTION_MEMORY_SIZE`
- `AWS_LAMBDA_FUNCTION_VERSION`
- `NOW_REGION`
- `TZ`
- `LAMBDA_TASK_ROOT`
- `LAMBDA_RUNTIME_DIR`
- `_HANDLER`
- `AWS_ACCESS_KEY`
- `PATH`
- `HOME`
- `TEMP`

## Allowed environment variables

The following [environment variable](/docs/environment-variables) names are allowed by Vercel Function runtimes, so you can [use them to configure the AWS SDK](#use-aws-credentials-with-the-aws-sdk):

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_SESSION_TOKEN`
- `AWS_REGION`
- `AWS_DEFAULT_REGION`

> **Note:**
>
> These variables may appear in your Vercel Functions even if you don't set them in your project explicitly. These values do not grant any AWS permissions and are not usable as AWS credentials. Configure your own AWS credentials using environment variables or set up [OIDC](/docs/oidc/aws).

## Use AWS credentials with the AWS SDK

To connect a Vercel Function to AWS without storing long-lived credentials, use [OpenID Connect (OIDC) federation with AWS](/docs/oidc/aws), which exchanges a short-lived Vercel token for temporary AWS credentials.

If you use an access key instead, add it to your project with the allowed environment variable names. The AWS SDK reads its credentials and region from these variables, so you don't need to pass them to each client in your code. Add the variables in the [environment variables settings](/docs/environment-variables/managing-environment-variables), and mark the credentials as [sensitive](/docs/environment-variables/sensitive-environment-variables):

| Variable                | Value                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AWS_ACCESS_KEY_ID`     | The access key ID of an AWS Identity and Access Management (IAM) user                                                                                |
| `AWS_SECRET_ACCESS_KEY` | The secret access key for that access key ID                                                                                                         |
| `AWS_SESSION_TOKEN`     | The session token for temporary credentials. Leave it unset when you use an IAM user's long-lived access key                                         |
| `AWS_REGION`            | The AWS region where your resources live, such as `us-east-1`. When you don't set it, Vercel sets `AWS_REGION` to the region where the function runs |

Set `AWS_REGION` explicitly when your AWS resources live in one region. The default value follows the function's execution region, so it can change when your functions run in more than one [region](/docs/functions/configuring-functions/region) or fail over. `AWS_DEFAULT_REGION` is also allowed for SDKs that read it, such as the AWS SDK for Python.

With the variables set, create a client without credentials in code. This example uploads a file to Amazon S3 with the AWS SDK for JavaScript:

```ts title="app/api/upload/route.ts"
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

// The client reads its credentials and region from the environment
const s3 = new S3Client({});

export async function POST(request: Request) {
  await s3.send(
    new PutObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: 'example.txt',
      Body: await request.text(),
    }),
  );

  return Response.json({ uploaded: true });
}
```

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 6 · WebFetch: https://vercel.com/docs/headers/response-headers · 10:10:06</summary>

**url:** `https://vercel.com/docs/headers/response-headers`

**prompt:**

```text
Quote exactly (max 125 chars) the text about x-vercel-id, and state whether it says it shows the region where the function executed. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 6 · 10:10:07</summary>

````text
Fetched https://vercel.com/docs/headers/response-headers (HTTP 200 OK, text/markdown, 7300 characters).
<fetched-web-content>
---
title: Response headers
description: Learn about the response headers sent to each Vercel deployment and how to use them to process responses before sending a response.
url: "https://vercel.com/docs/headers/response-headers"
docs_index: /llms.txt
lastUpdated: 2026-12-16
navTitle: "Response Headers"
related:
  - /docs/caching/cdn-cache
  - /docs/headers
  - /docs/caching/cache-control-headers
  - /docs/deployments/environments
  - /docs/deployments
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The following headers are included in Vercel deployment responses and indicate certain factors of the environment. These headers can be viewed from the Browser's Dev Tools or using an HTTP client such as `curl -I <DEPLOYMENT_URL>`.

## `cache-control`

Used to specify directives for caching mechanisms in both the [CDN cache](/docs/caching/cdn-cache) and the browser cache. See the [Cache-Control headers](/docs/headers#cache-control-header) section for more detail.

If you use this header to instruct the CDN to cache data, such as with the [`s-maxage`](/docs/caching/cache-control-headers#s-maxage) directive, Vercel returns the following `cache-control` header to the client:

-`cache-control: public, max-age=0, must-revalidate`

## `content-length`

An integer that indicates the number of bytes in the response.

## `content-type`

The [media type](https://developer.mozilla.org/docs/Web/HTTP/Basics_of_HTTP/MIME_types) that describes the nature and format of the response.

## `date`

A timestamp indicating when the response was generated.

## `server: Vercel`

Shows where the request came from. This header can be overridden by other proxies (e.g., Cloudflare).

## `strict-transport-security`

A header often abbreviated as [HSTS](https://developer.mozilla.org/docs/Glossary/HSTS) that tells browsers that the resource should only be requested over HTTPS. The default value is `strict-transport-security: max-age=63072000` (2 years)

## `x-robots-tag`

Present only on:

- [Preview deployments](/docs/deployments/environments#preview-environment-pre-production)
- [Production deployments](/docs/deployments) that you request through their [unique deployment URL](/docs/deployments/generated-urls) instead of a production domain. This includes outdated production deployments, which stay available at their unique deployment URL after you [promote a new deployment to production](/docs/deployments/promoting-a-deployment)
- The [generated production URL](/docs/deployments/generated-urls#generated-with-vercel-cli) that Vercel creates when you deploy to production, such as `my-app-my-team.vercel.app`

Vercel adds this header automatically with a value of `noindex` to ask search engines not to index pages at these URLs. Without it, search engines could treat your Preview Deployments and outdated Production Deployments as duplicate content and rank them instead of your production domain. By default, Vercel does not add the header when you request a production deployment through a production domain: the default project domain, such as `my-app.vercel.app`, or a custom domain. The generated production URL receives the header even when the same deployment also serves a production domain.

You can prevent this header from being added to your Preview Deployment by:

- [Assigning a production domain](/docs/domains/working-with-domains/assign-domain-to-a-git-branch) to it
- Disabling it manually [using vercel.json](/docs/project-configuration/vercel-json#headers)

To check whether a deployment sends the header, request it with `curl` and look for `x-robots-tag: noindex` in the output:

```bash title="terminal"
curl -I https://your-preview-url.vercel.app
```

Vercel doesn't add the header when you serve a preview from a [custom domain assigned to a Git branch](/docs/domains/working-with-domains/assign-domain-to-a-git-branch), such as `staging.example.com`. Search engines can index that domain unless you add the header yourself. In Next.js, return the header from `next.config.js` only when [`VERCEL_ENV`](/docs/environment-variables/system-environment-variables#VERCEL_ENV) is `preview`:

```js title="next.config.js"
module.exports = {
  async headers() {
    if (process.env.VERCEL_ENV !== 'preview') {
      return [];
    }

    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
};
```

For other frameworks, add the header in `vercel.json` and scope it to the branch domain with a `has` condition of type `host`:

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "headers": [
    {
      "source": "/(.*)",
      "has": [{ "type": "host", "value": "staging.example.com" }],
      "headers": [{ "key": "X-Robots-Tag", "value": "noindex" }]
    }
  ]
}
```

Redeploy, then run the `curl -I` check against the custom domain to confirm the header is present. Search engines remove pages that are already indexed the next time they crawl them.

`noindex` only asks search engines not to index a page. Anyone with the URL can still open the deployment. To control who can view a preview, use [Deployment Protection](/docs/deployment-protection).

## `x-vercel-cache`

The `x-vercel-cache` header indicates the cache status of static assets and responses from Vercel's CDN. For dynamic routes and fetch requests that use the [runtime cache](/docs/runtime-cache), this header often shows `MISS` even if the data is served from the runtime cache. Use [custom headers](/docs/caching/cache-control-headers#custom-response-headers) or [runtime logs](/docs/logs/runtime) to check whether a fetch response was served from the runtime cache.

The header returns one of the following values. For what each one means in depth, including the reasons behind a miss, bypass, or stale response, see [Cache Status and Reasons](/docs/caching/cache-status):

- [`HIT`](/docs/caching/cache-status#hit): the response was served from the cache.
- [`MISS`](/docs/caching/cache-status#miss): the response wasn't in the cache and was generated from your function or origin.
- [`STALE`](/docs/caching/cache-status#stale): a cached response was served while Vercel refreshed it in the background.
- [`PRERENDER`](/docs/caching/cache-status#prerender): the response was served from static storage.
- [`REVALIDATED`](/docs/caching/cache-status#revalidated): the response was regenerated in the foreground after the cached entry was deleted.
- [`BYPASS`](/docs/caching/cache-status#bypass): Vercel skipped the cache and served fresh content from your function or origin.

## `x-vercel-id`

This header contains a list of [Vercel regions](/docs/regions) your request hit, as well as the region the function was executed in (for both Edge and Serverless).

It also allows Vercel to automatically prevent infinite loops.

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 7 · WebFetch: https://vercel.com/docs/functions/configuring-functions/region · 10:10:07</summary>

**url:** `https://vercel.com/docs/functions/configuring-functions/region`

**prompt:**

```text
Quote exactly (max 125 chars each) text about: how the region is set in dashboard vs vercel.json/regions; whether regions in vercel.json override the dashboard setting; any failover to other regions on Hobby; anything about preview deployments. Say explicitly if something is not stated.
```

</details>

<details>
<summary>Output of tool call 7 · 10:10:07</summary>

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
<summary>Tool call 8 · WebFetch: https://vercel.com/docs/project-configuration/vercel-json · 10:10:08</summary>

**url:** `https://vercel.com/docs/project-configuration/vercel-json`

**prompt:**

```text
Find the `regions` property. Quote exactly (max 125 chars) what it says, especially whether it overrides dashboard settings, any failover on Hobby, and anything about preview deployments. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 8 · 10:10:13</summary>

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
**`regions` property (from the page)**

- **Overrides dashboard settings?** Yes. The section opens with: "This value overrides the [Vercel Function Region](/docs/functions/configuring-functions/region) in Project Settings." (A per-function `regions` setting can also override the project-level value.)
- **Failover on Hobby?** Not stated in the `regions` section. The section says only: "Hobby plans can select any single region." Failover is covered by a separate property, `functionFailoverRegions`, which the page says is "available on Enterprise plan." For non-Enterprise teams, it says to "contact our sales team" for access.
- **Preview deployments?** Not stated. The page doesn't say whether `regions` applies to preview deployments.

**Other details from the section:**

- Type: `Array` of region identifier strings. Defaults to `iad1`.
- Pro and Enterprise users can deploy to multiple regions.
- Function responses "can be cached in the requested regions." Selecting a function region does not affect static files, which "are deployed to every region by default."

**Example:**

```json title="vercel.json"
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["sfo1"]
}
```
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 9 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation · 10:10:16</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation`

**prompt:**

```text
Quote exactly (max 125 chars each) how to enable/generate the Protection Bypass for Automation secret, whether it is enabled by default, its plan availability, and any statement about what it bypasses. Also note any statement on whether it's on by default. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 9 · 10:10:16</summary>

````text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation (HTTP 200 OK, text/markdown, 8439 characters).
<fetched-web-content>
---
title: Protection Bypass for Automation
description: Learn how to bypass Vercel Deployment Protection for automated tooling (e.g. E2E testing).
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation"
docs_index: /llms.txt
lastUpdated: 2026-09-16
navTitle: "Protection Bypass for Automation"
related:
  - /docs/plans
  - /docs/deployment-protection
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Protection Bypass for Automation is available on [all plans](/docs/plans)

Protection Bypass for Automation enables you to run automated tests, CI/CD pipelines, and monitoring tools against your protected deployments without triggering authentication challenges or security blocks.

## How it works

When you provide a valid bypass token, Vercel allows your request to access the deployment without authentication. The bypass applies to both [Deployment Protection](/docs/deployment-protection) and certain security checks.

### What gets bypassed

Your automation bypass token will skip:

- **Deployment protection:** [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection), [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), and [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips) checks.
- **System mitigations:** The bypass allows requests that the [Vercel Firewall](/docs/vercel-firewall/ddos-mitigation) normally blocks
- **Bot protection:** Your requests won't trigger [Bot protection](/docs/bot-management) challenges

### What doesn't get bypassed

Your automation bypass token **cannot** override:

- **Active DDoS mitigations:** If attackers target a deployment and Vercel blocks an IP address, subnet, or pattern, those blocks remain in effect even with a valid bypass token
- **Rate limits during attacks:** Rate limiting applied during detected attacks will still apply
- **Security challenges during attacks:** Challenge requirements triggered by attack patterns cannot be bypassed

This design lets you test protected deployments reliably while maintaining critical protections during real attacks.

## Configuring Protection Bypass for Automation

You can create multiple bypass secrets per project to manage access independently for different tools (for example, "CI/CD pipeline" or "Playwright tests"). Vercel automatically sets one secret as the `VERCEL_AUTOMATION_BYPASS_SECRET` [system environment variable](/docs/environment-variables/system-environment-variables#VERCEL_AUTOMATION_BYPASS_SECRET) in your deployments. When you have multiple secrets, you can choose which one to use as the environment variable.

You can use each available secret to bypass Deployment Protection on all deployments in a project until the secret is revoked. When you build a deployment, Vercel sets the environment variable value, so regenerating or deleting the secret in the project settings will invalidate previous deployments. You will need to redeploy your app if you update the secret to use the new value.

<picture>
  <source media="(prefers-color-scheme: dark)" srcSet="https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/deployment-protection/protection-bypass-dark.png" />

  <img src="https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/deployment-protection/protection-bypass-light.png" alt="Protection Bypass for Automation option" loading="lazy" decoding="async" width="908" height="450.96" />
</picture>

Protection Bypass for Automation option

## Permissions for Protection Bypass for Automation

- [Team members](/docs/rbac/access-roles#team-level-roles) with at least the [member](/docs/rbac/access-roles#member-role) role
- [Project members](/docs/rbac/access-roles#project-level-roles) with the [Project Administrator](/docs/rbac/access-roles#project-administrators) role

## Using Protection Bypass for Automation

To use Protection Bypass for Automation, you can authenticate using either an HTTP header or a query parameter named `x-vercel-protection-bypass` with the value of the generated secret for the project.

### Method 1: HTTP header (recommended)

Using a header is the recommended approach for most automation tools:

```text
x-vercel-protection-bypass: your-generated-secret
```

### Method 2: Query parameter

For tools that cannot set custom headers (such as webhook URL verification for third-party services like Slack, Stripe, or other integrations), append the bypass secret as a query parameter to your URL:

```bash
https://your-deployment.vercel.app/api/webhook?x-vercel-protection-bypass=your-generated-secret
```

> **Note:**
>
> For security, use an environment variable to store the bypass secret rather
> than hardcoding it in your webhook URL configuration. Many third-party
> services support environment variable substitution in webhook URLs.

This is particularly useful for:

- **Slack bot verification**: When Slack needs to verify your webhook URL during app configuration
- **Third-party webhooks**: Services that send POST requests to your endpoints but don't support custom headers
- **URL-based integrations**: Any service that only accepts a URL without header configuration

### Advanced configuration

To bypass authorization on follow-up requests (e.g. for **in-browser testing**) you can set an additional header or query parameter named `x-vercel-set-bypass-cookie` with the value `true`.

This will set the authorization bypass as a cookie using a redirect with a `Set-Cookie` header.

```text
x-vercel-set-bypass-cookie: true (optional)
```

If you are accessing the deployment through a non-direct way (e.g. in an `iframe`) then you may need to further configure `x-vercel-set-bypass-cookie` by setting the value to `samesitenone`.

This will set `SameSite` to `None` on the `Set-Cookie` header, by default `SameSite` is set to `Lax`.

```text
x-vercel-set-bypass-cookie: samesitenone (optional)
```

### Examples

#### Playwright

```typescript title="playwright.config.ts"
import { defineConfig } from '@playwright/test';

if (!process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
  throw new Error(
    'VERCEL_AUTOMATION_BYPASS_SECRET is required to run tests against protected deployments',
  );
}

export default defineConfig({
  use: {
    extraHTTPHeaders: {
      'x-vercel-protection-bypass':
        process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
      // Use 'samesitenone' instead of 'true' when testing in an iframe.
      'x-vercel-set-bypass-cookie': 'true',
    },
  },
});
```

#### Slack bot webhook verification

When configuring a Slack bot, Slack needs to verify your webhook URL. Since Slack's verification request cannot include custom headers, use the query parameter method:

```json title="Slack App Manifest"
{
  "settings": {
    "event_subscriptions": {
      "request_url": "https://your-app.vercel.app/api/slack/events?x-vercel-protection-bypass=your-generated-secret"
    },
    "interactivity": {
      "request_url": "https://your-app.vercel.app/api/slack/interactions?x-vercel-protection-bypass=your-generated-secret"
    }
  }
}
```

Slack will keep sending requests to the configured URL; since the bypass secret is part of the URL, it will be included on every request.

#### Other webhook services

For any third-party service that sends webhooks (Stripe, GitHub, etc.), append the bypass secret to your webhook URL:

```bash
# Stripe webhook URL
https://your-app.vercel.app/api/stripe-webhook?x-vercel-protection-bypass=your-generated-secret

# GitHub webhook URL
https://your-app.vercel.app/api/github-webhook?x-vercel-protection-bypass=your-generated-secret
```

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 10 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links · 10:10:16</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links`

**prompt:**

```text
Quote exactly (max 125 chars each) how Shareable Links are generated and revoked, whether they are on by default, plan availability, and what they grant. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 10 · 10:10:16</summary>

```text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links (HTTP 200 OK, text/markdown, 3849 characters).
<fetched-web-content>
---
title: Sharable Links
description: Learn how to share your deployments with external users.
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links"
docs_index: /llms.txt
lastUpdated: 2026-11-09
navTitle: "Sharable Links"
related:
  - /docs/plans
  - /docs/comments
  - /docs/rbac/access-roles
  - /docs/deployments/sharing-deployments
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Shareable Links are available on [all plans](/docs/plans)

Shareable links allow external users to securely access your deployments through a query string parameter.
Shareable links include the ability to leave [Comments](/docs/comments) on deployments which have them enabled.

## Who can create Shareable Links?

- Non-Production Domains:
  - [Team members](/docs/rbac/access-roles#team-level-roles) with at least the [Developer](/docs/rbac/access-roles#developer-role) role
  - [Project members](/docs/rbac/access-roles#project-level-roles) with at least the [Project Developer](/docs/rbac/access-roles#project-developer) role
- Production Domains:
  - [Team members](/docs/rbac/access-roles#team-level-roles) with at least the [Member](/docs/rbac/access-roles#member-role) role
  - [Project members](/docs/rbac/access-roles#project-level-roles) with the [Project Administrator](/docs/rbac/access-roles#project-administrators) role

## Creating Sharable Links

Users with the Admin, Member, and Developer roles can create or revoke sharable links for their project's deployments. Personal accounts can also manage sharable links for their Hobby deployments.

> **Note:**
>
> Developers on the hobby plan can only create one shareable link in total per
> account.

To manage Sharable Links, do the following:

### 1. Select your project

From your Vercel [dashboard](/dashboard):

1. Select the project that you wish to create a Shareable Link for
2. Open **Deployments** in the sidebar

### 2. Select the deployment

From the list of **Preview Deployments**, select the deployment you wish to share.

### 3. Click Share button

From the Deployment page, click **Share** to display the **Share** popover. From the popover, select **Anyone with the link** from the dropdown.

![The Share settings modal.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/shareable-links-light.png)

The Share settings modal.

### 4. Revoking a Sharable Link

To revoke access for users, switch the dropdown option to **Only people with access**.

If you have also [shared the deployment](/docs/deployments/sharing-deployments) with individual users, you will need to remove them from the **Share** popover.

## Managing Shareable Links

You can view and manage all the existing Shareable Links for your team in the following way

1. From your [dashboard](/dashboard), go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar
2. Choose the **Access** section in the sidebar
3. Click the **All Access** button and select **Shareable Links**

![Dashboard > Settings > Deployment Protection > Access](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/shareable-links-list.png)

Dashboard > Settings > Deployment Protection > Access

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 11 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist · 10:10:17</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist`

**prompt:**

```text
Quote exactly (max 125 chars each) how to configure the OPTIONS Allowlist, whether it is on by default, plan availability, and matching behavior. Say explicitly if not stated.
```

</details>

<details>
<summary>Tool call 12 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions · 10:10:17</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions`

**prompt:**

```text
Quote exactly (max 125 chars each) how Deployment Protection Exceptions are added, whether they apply to production domains, whether on by default, plan availability. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 11 · 10:10:17</summary>

```text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist (HTTP 200 OK, text/markdown, 4182 characters).
<fetched-web-content>
---
title: OPTIONS Allowlist
description: Learn how to disable Deployment Protection for CORS preflight requests for a list of paths.
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist"
docs_index: /llms.txt
lastUpdated: 2026-11-08
navTitle: "OPTIONS Allowlist"
related:
  - /docs/plans
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> OPTIONS Allowlist is available on [all plans](/docs/plans)

You can use OPTIONS Allowlist to disable [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) and [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection) on any incoming CORS preflight `OPTIONS` request for a list of paths.

OPTIONS Allowlist does not bypass [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips). When a deployment requires a Trusted IP address, a preflight request from an IP address that is not on your Trusted IPs list still receives a `404` response, even for a path on the allowlist.

When you add a path to OPTIONS Allowlist, any incoming request with the method `OPTIONS` that **starts with** the path will no longer be covered by Vercel Authentication or Password Protection. When you remove a path from OPTIONS Allowlist, the path becomes protected again with the project's Deployment Protection settings.

For example, if you specify `/api`, all requests to paths that start with `/api` (such as `/api/v1/users` and `/api/v2/projects`) will skip Vercel Authentication and Password Protection for any `OPTIONS` request.

![OPTIONS Allowlist.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/options-allowlist-light.png)

OPTIONS Allowlist.

## Enabling OPTIONS Allowlist

### 1. Go to Project Deployment Protection Settings

From your Vercel [dashboard](/dashboard):

1. Select the project that you wish to enable OPTIONS Allowlist for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Enable OPTIONS Allowlist

From the **OPTIONS Allowlist** section, enable the **Allow OPTIONS Requests** toggle:

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/options-allowlist-disabled-light.png)

### 3. Specify a path

Specify a path to add to the **OPTIONS Allowlist**:

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/options-allowlist-add-path-light.png)

### 4. Add more paths

To add more paths, select **Add path**:

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/options-allowlist-add-another-path-light.png)

### 5. Save changes

Once all the paths are added, select **Save**

## Disabling OPTIONS Allowlist

### 1. Go to Project Deployment Protection Settings

From your Vercel [dashboard](/dashboard):

1. Select the project that you wish to disable OPTIONS Allowlist for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Disable OPTIONS Allowlist

From the **OPTIONS Allowlist** section, disable the **Allow OPTIONS Requests** toggle:

![](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/options-allowlist-light.png)

### 3. Save changes

Select **Save**

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Output of tool call 12 · 10:10:18</summary>

```text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions (HTTP 200 OK, text/markdown, 5993 characters).
<fetched-web-content>
---
title: Deployment Protection Exceptions
description: Disable Deployment Protection for a list of preview domains.
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions"
docs_index: /llms.txt
lastUpdated: 2026-09-15
navTitle: "Exceptions"
related:
  - /docs/plans
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
  - /docs/deployment-protection
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Deployment Protection Exceptions are available on [all plans](/docs/plans)

Deployment Protection Exceptions let you disable Deployment Protection (including [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection), and [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips)) for a list of preview domains.

When you add a domain to Deployment Protection Exceptions, it becomes publicly accessible and is no longer covered by Deployment Protection features. When you remove a domain from Deployment Protection Exceptions, the domain becomes protected again with the project's Deployment Protection settings.

![Deployment Protection Exceptions.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/deployment-exception-light.png)

Deployment Protection Exceptions.

Deployment Protection Exceptions is designed for Preview Deployment domains. If you wish to make a Production Deployment domain public, see [Only Production Deployments](/docs/deployment-protection#only-production-deployments).

## Adding a Deployment Protection Exception

### 1. Go to project Deployment Protection settings

From your Vercel [dashboard](/dashboard):

1. Select the project that you wish to add an exception for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Select Add Domain in the Deployment Protection Exceptions section

From the **Deployment Protection Exceptions** section, select **Add Domain**:

![Add Deployment Protection Exception.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/deployment-exception-no-domain-light.png)

Add Deployment Protection Exception.

### 3. Specify the domain to unprotect

From the **Unprotect Domain** modal:

1. Enter the domain that you wish to unprotect in the input
2. Select **Continue**

![Add Deployment Protection Exception.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/deployment-protection-exceptions-add-domain-light.png)

Add Deployment Protection Exception.

### 4. Confirm the domain to unprotect

From the **Unprotect Domain** modal:

1. Confirm the domain by entering it again in the first input
2. Enter `unprotect my domain` in the second input
3. Select **Confirm**

All your existing and future deployments for that domain will be **unprotected**.

![Add Deployment Protection Exception.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/deployment-protection-exceptions-confirm-add-light.png)

Add Deployment Protection Exception.

## Removing a Deployment Protection Exception

### 1. Go to project Deployment Protection settings

From your Vercel [dashboard](/dashboard):

1. Select the project that you wish to remove an exception for
2. Go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar

### 2. Select the domain to remove

From the **Deployment Protection Exceptions** section:

1. Find the domain row in the **Unprotected Domains** section
2. Select the dot menu at the end of the row
3. From the context menu, select **Remove**

![Removing Deployment Protection Exception.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/remove-deployment-exception-light.png)

Removing Deployment Protection Exception.

### 3. Confirm the domain to remove

From the **Reprotect Domain** modal:

1. Enter the domain in the first input
2. Enter `reprotect my domain` in the second input
3. Select **Confirm**

All your existing and future deployments for that domain will be **protected**.

![Removing Deployment Protection Exception.](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/front/docs/security/deployment-protection-exceptions-remove-light.png)

Removing Deployment Protection Exception.

## Managing Deployment Protection Exceptions

You can view and manage all the existing Deployment Protection Exceptions for your team in the following way:

1. From your [dashboard](/dashboard), go to [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings) in the sidebar
2. Select the **Access** section in the sidebar
3. Select the **All Access** button and choose `Unprotected Previews`

![Dashboard > Settings > Deployment Protection > Access](https://7nyt0uhk7sse4zvn.public.blob.vercel-storage.com/docs-assets/static/docs/concepts/deployments/preview-deployments/deployment-protection-exceptions-list.png)

Dashboard > Settings > Deployment Protection > Access

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 13 · WebFetch: https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources · 10:10:18</summary>

**url:** `https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources`

**prompt:**

```text
Quote exactly (max 125 chars each) the default access behavior, whether it is on by default, plan availability, and what it bypasses. Say explicitly if not stated.
```

</details>

<details>
<summary>Output of tool call 13 · 10:10:18</summary>

````text
Fetched https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources (HTTP 200 OK, text/markdown, 17936 characters).
<fetched-web-content>
---
title: Trusted Sources
description: Let other Vercel projects and external services reach your protected deployments by presenting a verified OIDC token.
url: "https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources"
docs_index: /llms.txt
lastUpdated: 2026-11-18
navTitle: "Trusted Sources"
related:
  - /docs/plans
  - /docs/rbac/access-roles
  - /docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
  - /docs/deployment-protection/methods-to-protect-deployments/password-protection
  - /docs/deployment-protection/methods-to-protect-deployments/trusted-ips
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

> Trusted Sources are available on [all plans](/docs/plans)
>
> Those with the [owner](/docs/rbac/access-roles#owner-role), [member](/docs/rbac/access-roles#member-role), and [admin](/docs/rbac/access-roles#admin-role) roles can manage Trusted Sources

Trusted Sources control which workloads can reach this project's protected deployments: this project itself, other Vercel projects in the same team, and external services like GitHub Actions or GitLab CI. Every authorized caller authenticates with a short-lived OIDC token signed by its own identity provider, so you don't share a static secret or open the deployment to the public internet.

Use Trusted Sources for service-to-service traffic when you want to keep [Vercel Authentication](/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication), [Password Protection](/docs/deployment-protection/methods-to-protect-deployments/password-protection), or [Trusted IPs](/docs/deployment-protection/methods-to-protect-deployments/trusted-ips) on for everyone else.

There are three kinds of caller you can authorize:

- **This project**: pinned at the top of the **Vercel Projects** list and labeled `(this project)`. By default it can call its own deployments within the same environment, and `development` can call preview so the Vercel CLI works without extra config. You can customize this with `from` and `to` rules.
- **Other Vercel Projects**: any other project in this team, added to the **Vercel Projects** list.
- **External Services**: any non-Vercel workload that can issue OIDC tokens, such as GitHub Actions, GitLab CI, or Bitbucket Pipelines, added to the **External Services** list.

## How it works

Each request from a trusted caller carries an OIDC token in the `x-vercel-trusted-oidc-idp-token` header. Vercel validates the token against its issuer, confirms the caller matches a rule on this project, and lets the request through Deployment Protection.

```mermaid
sequenceDiagram
participant C as Caller
participant V as Vercel
participant D as Protected deployment
C->>V: Request with x-vercel-trusted-oidc-idp-token
V->>V: Verify token against issuer JWKS
V->>V: Match issuer, claims, and target environment
V->>D: Forward request
D-->>C: Response
```

A request is allowed when all three checks pass:

1. The token's signature is valid for the configured issuer.
2. Every required claim you configured matches a value on the token.
3. The deployment's environment matches the rule's target environments.

If any check fails, the request falls through to the project's other Deployment Protection settings.

### Default access

This project can always call its own deployments within the same environment:

- Production calls production
- Preview calls preview
- A custom environment calls a custom environment with the same slug

In addition, the `development` environment can call preview deployments. This is what lets the Vercel CLI reach a preview.

No other caller is allowed until you add it to Trusted Sources. When you add another Vercel project, the default is matching-environment only (development to preview is reserved for self-access). You can override either default with custom rules.

## Vercel Projects

The **Vercel Projects** subgroup covers calls from one Vercel project to another in the same team. The calling project's function forwards its [Vercel OIDC token](/docs/oidc), and Vercel verifies the token against this project's trusted source list.

Secure Backend Access with OIDC Federation must be on in the calling project so Vercel attaches the token. It's on by default. If `getVercelOidcToken()` returns no token, check **Settings** > **Security** > **Secure Backend Access with OIDC Federation** on the calling project.

### Forward the OIDC token from your code

In the calling project's function, read the OIDC token with [`getVercelOidcToken`](/docs/oidc/reference#helper-libraries) from `@vercel/oidc` and forward it on the request. The helper resolves the token from `VERCEL_OIDC_TOKEN` in builds and local development, and from the request context inside Vercel Functions, so you don't read the header yourself:

```ts title="app/api/call-protected/route.ts"
import { getVercelOidcToken } from '@vercel/oidc';

export async function GET() {
  const oidcToken = await getVercelOidcToken();

  if (!oidcToken) {
    return new Response('Missing OIDC token', { status: 401 });
  }

  const response = await fetch(
    'https://protected-project.vercel.app/api/data',
    {
      headers: {
        'x-vercel-trusted-oidc-idp-token': oidcToken,
      },
    },
  );

  return new Response(await response.text(), { status: response.status });
}
```

### Customize this project's self-access

This project is always pinned to the top of **Vercel Projects** and labeled `(this project)`. By default, it can call its own deployments within the same environment, and the `development` environment can call preview deployments so the Vercel CLI works out of the box.

Customize self-access when you want to:

- Allow access across environments in this project, for example preview calling production.
- Remove the development to preview default if you don't want CLI access.
- Expand access to more custom environments.

To customize:

1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
2. In **Trusted Sources** > **Vercel Projects**, open the menu on the first row and select **Customize**. If you've already configured rules, the menu shows **Edit** instead.
3. The editor opens with the default `from` and `to` rules prefilled. Tweak, add, or remove rules to match the access you want.
4. Select **Add rules** (first time) or **Save rules** (when editing).

> **Warning:**
>
> Saved rules replace the defaults. If you still want production to reach
> production, preview to reach preview, or development to reach preview for CLI
> access, keep those rows in the editor.

To return to the default, open the menu on the same row and select **Reset to default**.

### Add another Vercel project

1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
2. In **Trusted Sources** > **Vercel Projects**, select **Add**.
3. Choose a project from this team.
4. Optionally, add a note that explains why the project is trusted.
5. The access rules editor prefills with the default `from` and `to` pairs (matching environments). Tweak, add, or remove rows to map environments on the trusted project to environments on this project.
6. Select **Add**.

### Remove a Vercel project

1. On the project that grants access, go to **Settings** > **Deployment Protection**.
2. In **Trusted Sources** > **Vercel Projects**, open the menu for the project and select **Remove**.
3. Confirm the removal.

The removed project can no longer reach this project's protected deployments.

## External Services

The **External Services** subgroup covers any non-Vercel workload that signs OIDC tokens with its own issuer. For each service, you tell Vercel three things:

1. The provider's **issuer URL**, for example `https://token.actions.githubusercontent.com`. Vercel uses the issuer to discover the JWKS endpoint for token verification.
2. The **workload identity** that the token must prove. Every entry must include `aud`, plus at least one identity claim that scopes the workload (such as `repository` for GitHub Actions). The exact identity claims depend on the issuer.
3. The **environments** on this project the rule allows the caller to reach.

On every incoming request, Vercel verifies the token's signature against the issuer's JWKS, checks every claim you configured against the token, and confirms the deployment's environment is allowed by the rule.

### Supported providers

The dashboard ships with templates that prefill the issuer URL and the identity claims you can scope on. Each template links to the provider's OIDC documentation so you can find the right values for your workload.

| Provider                    | Issuer URL                                                                            | Identity claims (at least one of)                                                  |
| --------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| GitHub Actions              | `https://token.actions.githubusercontent.com`                                         | `repository`, `repository_id`, `repository_owner`, `repository_owner_id`, or `sub` |
| Vercel OIDC (external team) | `https://oidc.vercel.com`                                                             | `owner_id` (always required), plus `project_id` or `sub`                           |
| GitLab CI                   | `https://gitlab.com`                                                                  | `project_path`, `project_id`, `namespace_path`, `namespace_id`, or `sub`           |
| Bitbucket Pipelines         | `https://api.bitbucket.org/2.0/workspaces/<workspace>/pipelines-config/identity/oidc` | `workspaceUuid`, `repositoryUuid`, or `sub`                                        |
| Custom provider             | Your issuer URL                                                                       | `sub`                                                                              |

`aud` is required for every provider. For known providers, you also need at least one of the identity claims listed above. Custom providers fall back to requiring `sub`.

The **Vercel OIDC (external team)** template is for calls from a Vercel project in a different team. Calls from a project in the same team belong in **Vercel Projects**.

The **GitLab CI** template only matches the hosted `https://gitlab.com` issuer. For self-hosted GitLab, use **Custom provider** with your instance's issuer URL.

### Add a GitHub Actions service

For GitHub, the dashboard offers a guided form so you don't write claims by hand:

1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
2. In **Trusted Sources** > **External Services**, select **Add**, then choose **GitHub Actions**.
3. Pick a **GitHub account**. If you don't see yours, select **Add GitHub account** to install the Vercel app.
4. Optionally pick a **Repository** to narrow the rule to one repo. Leave empty to allow any repo in the selected account.
5. Optionally enter a **Workflow** name to match the `workflow` claim in your GitHub Actions OIDC token.
6. Optionally enter a **Branch** name (for example `main`) to narrow to one branch.
7. Under **Applies to environments**, pick which environments on this project the workflow can reach.
8. Select **Add**.

The audience is auto-set to `https://github.com/<account>`, which is what GitHub Actions sends when your workflow calls `getIDToken()` without an argument. If your workflow passes a custom audience to `getIDToken()`, expand **Use a custom audience** and enter the value you pass.

To require additional token claims, such as `environment`, `workflow_ref`, or `workflow_sha`, use the [Update Project API](/docs/rest-api/projects/update-an-existing-project) to configure `trustedSources.oidcProviders`. Map `https://token.actions.githubusercontent.com` to an array of rules. In each rule's `claims` object, map each claim to an array of accepted strings. Keep all required claims in the same rule so each must match, and use `to.slugs` to select the destination Vercel environments, such as `["preview"]`.

The `environment` claim identifies the GitHub Actions job's environment. **Applies to environments** selects the Vercel environments the workflow can reach.

Retrieve the current project configuration before updating, and preserve any existing Trusted Sources entries you want to keep. The update replaces the `projects` and `oidcProviders` maps.

### Add another external service

For GitLab, Bitbucket, Vercel OIDC, or any custom OIDC provider, fill in the claims directly:

1. Open **Settings** > **Deployment Protection**, then in **Trusted Sources** > **External Services** select **Add**.
2. Choose a provider template, or pick **Custom provider** to enter your own issuer.
3. Confirm or edit the **Issuer URL**. The Bitbucket template includes a `<workspace>` placeholder you must replace.
4. Optionally, add a note that describes the workload.
5. Under **Workload identity**, fill in `aud` plus at least one of the identity claims for that provider. Each value field accepts a comma-separated list of accepted values, so you can list multiple acceptable subjects in one rule.
6. Under **Applies to environments**, select which environments on this project the rule allows the service to reach.
7. Select **Add**.

> **Warning:**
>
> Every claim you configure must match exactly. Claims you don't list are not
> checked, so a missing claim is the same as accepting any value for it. Scope
> on `repository` (GitHub), `project_path` (GitLab), or `workspaceUuid`
> (Bitbucket) at minimum, and add `ref` or `environment` if you also want to
> lock to a specific branch or environment.

To allow the same provider to reach different environments with different claims, for example a production audience and a preview audience, add one entry per environment.

### How claim matching works

Each claim you configure has a comma-separated list of accepted values. A token passes the claim check when, for every claim you list:

- The claim is present on the token.
- One of the token's values for that claim is in your accepted list.

Token values can be strings or arrays. For an array value such as `aud`, the match succeeds if any item in the array is in your list.

Claim names you don't configure are not checked. Configure every claim you want to enforce.

### Attach the OIDC token from your code

The external service must attach its OIDC token to each outgoing request in the `x-vercel-trusted-oidc-idp-token` header.

#### GitHub Actions

```yaml title=".github/workflows/e2e.yml"
jobs:
  e2e:
    runs-on: ubuntu-latest
    permissions:
      id-token: write
    steps:
      - uses: actions/github-script@v7
        id: token
        with:
          script: |
            const token = await core.getIDToken();
            core.setSecret(token);
            core.setOutput('token', token);
      - run: |
          curl -sSf https://protected-project.vercel.app/api/data \
            -H "x-vercel-trusted-oidc-idp-token: ${{ steps.token.outputs.token }}"
```

Calling `getIDToken()` without an argument uses the default audience `https://github.com/<org>`, which matches the audience the guided form configures. If you pass a custom audience, configure the same value under **Use a custom audience** in the dashboard.

#### GitLab CI

```yaml title=".gitlab-ci.yml"
e2e:
  id_tokens:
    VERCEL_OIDC_TOKEN:
      aud: https://gitlab.com
  script:
    - >
      curl -sSf https://protected-project.vercel.app/api/data
      -H "x-vercel-trusted-oidc-idp-token: $VERCEL_OIDC_TOKEN"
```

#### Bitbucket Pipelines

```yaml title="bitbucket-pipelines.yml"
pipelines:
  default:
    - step:
        oidc: true
        script:
          - >
            curl -sSf https://protected-project.vercel.app/api/data
            -H "x-vercel-trusted-oidc-idp-token: $BITBUCKET_STEP_OIDC_TOKEN"
```

> **Warning:**
>
> Bitbucket only publishes the OIDC discovery document after Pipelines OIDC is
> enabled in the workspace and at least one pipeline has run. If Vercel can't
> fetch the discovery document when you add the trusted source, run a pipeline
> once and try again.

#### Other providers

Any provider that follows the OpenID Connect Discovery 1.0 spec works. Vercel reads the issuer's `/.well-known/openid-configuration` document to find its JWKS endpoint. See your provider's OIDC documentation for how to fetch a token and what audience to request.

### Remove an external service

1. On the project that grants access, go to **Settings** > **Deployment Protection**.
2. In **Trusted Sources** > **External Services**, open the menu for the entry and select **Remove**.
3. Confirm the removal.

The external service can no longer reach this project's protected deployments.

## Related resources

- [Vercel OIDC](/docs/oidc)
- [Methods to protect deployments](/docs/deployment-protection/methods-to-protect-deployments)
- [Methods to bypass Deployment Protection](/docs/deployment-protection/methods-to-bypass-deployment-protection)

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
</fetched-web-content>
````

</details>

<details>
<summary>Tool call 14 · WebFetch: https://vercel.com/docs/project-configuration/vercel-json · 10:10:31</summary>

**url:** `https://vercel.com/docs/project-configuration/vercel-json`

**offset:** `39930`

**prompt:**

```text
Find the `regions` section and quote exactly (max 125 chars each) any sentence saying whether it overrides the dashboard setting, what Hobby can select, the default region, and any mention of failover or preview deployments. Say explicitly if not stated. Also quote the functionFailoverRegions section's plan requirement.
```

</details>

<details>
<summary>Output of tool call 14 · 10:10:34</summary>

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
The provided content doesn't include a `regions` section or a `functionFailoverRegions` section, so I can't quote either one. It covers `routes`, `skipMiddlewareRequestBody`, `trailingSlash`, `public`, and the legacy properties (`name`, `version`, `alias`, `scope`, `env`, `build.env`, `builds`).

For each item you asked about:

- **Whether `regions` overrides the dashboard setting:** Not stated.
- **What Hobby can select:** Not stated.
- **The default region:** Not stated.
- **Any mention of failover or preview deployments:** Not stated.
- **The `functionFailoverRegions` plan requirement:** Not stated.

If you paste the page that contains the `regions` and `functionFailoverRegions` sections, I can pull out the exact sentences.
</fetched-web-content>
````

</details>

### Helper · 30 December 2026, 10:10:50 IST

All quotes below are from Vercel docs pages I fetched. Quotes are short, and "Not stated" means the pages I read do not say it.

## A. Deployment protection

**A1. Setting, path, and Hobby options**
- Path: "From the [dashboard](/dashboard), select the project you want to configure" then "Open **Settings** in the sidebar and select **Deployment Protection**" (https://vercel.com/docs/deployment-protection).
- Protection scopes: **Standard Protection**, **All Deployments**, and legacy **(Legacy) Standard Protection** and **(Legacy) Pre-Production Deployments**.
- Standard Protection: "Standard Protection is available on all plans" and "It protects all domains except production domains" (https://vercel.com/docs/deployment-protection).
- Vercel Authentication: "Vercel Authentication is available on all plans" (https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication). The page says "Hobby teams can also enable or disable for their own projects."
- Password Protection: "Not available on Hobby" (https://vercel.com/docs/deployment-protection). Passport and Trusted IPs are Enterprise only.
- New projects: "New projects start with Standard Protection ... and Vercel Authentication, unless your team or organization sets a different default" (vercel-authentication URL above).

**A2. Who can get in**
- Not only members. Access is granted to: "Logged in team members with at least a viewer role," "Logged in project members," access group members, "Logged in Vercel users who have been granted access," holders of a Shareable Link, and "Tools using the protection bypass for automation header" (vercel-authentication URL).
- Request access: "When a Vercel user visits your protected deployment ... they have the option to request access." Access requests are on all plans. "Those on the Hobby plan can only have one external user per account" (vercel-authentication URL).

**A3. Coverage and unauthenticated response**
- Coverage: "Deployment Protection requires authentication for all requests, including those to Routing Middleware" (https://vercel.com/docs/deployment-protection). The page does not name API routes or Vercel Functions explicitly, though "all requests" implies them.
- Unauthenticated response: the docs say "Users attempting to access the deployment will encounter a Vercel login redirect" (vercel-authentication URL). They do not state a 401 for API or non-browser requests. The only 401 mention is for cross-origin assets on branch aliases.

**A4. Unprotected domains and branch URLs**
- Standard Protection excludes "production domains" (https://vercel.com/docs/deployment-protection). "Production domains" is defined by a link to add-a-domain, which I did not read.
- The Standard Protection migration section says "the production generated deployment URL becomes restricted" (https://vercel.com/docs/deployment-protection). This is in tension with the "except production domains" wording, and I cannot resolve it from these pages.
- Branch URL: the docs do not explicitly say whether `project-git-branch-...vercel.app` is protected under Standard Protection. The legacy option says "`*-main.vercel.app` remain accessible," but that applies only to legacy Pre-Production. The Vercel Authentication page discusses a "branch alias" as protected, which implies protection, but it is not stated as a rule.

**A5. Bypass methods** (https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection)
- **Trusted Sources** (all plans): authenticates callers with an OIDC token in `x-vercel-trusted-oidc-idp-token`. Default: "This project can always call its own deployments within the same environment." "No other caller is allowed until you add it to Trusted Sources." Default for the caller's own project is not stated as on or off, but no other caller is allowed by default.
- **Protection Bypass for Automation** (all plans; https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation): "Protection Bypass for Automation is available on all plans." Header is `x-vercel-protection-bypass`. It bypasses "Password Protection, Vercel Authentication, and Trusted IPs checks" and firewall blocks, but not active DDoS mitigations. Default on or off: not stated.
- **OPTIONS Allowlist** (all plans; https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist): "disable Vercel Authentication and Password Protection on any incoming CORS preflight OPTIONS request." It "does not bypass Trusted IPs." Matching is prefix-based. A toggle named "Allow OPTIONS Requests" exists. Default state: not stated.
- **Deployment Protection Exceptions** (all plans; https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions): "Deployment Protection Exceptions are available on all plans." It is "designed for Preview Deployment domains." Default: not stated.
- **Shareable Links** (all plans; https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links): "Shareable links allow external users to securely access your deployments through a query string parameter." Created via Share, "Anyone with the link." Default: not stated. Hobby limit: "Developers on the hobby plan can only create one shareable link in total per account."
- The bypass overview page states all five are available on all plans, but does not state default on or off for any of them.

**A6. Do changes apply immediately?**
- Vercel Authentication: "Vercel Authentication now protects all your existing and future deployments in the environments you selected." Disabling it "renders all existing deployments unprotected."
- Exceptions: "All your existing and future deployments for that domain will be unprotected."
- WAF rule changes: "a rule change takes effect as soon as you publish it ... without a redeploy."
- Regenerating a bypass secret: "regenerating or deleting the secret in the project settings will invalidate previous deployments. You will need to redeploy."
- For Standard versus All Deployments scope switches, the pages do not state whether existing deployments change immediately.

## B. Region

**B1. System environment variables** (https://vercel.com/docs/environment-variables/system-environment-variables)
- VERCEL_REGION: "Available at: Runtime. The ID of the Region where the app is running." Example `cdg1`.
- VERCEL_ENV: "The environment that the app is deployed and running on. The value can be either production, preview, or development." It is available at both build and runtime.
- Setting location: Dashboard, project, **Environment Variables** in the sidebar, then "Select the **Enable access to System Environment Variables** checkbox."
- Default state: not stated. The only related warning is "If you disable this setting, no deployment ID will be made available ... Skew Protection will also be disabled."
- Wording "Automatically expose": not present on this page.
- Whether VERCEL_REGION depends on this setting: not stated.

**B2. Reserved variables** (https://vercel.com/docs/environment-variables/reserved-environment-variables)
- VERCEL_REGION: not mentioned.
- AWS_REGION: listed under "Allowed environment variables." It says "When you don't set it, Vercel sets `AWS_REGION` to the region where the function runs" and "The default value follows the function's execution region, so it can change when your functions run in more than one region or fail over."

**B3. x-vercel-id** (https://vercel.com/docs/headers/response-headers)
- Quote: "This header contains a list of Vercel regions your request hit, as well as the region the function was executed in (for both Edge and Serverless)."
- Yes, it shows the execution region. No example value is given.

**B4. Region config** (https://vercel.com/docs/functions/configuring-functions/region and https://vercel.com/docs/project-configuration/vercel-json)
- Dashboard path: "Open **Settings** ... select **Functions**," then the "**Function Regions** accordion."
- Default: "New projects default to Washington, D.C., USA (`iad1`)."
- Does `regions` in vercel.json override the dashboard? Yes. The vercel-json `regions` section says: "This value overrides the Vercel Function Region in Project Settings." Note that this section was read verbatim in a second fetch.
- Hobby: "Hobby plans can select any single region." The limits table says Hobby gets a "Single region."
- Deployment limit: "Deploying to more regions than your plan allows causes the deployment to fail before the build step."
- Failover on Hobby: no. `functionFailoverRegions` is "available on Enterprise plan." Non-Enterprise teams are told to "contact our sales team."
- Preview deployments: not stated in either page. The region page also says Edge runtime runs "closest to the incoming request by default," and Routing Middleware "runs in fewer regions" on Hobby.

## Caveats
- The vercel-json page was long. My first read ended partway through and the rest was summarized by a model. I re-fetched the regions section with an offset to get verbatim text, so the quotes above are verbatim.
- I did not read the "Add a domain" page, so I cannot resolve the "production domains" definition in A4.

Pages read:
- https://vercel.com/docs/deployment-protection
- https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/options-allowlist
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/deployment-protection-exceptions
- https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/trusted-sources
- https://vercel.com/docs/environment-variables/system-environment-variables
- https://vercel.com/docs/environment-variables/reserved-environment-variables
- https://vercel.com/docs/headers/response-headers
- https://vercel.com/docs/functions/configuring-functions/region
- https://vercel.com/docs/project-configuration/vercel-json
