# CIN Checker project setup, part 17

| | |
|---|---|
| Tool | Claude Code in VS Code, model `claude-opus-5-6` |
| Session ID | `3c759f69-3eb9-4efb-8191-9ae5bbc523eb` |
| This part | 30 December 2026, 21:24:42 IST to 30 December 2026, 21:45:59 IST |
| Contains | 1 user messages, 17 replies, 64 tool calls |

[All conversations](../README.md) · [Part 16](cin-checker-project-setup-part-16.md) · [Part 18](cin-checker-project-setup-part-18.md)

---

## User message 72 · 30 December 2026, 21:24:42 IST



<pasted_content id="54b1">
The initial Vercel Preview smoke test passed.

Commit: `f24b291`
Branch: `hosting-test`
Preview deployment: `https://cin-checker-git-hosting-test-first-byte3.vercel.app`

The following have already been verified:
- `/api/lookup` returned HTTP 200.
- Function ran in Mumbai (`bom1`) on Node.js 24.
- Reliance Industries lookup succeeded.
- Terra Nova Supply Services LLP lookup succeeded.
- Invalid CIN was rejected.
- Future-year warning displayed correctly.
- No API key was visible in the inspected invocation's Network details.

## Objective

Prepare and execute a controlled Preview test plan for the remaining failure scenarios.

### 1. First inspect the implementation and approved requirements

Read:
- `docs/requirements.md`
- `docs/architecture.md`
- `api/lookup.js`
- `src/register.js`
- `public/js/lookup.js`
- Relevant tests.

Identify the exact expected behaviour for each scenario before testing. Do not invent expected outcomes.

### 2. Test these scenarios on Preview

Use the existing Preview deployment. Test only with appropriate test identifiers and bounded requests.

**A. Identifier not found**
- Submit a correctly formatted identifier that is not present in the register.
- Confirm the result says not found without claiming that the company or LLP does not exist.
- Confirm decoded identifier details remain available.

**B. Repeated identifiers**
- Submit the same valid identifier more than once.
- Check the displayed results and whether the frontend avoids unnecessary duplicate lookups.
- Check the backend behaviour against the approved requirements.

**C. Request limits**
- Test the maximum allowed number of identifiers.
- Test more than the allowed number.
- Test an oversized request.
- Confirm the server rejects invalid requests safely and returns the expected response.

**D. Upstream failure**
- Inspect whether a safe, controlled way exists to test timeout or unavailable upstream responses.
- Do not deliberately overload data.gov.in or generate repeated real upstream requests.
- Prefer existing automated tests or controlled mocks for failure simulation.
- If Preview cannot safely simulate the failure, report it as not tested rather than pretending it passed.

**E. Rate limiting and duplicate requests**
- Inspect the implementation and current Vercel configuration.
- Determine which limits are enforced by the application and which require Vercel configuration.
- Do not generate high-volume traffic.
- Do not change Vercel settings.

### 3. Logs and secrets

After the Preview tests:
- Inspect `/api/lookup` Runtime Logs.
- Check statuses, duration and unexpected duplicate invocations.
- Check that no API key or authorization secret appears in inspected logs.
- Do not expose, copy or print any secret value.

### 4. Temporary endpoint review

Inspect `api/hosting-check.js` and its `vercel.json` configuration.

Do not remove it yet. Report:
- Why it exists.
- Whether it is still needed.
- Whether it should be removed before Production.
- Any tests or documentation that depend on it.

### 5. Final report

Provide a table with each scenario, test method, expected result, observed result and PASS / FAIL / NOT TESTED status.

Also report:
- Any bugs or release blockers.
- Which tests were real Preview tests and which were local mocked tests.
- Any recommended fixes.
- Complete Git status.
- Current branch and commit.

## Strict boundaries

- Do not edit code or documentation.
- Do not stage, commit, push, merge or deploy.
- Do not change Vercel settings or environment variables.
- Do not contact data.gov.in except for the minimal real lookups necessary for safe Preview testing.
- Do not expose the API key.
- Do not touch `main` or Production.
- Do not remove the temporary endpoint.

Stop after the report and wait for my approval.
</pasted_content id="54b1">


### Claude · 30 December 2026, 21:25:19 IST

I'll start with the approved rules, the code and the tests, so every expected result comes from them. The Preview needs a Vercel login, so I'll also check how I can reach it without changing any setting.

<details>
<summary>Tool call 859 · Skill: vercel:access-protected-vercel-deployment · 21:25:19</summary>

**skill:** `vercel:access-protected-vercel-deployment`

</details>

<details>
<summary>Output of tool call 859 · 21:25:20</summary>

```text
Launching skill: vercel:access-protected-vercel-deployment
```

</details>

<details>
<summary>Automatic message from Claude Code · 21:25:19</summary>

````text
Base directory for this skill: C:\Users\PRATHAM\.claude\plugins\cache\claude-plugins-official\vercel\0.56.0\skills\access-protected-vercel-deployment

# Access Protected Vercel Deployments

Use the caller's existing Vercel authentication. Do not disable Deployment Protection or ask for a long-lived bypass secret as the first solution.

## Choose the access path

### HTTP requests: use `vercel curl`

For response bodies, headers, health checks, and API calls, replace raw `curl` with `vercel curl` (`vc curl`). It accepts native curl options and uses Vercel authentication to access protected preview and production deployments.

```bash
vc curl https://my-app.vercel.app/api/health
vc curl https://app.example.com/api/health
vc curl my-app.vercel.app/api/users -X POST \
  -H "Content-Type: application/json" \
  --data '{"name":"Ada"}'
vc curl /api/health
```

The path-only form targets the linked project's production deployment. Pass a full URL when the exact deployment matters.

If authentication fails, check the local identity and project before changing protection settings:

```bash
vc whoami
```

Inspect `.vercel/project.json` to confirm the linked project and team. Run `vc link` only when the directory is not linked or is linked to the wrong project. Run `vc login` only when the CLI reports that no authenticated user is available.

### Browser automation: attach the development OIDC token as a header

Browser requests must include the short-lived local token as a request header:

```text
x-vercel-trusted-oidc-idp-token: <VERCEL_OIDC_TOKEN>
```

Use a browser tool that supports origin-scoped request headers. With `agent-browser`, inject development variables without printing or persisting the token:

```bash
vc env run -- sh -c \
  'test -n "$VERCEL_OIDC_TOKEN" && agent-browser open "$1" --headers "{\"x-vercel-trusted-oidc-idp-token\":\"$VERCEL_OIDC_TOKEN\"}"' \
  sh https://my-app.vercel.app
```

Then continue the normal browser workflow in the same session. For Playwright or another browser driver, set the same header in the browser context's extra HTTP headers before the first navigation.

If the local CLI version does not provide the token through `vc env run`, refresh local development credentials with:

```bash
vc env pull .env.local --yes
```

Load the file through the project's existing dotenv mechanism. Never print the token, paste its value into source code, or commit `.env.local`.

Use `x-vercel-trusted-oidc-idp-token` for Trusted Sources. Do not substitute `x-vercel-oidc-token`; that header carries an OIDC token into a Vercel Function and serves a different purpose.

## Trusted Sources rules

A local development token for a linked Vercel project can access that same project's Preview deployments by default. It does not automatically access protected Production deployments. For protected Production, the project's own Trusted Sources entry must allow `development` → `production`.

Do not ask the user to configure Trusted Sources for the normal same-project Preview case.

Configuration is needed when:

- the target is a protected Production deployment and the caller uses a local development token;
- the caller belongs to another Vercel project or team;
- the target project's self-access rules were customized; or
- the response is `TRUSTED_SOURCES_ENVIRONMENT_MISMATCH`.

In the target project, open **Settings → Deployment Protection → Trusted Sources**. Add or edit the caller and allow the required `from` → `to` environment pair. A local token has the `development` environment, so access to protected Production requires `development` → `production`.

Treat this as an access-control change: explain the exact rule required and obtain authorization before changing it. Do not broaden unrelated environment pairs.

## Diagnose the response

- A Vercel login, SSO, or Deployment Protection page means the request did not use an accepted authentication path.
- `TRUSTED_SOURCES_ENVIRONMENT_MISMATCH` means the token is valid but its caller environment is not allowed to reach the target environment.
- An application-generated `401` or `403` after Vercel protection is bypassed belongs to the application's own authentication and must be debugged separately.
- A deployment marked `"target": "production"` can still be protected. Do not assume production is public.

## Avoid

- Do not disable Deployment Protection to make automation pass.
- Do not send raw unauthenticated `curl` repeatedly after receiving the protection page.
- Do not start an interactive SSO browser login when `vc curl` or an origin-scoped OIDC header can authenticate the request.
- Do not expose `VERCEL_OIDC_TOKEN` in logs, screenshots, committed files, or user-facing output.

## Related skills

- General Vercel CLI usage: `⤳ skill: vercel-cli`
- End-to-end application verification: `⤳ skill: verification`

````

</details>

<details>
<summary>Tool call 860 · Bash: Record the starting state of the project before testing · 21:25:23</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && export GIT_OPTIONAL_LOCKS=0; S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/preview"; date '+%Y-%m-%d %H:%M:%S %z'; git status --short --branch 2>/dev/null; echo "HEAD $(git rev-parse --short HEAD), main $(git rev-parse --short main), origin/hosting-test $(git rev-parse --short origin/hosting-test), staged $(git diff --cached --name-only | wc -l)"; { git ls-files; git ls-files --others --exclude-standard; } | sort | xargs -d '\n' sha256sum > "$S/preview/before.sha"; { sha256sum .env; find .git -maxdepth 1 -type f -print0 | xargs -0 sha256sum; find .git/refs .git/logs -type f -print0 | xargs -0 sha256sum; } > "$S/preview/private-before.sha"; echo "fingerprints: $(wc -l < "$S/preview/before.sha") project files, $(wc -l < "$S/preview/private-before.sha") private files and Git records"; ls "$S/vercel-guide" 2>/dev/null | tr '\n' ' '
```

**description:** `Record the starting state of the project before testing`

</details>

<details>
<summary>Tool call 861 · Bash: Read the saved Vercel documentation about opening protected previews · 21:25:24</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/vercel-guide" 2>/dev/null && for f in cli_curl.md; do [ -f "$f" ] && { echo "=== $f ($(wc -l < "$f") lines)"; cat "$f" | cut -c1-600; }; done
```

**description:** `Read the saved Vercel documentation about opening protected previews`

</details>

<details>
<summary>Output of tool call 860 · 21:25:32</summary>

```text
2026-12-30 21:25:30 +0530
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
HEAD f24b291, main be87d0a, origin/hosting-test f24b291, staged 0
fingerprints: 35 project files, 19 private files and Git records
cli_curl.md functions_configuring-functions_region.md functions_limitations.md functions_runtimes_node-js_node-js-versions.md guide.md limits.md logs_runtime.md tracing_instrumentation.md vercel-firewall_vercel-waf_rate-limiting.md
```

</details>

<details>
<summary>Output of tool call 861 · 21:25:39</summary>

````text
=== cli_curl.md (320 lines)
---
title: vercel curl
description: Learn how to make HTTP requests to your Vercel deployments with automatic deployment protection bypass using the vercel curl CLI command.
url: "https://vercel.com/docs/cli/curl"
docs_index: /llms.txt
lastUpdated: 2026-11-09
navTitle: "vercel curl"
related:
  - /docs/deployment-protection
  - /docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation
  - /docs/cli
  - /docs/cli/global-options
  - /docs/cli/traces
install_vercel_plugin: npx plugins add vercel/vercel-plugin
search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
---

> For an index of all documentation, see [/llms.txt](/llms.txt).

The `vercel curl` command works like `curl`, but automatically handles deployment protection bypass tokens for you. When your project has [Deployment Protection](/docs/deployment-protection) enabled, this command lets you test protected deployments without manually managing bypass secrets.

The command runs the system `curl` command with the same arguments you provide, but adds an [`x-vercel-protection-bypass`](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation#using-protection-bypass-for-automation) header with a valid token. Use it to test API endpoints, check responses, or debug issues on protected deployments.

> **Note:**
>
> This command is available in Vercel CLI v48.8.0 and later. If you're using an older version, see [Updating Vercel CLI](/docs/cli#updating-vercel-cli).

## Usage

```bash title="terminal"
vercel curl <url|path>
```

Using the `vercel curl` command to make an HTTP request to a deployment.

The argument can be any of the following:

- A full URL, such as `https://my-app-abc123.vercel.app/api/hello`.
- A bare hostname, such as `my-app-abc123.vercel.app/api/hello`. The CLI adds `https://` automatically.
- An API path, with or without a leading slash, such as `/api/hello` or `api/hello`. Relative paths target the linked project's latest production deployment.

## Examples

### Basic request

Make a GET request to your production deployment:

```bash title="terminal"
vercel curl /api/hello
```

Making a GET request to the `/api/hello` endpoint on your production deployment.

### Request a protected deployment by URL

Pass a full URL to request a protected deployment directly. The CLI resolves the owning project from the URL to source the protection bypass token, so no linked project is required:

```bash title="terminal"
vercel curl https://my-app-abc123.vercel.app/api/hello
```

Requesting a protected deployment by its full URL.

### POST request with data

Pass curl flags directly to send a POST request with JSON data:

```bash title="terminal"
vercel curl /api/users -X POST -H "Content-Type: application/json" --data '{"name":"John"}'
```

Making a POST request with JSON data to create a new user. Any flag that is not a `vercel curl` option is passed through to `curl`.

When a curl flag collides with one of `vercel curl`'s own options, use the `--` separator and place the curl flag after it. For example, curl has its own `--json` flag, which also belongs to `vercel curl`, so pass curl's version after `--`:

```bash title="terminal"
vercel curl /api/users -- --json '{"name":"John"}'
```

Using the `--` separator so curl's own `--json` flag is passed through instead of being read as a `vercel curl` option.

Some short curl flags are also the short forms of Vercel CLI [global options](/docs/cli/global-options). For example, Vercel CLI reads `-d` as `--debug`, so use curl's long form `--data`, or place `-d` after `--`.

### Request specific deployment

Test a specific deployment by its URL:

```bash title="terminal"
vercel curl /api/status --deployment https://my-app-abc123.vercel.app
```

Making a request to a specific deployment instead of the production
deployment.

### Request a project from any directory

Name the team and the project to request a project that the current directory is not linked to:

```bash title="terminal"
vercel curl /api/status --scope my-team --project my-app
```

Making a request to the production deployment of a named project, without a link.

### Verbose output

Pass curl's `-v` flag directly to see detailed request information:

```bash title="terminal"
vercel curl /api/data -v
```

Using curl's `-v` flag for verbose output, which shows headers and connection details.

### Capture a request trace

Capture a session trace for the request and print the trace request ID:

```bash title="terminal"
vercel curl --trace /api/hello
```

Using the `--trace` option to capture a request trace.

After the request completes, the command prints a `vercel traces inspect` command you can run to inspect the trace. See [`vercel traces`](/docs/cli/traces) for details.

## How it works

When you run `vercel curl`:

1. The CLI finds your linked project, or the project that `--project` names
2. It gets the latest production deployment URL (or uses the deployment you specified)
3. It retrieves or generates a deployment protection bypass token
4. It runs the system `curl` command with the bypass token in the `x-vercel-protection-bypass` header

When you pass a full URL, a bare hostname, or the `--deployment` option, the CLI resolves the deployment's owning project to source the protection bypass token, so a linked project is not required.

The CLI selects the bypass token in the following priority order:

1. The `--protection-bypass` flag
2. The `VERCEL_AUTOMATION_BYPASS_SECRET` environment variable
3. An existing or newly created automation bypass token from the project's settings

With `--deployment`, the CLI creates a new token only when the deployment belongs to your linked project. Otherwise, it uses the project's existing token, so [create one manually](#failed-to-get-deployment-protection-bypass-token) if the project has none.

With `--project`, the CLI requests the named project in the selected team: its production domain, or its latest deployment when it has no production domain. It uses the project's existing token, and it creates a token only for the project linked to the current directory. If `VERCEL_AUTOMATION_BYPASS_SECRET` belongs to another project, the CLI doesn't send it and uses the project's own token. If the deployment is protected and the project has no token, the command sends no request and exits with code 1. It shows the command that creates a token, which a person must approve first: `vercel projec

Any flag you pass that is not one of `vercel curl`'s own options is passed through to the underlying `curl`, so you don't need the `--` separator for most curl flags. Place a curl flag after `--` when it has the same name as one of the following:

- A `vercel curl` option: `--deployment`, `--project`, `--protection-bypass`, `--yes`, `--trace`, `--json`, `--help`, or `--url`.
- The short form of a [global option](/docs/cli/global-options): `-d`, `-h`, `-A`, `-Q`, `-S`, `-t`, or `-T`.

Everything after `--` is passed to `curl`.

In Vercel CLI 65.12.0 and later, when the command sends a bypass token, curl doesn't follow redirects, even if you pass `-L`. This keeps the token from reaching another host. For the same reason, these versions don't support curl's `--next`, `--config`, or `-K` flags.

The command requires `curl` to be installed on your system.

## Unique options

These are options that only apply to the `vercel curl` command. When a curl flag collides with one of these option names, place it after the `--` separator so it is passed through to `curl`.

### Deployment

The `--deployment` option lets you specify a deployment ID or URL to request instead of using the production deployment.

```bash title="terminal"
vercel curl /api/hello --deployment https://my-app-abc123.vercel.app
```

Using the `--deployment` option to target a specific deployment.

### Project

The `--project` option names a project to request, by name or ID, in the selected team. Use it with `--scope` to request a project that the current directory isn't linked to. The command doesn't link the directory or create a project. You can't use `--project` with `--deployment` or a full URL. The option has no short form, because `-p` is a curl flag.

```bash title="terminal"
vercel curl /api/hello --scope my-team --project my-app
```

Using the `--project` option to request a named project without a link.

### Protection bypass

The `--protection-bypass` option lets you provide your own deployment protection bypass secret instead of automatically generating one. This is useful when you already have a bypass secret configured.

```bash title="terminal"
vercel curl /api/hello --protection-bypass your-secret-here
```

Using the `--protection-bypass` option with a manual secret.

You can also use the [`VERCEL_AUTOMATION_BYPASS_SECRET`](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation#using-protection-bypass-for-automation) environment variable:

```bash title="terminal"
export VERCEL_AUTOMATION_BYPASS_SECRET=your-secret-here
vercel curl /api/hello
```

Setting the bypass secret as an environment variable.

### Yes

The `--yes` option skips the confirmation prompt when linking is required. Use it in non-interactive environments like CI, or run [`vercel link`](/docs/cli/link) ahead of time to link your project and avoid the prompt entirely.

```bash title="terminal"
vercel curl /api/hello --yes
```

Skipping the link confirmation prompt with `--yes`.

### Trace

The `--trace` option captures a [request trace](/docs/cli/traces) for the request and prints the trace request ID once the response completes. When targeting a production deployment, the command prompts for confirmation unless `--yes` is set.

```bash title="terminal"
vercel curl --trace /api/hello
```

Using the `--trace` option to capture a request trace.

### JSON

The `--json` option only applies with `--trace`. Instead of streaming the response body to stdout, the command captures it and emits a JSON envelope with the response body and request ID:

```bash title="terminal"
vercel curl --trace --json /api/hello
```

```json title="stdout"
{
  "response": "...",
  "requestId": "abc-123"
}
```

Using the `--json` option with `--trace` to emit a JSON envelope.

## Troubleshooting

### curl command not found

Make sure `curl` is installed on your system:

```bash title="terminal"
# macOS (using Homebrew)
brew install curl

# Ubuntu/Debian
sudo apt-get install curl

# Windows (using Chocolatey)
choco install curl
```

Installing curl on different operating systems.

### No deployment URL found for the project

Make sure you're in a directory with a linked Vercel project and that the project has at least one deployment:

```bash title="terminal"
# Link your project
vercel link

# Deploy your project
vercel deploy
```

Linking your project and creating a deployment.

### Failed to get deployment protection bypass token

If automatic token creation fails, you can create a bypass secret manually in the Vercel Dashboard:

1. Go to your project's **Settings** → **Deployment Protection**
2. Find "Protection Bypass for Automation"
3. Click "Add Secret", then click "Add Bypass" to generate a new secret
4. Copy the generated secret
5. Use it with the `--protection-bypass` flag or [`VERCEL_AUTOMATION_BYPASS_SECRET`](/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation#using-protection-bypass-for-automation) environment variable

### No deployment found for ID

When using `--deployment`, verify that:

- The deployment ID or URL is correct
- The deployment belongs to a team that you can access. If you pass `--scope`, the deployment must belong to that team.
- The deployment hasn't been deleted

## Global Options

The following [global options](/docs/cli/global-options) can be passed when using the `vercel curl` command:

- [`--cwd`](/docs/cli/global-options#current-working-directory)
- [`--debug`](/docs/cli/global-options#debug)
- [`--global-config`](/docs/cli/global-options#global-config)
- [`--help`](/docs/cli/global-options#help)
- [`--local-config`](/docs/cli/global-options#local-config)
- [`--no-color`](/docs/cli/global-options#no-color)
- [`--no-retry`](/docs/cli/global-options#no-retry)
- [`--non-interactive`](/docs/cli/global-options#non-interactive)
- [`--scope`](/docs/cli/global-options#scope)
- [`--token`](/docs/cli/global-options#token)
- [`--version`](/docs/cli/global-options#version)

For more information on global options and their usage, refer to the [options section](/docs/cli/global-options).

## Related

- [Deployment Protection](/docs/deployment-protection)
- [vercel deploy](/docs/cli/deploy)
- [vercel inspect](/docs/cli/inspect)

---

For a semantic overview of all documentation, see [/sitemap.md](/sitemap.md)

For an index of all available documentation, see [/llms.txt](/llms.txt)

For agent-facing discovery, including API and MCP surfaces, see [/agents.md](/agents.md)
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

### Claude · 30 December 2026, 21:25:53 IST

Vercel documents a route that needs no settings change. Before using any sign-in, I'll re-read the exact wording of your earlier rules about Vercel access.

<details>
<summary>Tool call 862 · Bash: Find the developer's own earlier rules about Vercel access · 21:25:57</summary>

**command:**

```bash
T="C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"; cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-rules.mjs" <<'EOF'
// Prints the developer's own messages that set rules about Vercel access.
import fs from "node:fs"; import readline from "node:readline";
const rl = readline.createInterface({ input: fs.createReadStream(process.argv[2]) }); let n = 0;
for await (const line of rl) { n++; let o; try { o = JSON.parse(line); } catch { continue; }
  if (o.type !== "user" || o.isMeta || o.isCompactSummary) continue;
  const c = o.message?.content; const parts = typeof c === "string" ? [c] : (c ?? []).filter((p) => p.type === "text").map((p) => p.text);
  for (const t of parts) { if (/session is being continued|Base directory for this skill/.test(t)) continue;
    if (/whenever authentication|human confirmation|Vercel (CLI|plugin)|bypass|OIDC|protection/i.test(t)) console.log(`--- line ${n}, ${o.timestamp}\n${t.slice(0, 5000)}\n`); }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-rules.mjs" "$T"; echo "=== memory"; cat "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/memory/approval-gates.md"
```

**description:** `Find the developer's own earlier rules about Vercel access`

</details>

<details>
<summary>Tool call 863 · PowerShell: Read how the Preview is protected, without changing anything · 21:26:01</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"CLI " + ((vercel --version 2>$null) | Select-Object -Last 1)
$raw = vercel api "/v9/projects/cin-checker" --non-interactive 2>$null | Out-String
$p = $raw.Substring($raw.IndexOf('{')) | ConvertFrom-Json
"login needed for: " + $p.ssoProtection.deploymentType
"an automation bypass exists already: " + [bool]($p.protectionBypass -and @($p.protectionBypass.PSObject.Properties).Count -gt 0)
"trusted sources: " + ($p.trustedSources | ConvertTo-Json -Compress -Depth 6)
"oidc: " + ($p.oidcTokenConfig | ConvertTo-Json -Compress)
"settings last changed: " + [DateTimeOffset]::FromUnixTimeMilliseconds($p.updatedAt).ToOffset([TimeSpan]::FromMinutes(330)).ToString('dd MMM HH:mm:ss')
"fields that mention protection, oidc or trust: " + (($p.PSObject.Properties.Name | Where-Object { $_ -match 'protect|oidc|trust|bypass|firewall|security|log' }) -join ', ')
```

**description:** `Read how the Preview is protected, without changing anything`

**timeout:** `60000`

</details>

<details>
<summary>Output of tool call 862 · 21:26:01</summary>

```text
--- line 2492, 2026-12-29T16:08:16.214Z


<pasted_content id="54b1">
We have completed the inspection-only engineering review of CIN Checker.

I am now authorizing implementation of the approved changes.

IMPORTANT: Preserve the existing architecture. Make minimal, targeted modifications. Do not rewrite entire files or refactor unrelated functionality.

### DECISION 1 — Outdated results: OPTION B

When the user edits the textarea after checking:

- Keep previous results visible.
- Display a clear notice: "Your text has changed. Press Check to update these results."
- Make the notice accessible.
- Keep the notice visible regardless of filter selection.
- Previous results must be clearly identified as belonging to the previous submission.
- Remove the notice after a successful new check.

For Try an example:
- If the user cancels confirmation, preserve the existing input, results and notice.
- If accepted, replace the input and clear the previous results and notice.

Also ensure existing input errors disappear appropriately when the user starts correcting the input.

Do not unnecessarily reset internal state if the existing application already handles it safely.

### DECISION 2 — Keyboard focus

In public/styles.css:

- Remove the rule that explicitly suppresses the results-heading focus outline.
- Preserve the existing shared :focus-visible styling.
- Verify keyboard focus remains visible after checking.

### DECISION 3 — HTTP methods

In scripts/dev-server.js:

- Support GET and HEAD.
- Return 405 Method Not Allowed for all other methods.
- Include Allow: GET, HEAD.
- Ensure GET and HEAD return consistent response headers, including Content-Length.
- HEAD must not return a response body.
- Preserve existing MIME handling and error behaviour where appropriate.

### DECISION 4 — Symbolic-link security

Strengthen filesystem containment:

- Resolve the actual filesystem target using realpath().
- Resolve the public directory itself using realpath().
- Compare canonical paths consistently.
- Account for Windows path casing.
- Reject files whose real target lies outside public/.
- Preserve existing traversal protection.
- Handle missing files cleanly.
- Avoid unnecessary filesystem-security abstractions.

Do not overengineer protection against race conditions.

### DECISION 5 — 200% text enlargement

In public/styles.css:

- Fix the fixed 9rem grid column causing horizontal overflow.
- Apply the reviewed minmax(0, 9rem) solution where appropriate.
- Preserve normal desktop and mobile layout.
- Verify at 320px and 360px viewport widths with 200% text enlargement.

### DECISION 6 — Automated server tests

Create tests/dev-server.test.js.

Cover:
- GET serves expected content.
- HEAD returns equivalent headers without a body.
- POST, PUT and DELETE return 405.
- Allow header is correct.
- Plain directory traversal is rejected.
- Encoded and double-encoded traversal are rejected.
- Symbolic-link escape is rejected.
- Symbolic-link test is skipped gracefully when unsupported by the environment.

Ensure tests use a temporary directory and do not modify actual project files.

If necessary, make the smallest maintainable server adjustment to support isolated testing. An optional PORT setting is acceptable, but preserve localhost-only binding.

Include the new tests in npm test.

### TESTING REQUIREMENTS

After implementation:

1. Run all existing 205 automated tests.
2. Run the new server tests.
3. Verify no existing tests were removed or weakened.
4. Perform the targeted Chrome regression checks for the outdated-results notice, confirmation cancellation, focus visibility, error recovery and 200% text enlargement.
5. Verify server behaviour for GET, HEAD, POST, PUT and symbolic-link attempts.
6. Check git diff carefully.

### STRICT PROJECT CONSTRAINTS

- Do not modify identifiers.js validation rules.
- Do not modify results.js unless absolutely necessary.
- Do not change CIN/LLPIN validation behaviour.
- Do not change lookup limits or duplicate handling.
- Do not change existing imports or project structure.
- Do not stage, commit, push or deploy.

### FINAL REPORT

Provide:
1. Files modified and why.
2. Complete git diff.
3. Tests added and results.
4. Existing test count and new total.
5. Browser checks performed and results.
6. Any tests not performed.
7. Any remaining known issues.

Do not claim a browser check passed unless it was actually performed.

Stop after implementation and verification. Wait for explicit approval before committing.
</pasted_content id="54b1">


--- line 2646, 2026-12-29T16:26:42.265Z


<pasted_content id="54b1">
# CIN Checker — Final Stage 2 Adjustments, Verification and Commit

Stage 2 is approved, subject to the original final adjustments below and the additional fixes agreed during the subsequent engineering review.

Implement only these changes. Preserve the existing architecture, validation engine, validation rules, and working functionality. Do not introduce unrelated features or refactoring.

## 1. Heading

Change the main heading:

From:
"Is that company number written right?"

To:
"Check your CIN or LLPIN"

Use this subtitle:

"Validate the format of Indian company and LLP identification numbers."

Keep the heading clear, accessible, and consistent with the existing page design.

## 2. Information strip

Keep the additional **"What a CIN tells you"** section.

Ensure it is educational and explains the information encoded in a CIN without implying that the application verifies official company registration, company status, or government records.

Do not suggest that format validation is equivalent to official verification.

## 3. Invisible Unicode characters

Review how invalid entries containing invisible Unicode characters, particularly U+2800, are displayed.

- Make sure users can identify what they pasted.
- Provide a clear display-only representation of invisible characters where necessary.
- Preserve the original input for validation.
- Do not modify the existing validation engine or its rules.
- Do not silently remove, normalize, or replace characters in the actual input before validation.

Any representation added for readability must not change the underlying input or validation result.

## 4. Results state and heading behaviour

Keep previous results visible while the user edits the input, but clearly identify them as previous results.

- After a successful check, retain the exact input text that produced the displayed results.
- If the user edits the input and its current value differs from the last successfully checked input:
  - Keep the previous results visible.
  - Change the results heading from "Results" to "Previous results".
  - Display this notice:

  "Your text has changed. Press Check to update these results."

- If the user edits the input back to exactly the previously checked text:
  - Remove the outdated-results notice.
  - Restore the heading to "Results".
- Update the stored checked input only after a successful check.
- A failed check must not incorrectly mark the current input as successfully checked.
- If there are no previous successful results, do not show the outdated-results notice.

A successful new check must replace the previous results, update the stored input, and remove the outdated-results notice.

## 5. Try an example behaviour

Preserve the existing confirmation behaviour.

- If the user cancels, preserve the input, results, heading, and notice exactly as they were.
- If the user accepts:
  - Replace the input with the example text.
  - Clear previous results.
  - Clear the outdated-results notice.
  - Restore the normal "Results" heading.
  - Clear any existing input error.
- Do not automatically run the check after inserting the example.

## 6. Input errors and accessibility

- When the user starts correcting an input error, clear the stale error message appropriately.
- Preserve existing error-recovery behaviour.
- Restore a visible keyboard-focus indicator on the results heading. Do not remove its outline without an equally visible alternative.
- Ensure the outdated-results notice is accessible to assistive technology, using an appropriate status announcement.
- Avoid unnecessary repeated announcements.
- Preserve logical keyboard navigation and existing accessibility behaviour.

## 7. Responsive layout and 200% text enlargement

Fix the previously identified layout issue at 200% browser text enlargement.

- Result details must remain readable.
- Long labels and values must wrap naturally.
- Avoid squeezing values into extremely narrow columns.
- The anatomy/details section must also wrap long content.
- Preserve the existing layout at narrow viewport widths.
- Prevent horizontal page overflow.

Do not solve this by hiding content, reducing text size, or introducing horizontal scrolling.

## 8. Development server

Implement the previously agreed server-side fixes:

- Accept only GET and HEAD requests.
- Return HTTP 405 for unsupported methods.
- Include the correct `Allow: GET, HEAD` header.
- Resolve requested files and verify their real paths remain inside the public directory.
- Prevent symbolic-link escapes outside the public directory.
- Return correct and consistent Content-Length headers.
- Preserve existing MIME types, 404 behaviour, and local development functionality.
- Support an environment-provided PORT, including port 0 for automated tests.

Keep the implementation proportionate to a local development server. Do not overengineer it.

## 9. Documentation

Update `CLAUDE.md` to accurately reflect:

- Phase A–D completio

--- line 3027, 2026-12-30T04:39:41.675Z


<pasted_content id="54b1">
Good work. Step A is mostly approved, but before Step B, please address these points:

1. Fix the HTTP 429 handling. The `failed()` arguments are currently reversed.
2. Explain exactly how the local real API lookup was executed despite the `VERCEL_ENV !== "preview"` check.
3. Confirm that the endpoint cannot be accessed by unauthenticated visitors merely by knowing the preview URL. Explain which Vercel protection setting enforces this.
4. Confirm whether `VERCEL_REGION` is available to the function and whether `bom1` will be reported correctly.
5. Confirm that the test endpoint will not accidentally execute as part of the regular test suite in a way that affects CI.

Do not commit or push anything.

After corrections, show me the updated code and test results. Stop for review.
</pasted_content id="54b1">


--- line 3156, 2026-12-30T05:04:51.547Z


<pasted_content id="54b1">
Set up Vercel for me using the official instructions at:
https://vercel.com/get-started.md?user=pratham26-sr

Follow the onboarding guide and:
1. Install or update Vercel CLI.
2. Install the official Vercel plugin for Claude Code.
3. Configure the official Vercel MCP connection using the user-scoped setup.
4. Verify authentication and available Vercel tools.

**Important restrictions for the FileSure project:**
- Do not modify any application source code.
- Do not modify package dependencies unless required for Vercel agent setup; ask me first.
- Do not create or link a Vercel project yet.
- Do not import, deploy, or change production settings.
- Do not modify existing MCP configurations destructively; merge settings safely.
- Pause for my approval whenever authentication or permissions are required.
- Keep human confirmation enabled for all Vercel mutations.

After setup, report what was successfully installed and configured, what remains pending, and any errors.

Do not proceed to deployment. Wait for my next instruction.
</pasted_content id="54b1">


--- line 3285, 2026-12-30T05:12:03.515Z


<pasted_content id="54b1">
I have created my Vercel account using GitHub (`pratham26-sr`) and approve proceeding with Vercel CLI sign-in.

Start the CLI login process. Let me complete any browser-based authentication myself.

Do not create, link, or deploy any project yet. Report when CLI authentication is complete.
</pasted_content id="54b1">


--- line 3315, 2026-12-30T05:13:56.907Z
<task-notification>
<task-id>buif7nue4</task-id>
<tool-use-id>toolu_01VNxwvyW8hDZMh6xPm38iWa</tool-use-id>
<output-file>C:\Users\PRATHAM\AppData\Local\Temp\claude\ce682d2bc0a0de9b\3c759f69-3eb9-4efb-8191-9ae5bbc523eb\tasks\buif7nue4.output</output-file>
<status>completed</status>
<summary>Background command "Start the Vercel CLI sign-in and wait for the browser approval" completed (exit code 0)</summary>
</task-notification>

--- line 3524, 2026-12-30T05:48:42.953Z


<pasted_content id="54b1">
I approve steps 1 and 2 of the Mumbai hosting test.

Proceed carefully:

1. Bring hosting-test up to date with main.
2. Inspect the exact differences between the branches.
3. Confirm only these two files are included:
   - api/hosting-check.js
   - vercel.json
4. Scan both files for API keys, credentials or other secrets.
5. Commit only these two files.
6. Push hosting-test to GitHub.
7. Wait for Vercel to generate the Preview deployment.
8. Verify that Preview Deployment Protection is enabled and unauthenticated visitors cannot access it.

Do not:
- Push anything to main.
- Add the API key to Vercel.
- Change production settings.
- Implement register lookup.
- Modify any other files.
- Disable deployment protection.

Stop after steps 1 and 2. Report the commit hash and Preview URL. I will perform step 3 myself.
</pasted_content id="54b1">


--- line 4978, 2026-12-30T09:24:42.368Z


<pasted_content id="54b1">
The latest implementation and test report is received. Apply the following final corrections and verification. Do not stage, commit, push, merge or deploy.

### 1. Keep the request limits

Keep:
- Maximum request body: 2,000 bytes.
- Maximum entries: 50.
- Maximum identifier length: 100 characters.
- Maximum actual register lookups: 25.

Add or verify boundary tests:
- Exactly 2,000 bytes.
- More than 2,000 bytes.
- Exactly 50 entries.
- 51 entries.
- 25 valid identifiers mixed with 25 invalid identifiers.
- Multibyte Unicode input, ensuring the limit measures actual UTF-8 bytes rather than JavaScript string length.

Do not change IN-14 behavior for acceptable requests.

### 2. Bound and verify response size

The reported largest response is approximately 62 KB, and there is currently no separate response-size limit.

Investigate exactly what generates this response.

- Establish the maximum possible response size for every accepted request.
- Ensure invalid-entry error messages cannot create disproportionate response amplification.
- Avoid echoing unnecessarily large user-supplied values.
- Keep responses understandable and preserve per-entry matching.
- Add a test that exercises the worst accepted request and verifies the response remains within a documented, reasonable bound.

Do not simply assume the 2,000-byte request limit guarantees a safe response size.

### 3. Update requirements Section 10

Update Section 10 to reflect the approved current messages.

The main requirements section must not contradict the implementation or leave old messages appearing to be approved.

Keep Section 16.4 as a record of differences, not as a substitute for accurate requirements.

Show the exact wording changes in your final report.

### 4. Never follow redirects

Keep the approved no-redirect behavior.

Inspect the actual outbound request implementation and verify:
- Redirects are not followed.
- The API key cannot be forwarded to a redirected destination.
- Redirect responses are handled safely as failures.
- No key or sensitive request information appears in logs or browser responses.

Add or retain tests for redirect responses.

### 5. 35-second browser timeout

Keep the 35-second browser timeout, subject to these conditions:

- The interface recovers after the timeout.
- The user receives a clear unavailable/retry message.
- A timed-out browser request is not assumed to mean that the backend stopped processing.
- In-flight deduplication remains correct if the user retries.
- A late response cannot overwrite newer results.
- A timeout does not permanently leave an identifier marked as waiting.
- Do not introduce duplicate backend lookups merely because the browser stopped waiting.

Inspect the interaction between the 35-second browser timeout and the backend's actual maximum execution time. Explain any difference.

Add regression tests for timeout followed by retry and late response handling.

### 6. Final verification

Run:
- Full automated tests.
- Relevant browser tests.
- Security and malicious-input tests.
- Request and response boundary tests.
- Redirect tests.
- Timeout and deduplication tests.

Do not contact data.gov.in for this round.

Report:
1. Every file changed.
2. Exact Section 10 wording changes.
3. Maximum response-size evidence.
4. Redirect protection evidence.
5. Timeout and retry behavior.
6. Full test counts, including skipped tests.
7. Any remaining limitations.

**Strict boundaries:** Do not stage, commit, push, merge, deploy or modify Vercel settings. Do not touch the chat export or export script. Leave everything unstaged and uncommitted.

Stop and wait for review.
</pasted_content id="54b1">


--- line 5826, 2026-12-30T10:47:22.864Z


<pasted_content id="54b1">
The latest implementation report is received.

My decisions:
- Accept the 60-second browser request timeout.
- Accept the 5,000-byte explanation limit.
- Accept the 100-character entry limit.
- Accept the 600-byte register-record limit provisionally.
- Accept the 30,000-byte response limit provisionally, subject to verification of the claimed 29,522-byte maximum.
- Approve the technical protections for IN-18, API-9 and SEC-9 in principle.
- Accept the stronger UX-4 behavior.

Do not make any further changes yet.

Perform a read-only review of the current implementation.

1. **Response-size proof**
   - Show how the 29,522-byte maximum was calculated.
   - Identify every variable-length field in the response.
   - Explain how UTF-8 encoding, JSON escaping, error messages and arrays are accounted for.
   - Establish whether 29,522 is a genuine upper bound or an observed estimate.
   - If it is only an estimate, say so clearly.

2. **600-byte register record limit**
   - Identify exactly which fields are subject to this limit.
   - Explain what happens when a field or record exceeds the limit.
   - Verify that company name, status, listing status, state, year, class and date cannot be silently corrupted or misleadingly truncated.
   - Show the relevant tests.

3. **Timeout lifecycle**
   - Explain the relationship between the 30-second backend limit, 35-second page timeout, 40-second Vercel execution limit and 60-second browser request timeout.
   - Verify that a retry cannot duplicate a still-running lookup under normal operation.
   - Explain what happens after a network failure or reload.

4. **Requirements additions**
   - Show the exact new wording for IN-18, API-9, SEC-9 and UX-10.
   - Identify any other new requirements introduced in this round.
   - Confirm that Section 10 and Section 16.4 do not contradict each other.

5. **Final diff and test integrity**
   - Show the current git status.
   - Confirm no committed tests were removed or weakened.
   - Identify all changed test expectations.
   - Confirm the chat export and export script remain untouched.
   - Confirm main and Production remain unchanged.

Do not edit any files, stage, commit, push, merge or deploy. Do not contact data.gov.in or modify Vercel settings.

Stop after presenting the evidence.
</pasted_content id="54b1">


--- line 6135, 2026-12-30T11:16:23.295Z


<pasted_content id="54b1">
Make a narrowly scoped correction pass based on the latest read-only review.

**Do not change application behaviour unless a correction below explicitly requires it. Do not refactor unrelated code.**

1. Rewrite UX-4 so it accurately describes the duplicate-request protection the page controls, without claiming that Chrome or the browser transport can never resend a request after a connection failure. Explicitly document the observed automatic retry limitation and its possible effect on upstream request usage.

2. Correct SEC-9 and T94. Distinguish between:
   - Invalid entries, which receive individual results with their request positions.
   - Valid identifiers, which are matched by identifier, with repeated identifiers sharing a result.
   Do not promise a separate positional result for every entry.

3. Move the 2,000-byte request limit and 50-entry limit into the appropriate normative request requirements. Move the 5,000-byte explanation limit and 600-byte whole-record limit into their appropriate normative response/security requirements. Section 16.4 should provide implementation detail, not be the sole location of requirements that the preceding sections claim to contain.

4. Replace the unsupported assertion that records larger than 600 bytes must be damaged. State only what is established: records exceeding the configured whole-record size limit are rejected rather than truncated or partially displayed.

5. Give the over-600-byte record case an accurate, non-retry-oriented user message. It must not suggest that waiting a few minutes will resolve a deterministic size-limit rejection. Preserve the CIN-decoded information and existing result semantics.

6. Replace stale "Not confirmed yet" wording with wording consistent with the decisions already made.

7. Update affected tests and documentation only as necessary. Do not weaken existing tests or remove committed test coverage.

**Verification required:**
- Run the complete test suite.
- Confirm the response-size calculation and 30,000-byte cap remain valid.
- Confirm no record fields are silently truncated.
- Confirm Section 10 and Section 16.4 remain consistent.
- Confirm all user-facing messages still match the requirements.
- Show the exact diff and list every changed file.
- Report Git status and confirm `main`, Production, chat exports and the export script remain untouched.

Do not stage, commit, push, merge, deploy, change Vercel settings or contact data.gov.in. Stop after reporting the results.
</pasted_content id="54b1">


=== memory
---
name: approval-gates
description: "Actions and edits in CIN Checker that need the developer's explicit approval first (Git, Vercel, approved wording, chat export)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 3c759f69-3eb9-4efb-8191-9ae5bbc523eb
  modified: 2026-12-30T10:45:33.332Z
---

Stop and wait for the developer's explicit approval before each of these:

- Staging, committing, pushing or merging. Stage files by name, never `git add .`.
- Any deployment or Vercel change (settings, environment variables, firewall rules).
- Changing approved wording in `docs/requirements.md`. Edit only what they asked for, and list any edit outside that part separately in the report.
- Removing `api/hosting-check.js`.
- Touching `ai-chats/` or `scripts/export_claude_chats.py`. The chats are exported last, after the whole project has shipped.

**Why:** the developer reviews every round, and said that production on `main` must remain completely unchanged until they approve.

**How to apply:** finish the work uncommitted on `hosting-test`, verify it, report exactly what changed and what was not tested, then wait.
```

</details>

<details>
<summary>Output of tool call 863 · 21:26:12</summary>

```text
CLI 69.11.1
login needed for: all_except_custom_domains
an automation bypass exists already: False
trusted sources: 
oidc: {"enabled":true,"issuerMode":"team"}
settings last changed: 30 Dec 11:44:33
fields that mention protection, oidc or trust: gitForkProtection, ssoProtection, oidcTokenConfig, protectedSourcemaps
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:26:46**

I'll hold off on using your sign-in for the Preview until I ask, and start with the approved wording for each scenario.



<details>
<summary>Tool call 864 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 21:26:46</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `14`

**limit:** `190`

</details>

<details>
<summary>Output of tool call 864 · 21:26:46</summary>

````text
14	
15	Each requirement shows where it came from:
16	
17	| Tag | Source |
18	|---|---|
19	| **[A]** | An explicit requirement in the original assignment |
20	| **[R]** | A technical decision backed by research |
21	| **[D]** | A decision approved by the developer |
22	
23	Checked against the original assignment on 29 December 2026. Section 18 maps every requirement in it. "R 11.9" means section 11.9 of research.md, which keeps its own VERIFIED, UNVERIFIED and ASSUMPTION labels.
24	
25	### Terms
26	
27	| Term | Meaning |
28	|---|---|
29	| Register | The Company Master Data dataset on data.gov.in. It is a dated copy of MCA's records, not the live register |
30	| Lookup | One request to the data.gov.in API for one identifier |
31	| Format validity | Whether the identifier is correctly formed. Checked without any outside data |
32	| Register existence | Whether the identifier has a record in the register copy. Needs a lookup |
33	| Register unavailable | The lookup failed, so we don't know whether a record exists. This is an API failure, not an answer. A record over the size limit (SEC-9) is reported this way too, because we refuse it |
34	| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure and not an answer |
35	| Eligible | Has a valid format, so it can be looked up. Warnings don't matter |
36	| Not available | The detail should exist, but we could not get it |
37	| Not applicable | The detail does not exist for this kind of entity, such as listing status for an LLP |
38	| Decoded | Worked out from the characters of the CIN, without a lookup |
39	| Error | The identifier is not correctly formed. No lookup happens |
40	| Warning | Something looks unusual, but the identifier may be genuine. The lookup still happens |
41	
42	## 1. Objective and MVP scope
43	
44	A user pastes a list of CINs and LLPINs, one per line, and gets back what each one means [A]. The page should be good enough to go live on filesure.in, for chartered accountants, lawyers and business owners [A].
45	
46	**The assignment and our additions**
47	
48	| Part | Source |
49	|---|---|
50	| Validate each identifier and decode what it means | **[A]** The core of the task |
51	| Look up the register | **[D]** Our addition |
52	| Show the entity's name and status | **[D]** Our addition, from the register |
53	
54	The assignment never asks for a lookup. We add one because an LLPIN contains no state or year, although the assignment asks for both. It also adds the name and confirms whether a record exists.
55	
56	**The core must therefore never depend on the lookup.** Every detail the assignment asks for about a CIN comes from the CIN itself.
57	
58	### 1.1 Two separate answers
59	
60	The application answers two different questions and never mixes them:
61	
62	| | Format validity | Register existence |
63	|---|---|---|
64	| Question | Is it correctly formed? | Is there a record in the register copy? |
65	| How | Rules in sections 4 and 5 | A lookup |
66	| Possible answers | Valid format, Invalid format | Found, Not found, Register unavailable, Register not checked |
67	| Always available? | Yes | No |
68	| What it does **not** prove | That the company or LLP exists | "Not found" does not prove that it doesn't exist |
69	
70	- **VAL-1 (MUST) [D]** The words "valid" and "invalid" always mean **format** validity, and the page says so.
71	- **VAL-2 (MUST) [D]** A lookup result never changes format validity. An identifier that is not found is still "Valid format".
72	
73	### 1.2 Scope
74	
75	**In scope:**
76	
77	- One page with a text box and a results area
78	- Validation that works without the data.gov.in API
79	- Lookup of correctly formed identifiers in the register
80	- Clear labels showing where each value came from
81	
82	Section 13 lists what is out of scope.
83	
84	## 2. Supported identifiers
85	
86	| Identifier | Format | Example |
87	|---|---|---|
88	| CIN (companies) | 21 letters and digits | `L17110MH1973PLC019786` |
89	| LLPIN (limited liability partnerships) | 3 letters, a hyphen, 4 digits | `AAA-0565` |
90	
91	**ID-1 (MUST) [D]** The application decides which type each entry is, so that it can give relevant errors. After normalization (section 3), it uses the first rule that matches:
92	
93	| Order | Condition | Treated as |
94	|---|---|---|
95	| 1 | More than 100 characters | Too long |
96	| 2 | Contains a comma or semicolon, or two or more complete identifiers separated by spaces | More than one identifier on a line |
97	| 3 | 3 letters, hyphen, 4 digits | Valid LLPIN |
98	| 4 | Exactly 21 characters | CIN |
99	| 5 | 3 letters then 4 digits, with nothing, spaces or any kind of dash between them. Or up to 10 characters containing any kind of dash | LLPIN with errors |
100	| 6 | Starts with `L` or `U` then a digit, or is 18–24 characters with both letters and digits | CIN with errors |
101	| 7 | `F` followed by 5 digits | Foreign company number, not supported |
102	| 8 | Anything else | Not recognised |
103	
104	**The order matters**, because one entry can match several rules. For example, `AAA-0565,AAA-0566,AAA` has exactly 21 characters, but rule 2 comes before rule 4, so it is reported as several identifiers, not as a bad CIN.
105	
106	**ID-2 (MUST) [D]** A foreign company number is labelled "Not supported", never "Invalid format" or a CIN with errors. It is not looked up.
107	
108	**ID-3 (MUST) [D]** Every result says what kind of entry it is: `CIN`, `LLPIN`, `FOREIGN` or `UNKNOWN`. A mistyped CIN or LLPIN keeps its kind, so the page can say what it appears to be. `UNKNOWN` covers entries that are too long, contain several identifiers, are not text or are not recognised.
109	
110	## 3. Input handling
111	
112	| ID | Level | Requirement | Source |
113	|---|---|---|---|
114	| IN-1 | MUST | Accept multiple identifiers, one per line. Accept Windows, Mac and Linux line endings | [A] |
115	| IN-2 | MUST | If the input is empty or has only blank lines, show a message and do nothing else. The size limit (IN-13) is checked first | [A], order [D] |
116	| IN-3 | MUST | Skip blank lines, wherever they are. They still count in the line numbers. LIST-4 defines "blank" | [D] |
117	| IN-4 | MUST | Remove spaces, tabs and invisible characters from both **ends** of each line | [D] |
118	| IN-5 | MUST | Convert `a`–`z` to `A`–`Z`. Change no other character | [D] |
119	| IN-6 | MUST | Keep the original entry and show it with its result. Use the normalized version only for validation, lookup and finding duplicates | [D] |
120	| IN-7 | MUST | Treat a space **inside** an identifier as an error. Never remove or fix it silently | [D] |
121	| IN-8 | MUST | Show a result for **every** submitted line that is not blank, including duplicates. Mark a repeat, valid or invalid, with the line where it **first** appeared, such as "Same as line 1". Never discard duplicates | [D] |
122	| IN-9 | MUST | Show results in the order they were submitted, with their line numbers in the text box, **counting blank lines** | [D] |
123	| IN-10 | MUST | Validate and decode **every** submitted identifier, however many there are | [D] |
124	| IN-11 | MUST | Look up at most **25 different eligible identifiers** per submission: the first 25 in order. Repeats share one lookup, and invalid entries don't count. The number must be easy to change | [D] |
125	| IN-16 | MUST | Mark the rest "Register not checked — lookup limit reached". Never call them invalid or not found, and never cut the input short silently | [D] |
126	| IN-12 | MUST | Reject any line longer than 100 characters, and shorten it **only on screen**. Keep the full original internally | [A] "very long" input, limit [D] |
127	| IN-13 | MUST | If the input is longer than 50,000 characters (about 2,200 CINs), process nothing, explain why and keep the text. LIST-10 defines how characters are counted | [A] "very long" input, limit [D] |
128	| IN-14 | MUST | One bad entry must not stop the others from being processed | [D] |
129	| IN-15 | MUST | Enforce all limits on the backend, even if the page also checks them | [D] |
130	| IN-17 | MUST | An entry that is not text, such as a number, list or empty value (`null`), is invalid with the error `NOT_TEXT`. Never convert it to text, and never crash. This can only happen when someone skips our page and calls the backend directly. LIST-11 covers a whole input that is not text | [D] |
131	| IN-18 | MUST | Refuse a request to the backend that has more than **2,000 bytes**, more than **50 entries** or more than **25 different valid identifiers** (IN-11), without any lookup. Count UTF-8 bytes, not characters: `₹` is one character, but 3 bytes. This can only happen when someone skips our page, which sends about 600 bytes at most | [D] |
132	
133	### 3.1 Checking a whole list (Phase D)
134	
135	One function checks everything the user submitted. It chooses which identifiers to look up, but **sends no requests**:
136	
137	```
138	checkList(text, currentYear) → { error, entries, identifiersToLookUp }
139	```
140	
141	All rules here are MUST and [D].
142	
143	**Splitting into lines**
144	
145	| ID | Rule |
146	|---|---|
147	| LIST-1 | Each physical line is one entry. Lines end with CRLF (Windows), LF (Linux and Mac) or CR (old Mac). The exact pattern is below the table. No other character ends a line |
148	| LIST-2 | Line numbers are physical: they start at 1 and count blank lines |
149	| LIST-3 | Keep each entry's original text exactly as entered, without its line ending |
150	| LIST-4 | A line is blank if the existing `normalize()` returns empty text for it. There is no separate rule. Blank lines are skipped **before** looking for duplicates, so empty text is never used to compare entries |
151	
152	The splitting pattern. `\r\n` comes first, so that CRLF counts as one line ending, not two:
153	
154	```js
155	/\r\n|\r|\n/
156	```
157	
158	**What `normalize()` removes, checked on 29 December 2026:** all 25 characters JavaScript counts as whitespace, all 65 control characters, and the 43 invisible formatting characters up to U+FFFF. **It does not remove every character that looks empty.** For example, a line with only a Braille blank (U+2800) or a Hangul filler (U+3164) is not blank, and is reported as "Not recognised".
159	
160	**Checking entries**
161	
162	| ID | Rule |
163	|---|---|
164	| LIST-5 | Check every entry that is not blank with the existing `checkIdentifier()`, and keep its result unchanged. One invalid entry never stops the others. Results stay in the submitted order |
165	| LIST-6 | Two entries are duplicates if their **normalized** values are the same. Every duplicate points to the first occurrence, not the previous one. Invalid duplicates are marked too. `AAA0565` and `AAA-0565` are not duplicates |
166	
167	**Choosing lookups**
168	
169	| ID | Rule |
170	|---|---|
171	| LIST-7 | Only different, valid, normalized identifiers count towards the limit of 25 (IN-11). CINs and LLPINs share the limit. Invalid entries and duplicates never use a place |
172	| LIST-8 | Each entry has one lookup status, from the table below. A valid entry past the limit is still valid and decoded |
173	| LIST-9 | `identifiersToLookUp` contains **normalized text values**, each exactly once, in the order they first appeared, and never more than 25 |
174	
175	| Entry | `lookup` | In `identifiersToLookUp`? |
176	|---|---|---|
177	| Invalid, whether first or duplicate | `none` | No |
178	| Valid, first occurrence, among the first 25 | `needed` | Yes, once |
179	| Valid, first occurrence, after the first 25 | `limit_reached` | No |
180	| Valid duplicate | Same as its first occurrence | No, it shares the first one's lookup |
181	
182	`limit_reached` is shown to the user as "Register not checked — lookup limit reached" (IN-16).
183	
184	**Inputs and whole-list errors**
185	
186	The checks run in this order, and the first problem stops the rest:
187	
188	| Order | ID | Check | If it fails |
189	|---|---|---|---|
190	| 1 | LIST-12 | `currentYear` is a whole number | Throws a `TypeError`, whatever the text is, even if it is empty. This is a mistake in our own code, not a user error. It is the same rule as in `checkIdentifier()` |
191	| 2 | LIST-11 | The input is text | Error `NOT_TEXT`. Never convert it to text |
192	| 3 | LIST-10 | `text.length` is at most 50,000, checked **before** splitting. Line endings count, and CRLF counts as 2. Exactly 50,000 is accepted | Error `INPUT_TOO_LONG` |
193	| 4 | IN-2 | At least one line is not blank | Error `EMPTY_INPUT` |
194	
195	`text.length` counts most characters as 1, but emoji and some rare characters as 2 or more.
196	
197	**The result (LIST-13)** always has the same three parts:
198	
199	| Part | Normally | After a whole-list error |
200	|---|---|---|
201	| `error` | `null` | `{ code, message }` |
202	| `entries` | One result for each line that is not blank | `[]` |
203	| `identifiersToLookUp` | As in LIST-9 | `[]` |
````

</details>

<details>
<summary>Tool call 865 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md · 21:26:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\requirements.md`

**offset:** `325`

**limit:** `240`

</details>

<details>
<summary>Tool call 866 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js · 21:26:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js`

</details>

<details>
<summary>Output of tool call 865 · 21:26:47</summary>

```text
325	| Listed/unlisted | No | No. The field is empty for LLPs | Not applicable to LLPs |
326	| Company type | LLP | No. The field is empty for LLPs | LLP |
327	| Status, such as Active | No | Yes | Not available |
328	
329	**LLP-5 (MUST) [D]** "Not available" and "Not applicable" are different. **Not available** means the detail exists but we could not get it. **Not applicable** means LLPs do not have it.
330	
331	### 5.2 Basis
332	
333	This format matched all 146 LLPs in our sample, but **we found no official definition of it**.
334	
335	Suggested corrections are shown to the user, never applied automatically.
336	
337	## 6. API lookup behaviour
338	
339	| ID | Level | Requirement | Source |
340	|---|---|---|---|
341	| API-1 | MUST | Look up only eligible identifiers, within the limit in IN-11 | [D] |
342	| API-2 | MUST | Send one request per identifier, using an exact match on the `CIN` field. LLPINs use the same field | [R 11.5, 11.6] |
343	| API-3 | MUST | Run at most **3** lookups at once per submission. The number must be easy to change | [D] |
344	| API-4 | MUST | Give up on an attempt after **8 seconds** | [D], value [R 11.13] |
345	| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
346	| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
347	| API-7 | MUST | Finish all lookups in a submission within **30 seconds**. Mark unfinished ones "Register unavailable" | [D] |
348	| API-8 | MUST | Use a record only if its `CIN` field exactly matches the identifier requested | [D] |
349	| API-9 | MUST | Never follow a redirect (a reply that says "ask this other address instead"), because that could send the key to another site. Treat it as a connection failure | [D] |
350	
351	**What each API response means:**
352	
353	| Response | Retry once? | Result |
354	|---|---|---|
355	| Success with one matching record | No | Record found |
356	| Success with one matching record, but its details are over the size limit (SEC-9) | No | Register unavailable, reason: record too large. No part of it is used. Log it as too large |
357	| Success with an empty list | **No** | Not found in the register |
358	| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
359	| Timeout or connection failure | Yes | Register unavailable if the retry fails |
360	| Redirect to another address | Yes, but only to data.gov.in itself | Register unavailable if the retry fails. The other address is never asked |
361	| HTTP 500, 502, 503 or 504 | Yes | Register unavailable if the retry fails |
362	| HTTP 400, 401 or 403, or the key is missing | No | Register unavailable. Log it as a setup problem |
363	| Unreadable response, a non-matching record, or several records | No | Register unavailable. Log it as unexpected |
364	
365	**Why API-7 is needed:** in the worst case, each identifier takes 17 seconds (8 + 1 + 8). With 25 identifiers, 3 at a time, that is about **2½ minutes**. When the API is healthy, we expect about 5 seconds. This is an estimate from our tests.
366	
367	## 7. Result states
368	
369	Every identifier ends in exactly one state:
370	
371	| State | When | What is shown |
372	|---|---|---|
373	| **Invalid format** | One or more errors | Original entry and every error. No decoded values |
374	| **Not supported** | A foreign company number (ID-2) | Original entry and the explanation in section 10. No lookup |
375	| **Valid format, record found** | A record matched, and every applicable field has a usable value | All fields |
376	| **Valid format, record found with missing details** | A record matched, but an applicable field was blank or impossible | Available fields. Missing ones are labelled |
377	| **Valid format, not found in the available register** | The API answered with an empty list | Decoded CIN details, plus the explanation in section 10 |
378	| **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
379	| **Valid format, register unavailable** | The lookup failed, was stopped by API-6 or API-7, or gave a record over the size limit (SEC-9) | Decoded CIN details, plus the explanation in section 10 |
380	
381	- **ST-1 (MUST) [D]** While a lookup is running, show "Checking the register…". This is temporary, not a final state.
382	- **ST-2 (MUST) [D]** Never mix up "not found", "unavailable" and "not checked". They mean: the API said no, the API failed, and we never asked.
383	- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
384	- **ST-3 (MUST) [D]** Fields that do not apply to LLPs do not count as missing.
385	- **ST-4 (SHOULD) [D]** Show a summary above the results, such as "30 lines: 22 found, 2 not found, 1 unavailable, 3 not checked, 2 invalid".
386	
387	## 8. Required output fields
388	
389	The assignment asks for details 1 to 7 [A]. The name and status are our additions [D].
390	
391	| # | Detail | Company: found | Company: not found or unavailable | LLP: found | LLP: not found or unavailable |
392	|---|---|---|---|---|---|
393	| 1 | Validity | Valid format | Valid format | Valid format | Valid format |
394	| 2 | Exact error reason | None | None | None | None |
395	| 3 | Company or LLP | Company | Company | LLP | LLP |
396	| 4 | Listed/unlisted | Register | Decoded | Not applicable to LLPs | Not applicable to LLPs |
397	| 5 | State | Register | Decoded, if the code is known | Register | Not available |
398	| 6 | Year of incorporation | Register | Decoded, with a warning if it is in the future or before 1850 | Register | Not available |
399	| 7 | Company type | Register, plus decoded type | Decoded, if the code is known | LLP | LLP |
400	| + | Name | Register | Not available | Register | Not available |
401	| + | Status, such as Active or Strike Off | Register | Not available | Register | Not available |
402	
403	**When the register was not checked**, follow the "not found or unavailable" columns, but show "Not checked" in place of "Not available" [D].
404	
405	**For an invalid identifier**, show "Invalid format" (1) and every error (2). Details 4 to 7, the name and the status are not shown. For detail 3, show what it appears to be, such as "Entered as a CIN (company)", or "Not recognised".
406	
407	| ID | Level | Requirement | Source |
408	|---|---|---|---|
409	| OUT-1 | MUST | Take values from these API fields: name `CompanyName`; listing `Listingstatus`; state `CompanyStateCode`; year from `CompanyRegistrationdate_date`; type `CompanyClass` | [R 11.4] |
410	| OUT-2 | MUST | If a register value is blank or impossible, use the decoded value, labelled as decoded. If there is none, show "Not available" | [D] |
411	| OUT-3 | MUST | If the register and the CIN disagree on listing status, state or year, show the register value and a note giving the CIN's value | [R 7], note [D] |
412	| OUT-4 | MUST | For companies, show the register's class and the decoded type together. They describe different things: a Section 8 company may be class "Private" but type "Not-for-profit" | [D] |
413	| OUT-5 | MUST | Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN". An LLPIN contains no year, so for an LLP show "Not available" and explain: "The register's date is not usable" | [R 11.14], [D] |
414	| OUT-6 | MUST | Show modern state names. For example, `orissa` becomes Odisha, `chattisgarh` becomes Chhattisgarh, `pondicherry` becomes Puducherry | [R 4.2] |
415	| OUT-7 | MUST | Do not use `CompanyIndian/Foreign Company`, which has inconsistent values | [R 11.4] |
416	| OUT-8 | MUST | Work out "Company or LLP" from the identifier's format, so it is available without a lookup | [A], method [R 3] |
417	| OUT-9 | MUST | Show the entity's name whenever the register provides it | [D] |
418	| OUT-10 | MUST | Show `CompanyStatus` when the register provides it, as at the date of the register copy. It never changes format validity: a struck-off company can have a valid CIN | [D] |
419	
420	## 9. Data provenance and freshness
421	
422	| ID | Level | Requirement | Source |
423	|---|---|---|---|
424	| DATA-1 | MUST | Label the name, the status and details 4 to 7 as "From register" or "Decoded from CIN". "Company or LLP", and the type "LLP", come from the identifier's format | [D] |
425	| DATA-2 | MUST | Explain that decoded values reflect the CIN's text and do not confirm that the company exists | [D] |
426	| DATA-3 | MUST | Never call the data live, real-time, current or up to date | [D] |
427	| DATA-4 | MUST | Never say that a company or LLP does not exist because it is absent from the register | [D] |
428	| DATA-5 | MUST | Say that the register copy had registrations up to **5 August 2026 when checked on 29 December 2026** | [R 11.3] |
429	| DATA-6 | SHOULD | Show the dataset's publication date only if the API's `updated_date` is a real date. Label it "Dataset published", **never** as how recent the records are. If it is no longer 13 October 2026, stop showing the date in DATA-5, because a newer copy has been published. **Not built,** which the developer accepted on 30 December 2026 (section 16.4) | [D] |
430	| DATA-7 | MUST | Credit the source: Ministry of Corporate Affairs, through data.gov.in | [R 4.2] |
431	| DATA-8 | SHOULD | If a CIN with state code `CT` is not found, explain that the register copy appears to have no Chhattisgarh companies | [R 11.11] |
432	
433	**Publication date and newest record are different things.** The copy was published on 13 October 2026, but its newest record is from 5 August 2026.
434	
435	## 10. Messages and user-facing behaviour
436	
437	**UX-1 (MUST) [D]** Messages use plain language, say what is wrong and where, and never show technical details such as status codes. Wording may be polished, but not its meaning.
438	
439	### Input messages
440	
441	These are about the whole input, not one entry (section 3.1).
442	
443	| Situation | Code | Message |
444	|---|---|---|
445	| Empty input | `EMPTY_INPUT` | Enter at least one CIN or LLPIN, one per line. |
446	| Input too large | `INPUT_TOO_LONG` | This text is too long to check. The limit is 50,000 characters. |
447	| Input is not text | `NOT_TEXT` | This input is not text, so it cannot be checked. |
448	
449	### Error messages
450	
451	| Code | Example message |
452	|---|---|
453	| `CIN_LENGTH` | A CIN has 21 characters. This one has 20. |
454	| `CIN_CHARACTERS` | A CIN has only letters and digits. Found a space at position 7. |
455	| `CIN_LISTING` | Position 1 must be L (listed) or U (unlisted). Found "X". |
456	| `CIN_INDUSTRY` | Positions 2–6 (industry code) must be 5 digits. Found "1711O". Did you mean the number 0 instead of the letter O? |
457	| `CIN_STATE` | Positions 7–8 (state code) must be 2 letters. Found "M1". |
458	| `CIN_YEAR` | Positions 9–12 (year) must be 4 digits. Found "19A3". |
459	| `CIN_TYPE` | Positions 13–15 (company type) must be 3 letters. Found "P1C". |
460	| `CIN_NUMBER` | Positions 16–21 (registration number) must be 6 digits. Found "01978A". |
461	| `LLPIN_FORMAT` | An LLPIN has 3 letters, a hyphen and 4 digits, such as AAA-1234. The first part must be 3 letters. Found "AA". The last part must be 4 digits. Found "056". |
462	| `LLPIN_HYPHEN` (missing) | The hyphen is missing. Did you mean AAA-0565? |
463	| `LLPIN_HYPHEN` (another dash) | An LLPIN needs a plain hyphen (-). Found "–". Did you mean AAA-0565? |
464	| `LLPIN_HYPHEN` (spaces) | An LLPIN has a plain hyphen (-) and no spaces. Found "AAA 0565". Did you mean AAA-0565? |
465	| `TOO_LONG` | This line has 5,000 characters, which is too long for a CIN or LLPIN. |
466	| `MULTIPLE_ON_LINE` | Enter one identifier per line, without commas or semicolons. |
467	| `FOREIGN_NOT_SUPPORTED` | This looks like a foreign company number, which this tool does not support. |
468	| `NOT_RECOGNISED` | This does not look like a CIN (21 characters) or an LLPIN (such as AAA-1234). |
469	| `NOT_TEXT` | This entry is not text, so it cannot be checked. |
470	
471	The values shown in quotes, and the suggested corrections, always come from the actual entry.
472	
473	**UX-2 (SHOULD) [D]** If the letter `O` or `I` appears where a digit is needed, add: "Did you mean the number 0 instead of the letter O?" or "Did you mean the number 1 instead of the letter I?"
474	
475	### Warning messages
476	
477	| Code | Example message |
478	|---|---|
479	| `UNKNOWN_STATE_CODE` | State code "XX" is not in our list. It may be new, so this does not make the CIN invalid. |
480	| `UNKNOWN_TYPE_CODE` | We do not have a confirmed meaning for company type "XYZ". This does not make the CIN invalid. |
481	| `FUTURE_YEAR` | The year 2099 is in the future. Check for a typing mistake. |
482	| `VERY_OLD_YEAR` | The year 1073 is unusually early. Check for a typing mistake. |
483	
484	### Lookup messages
485	
486	| State | Message |
487	|---|---|
488	| Not found | The format is valid, but this identifier is not in the register copy we use. **This does not mean the company or LLP does not exist.** It is a dated copy, and some records are missing. |
489	| Register unavailable | The format is valid, but registration information could not be retrieved right now. Try again in a few minutes. |
490	| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
491	| Register unavailable: record too large | The format is valid, but the register's details for this identifier exceed this tool's size limit and cannot be displayed. Trying again will not resolve this issue. |
492	| Register not checked | Register not checked — lookup limit reached. We check up to 25 identifiers at a time. Submit this one again separately to check it. |
493	| Missing details | We found this record, but some details are missing from the register. |
494	| Register's date not usable: company | The register's date is not usable, so this year comes from the CIN. |
495	| Register's date not usable: LLP | The register's date is not usable. |
496	
497	### Page behaviour
498	
499	- **UX-3 (MUST) [D]** Keep the user's text after submitting, so it can be corrected and sent again.
500	- **UX-4 (MUST) [D]** The page never sends a number again while its request is still open, or once it has an answer, even if the text has changed. So pressing Check again does not send a second request for the same numbers while the first is open. Changed text can be checked during a lookup, and a failed lookup can be tried again. The page remembers answers until it is closed or reloaded.
501	  - **What the page cannot prevent:** after a lost connection, our backend may still be working on the request. The same numbers can then be looked up twice at once, in two ways:
502	    - The browser may send the same request again by itself, without telling the page. We saw Chrome do this in a local test on 30 December 2026.
503	    - If the browser reports the failure instead, the request has ended for the page, so the user can check the same numbers again.
504	  - **What it can cost:** each repeat can use up to 50 more requests (25 numbers, with one retry each) of the data.gov.in limit that all visitors share (section 12). See [architecture.md](architecture.md), section 4.
505	- **UX-5 (MUST) [D]** Do not rely on colour alone to show a state. The page works with a keyboard.
506	- **UX-6 (MUST) [D]** Show long result lists 100 at a time, with a button for more. Always say how many are shown out of how many, such as "Showing 100 of 2,272". The summary (ST-4) counts every entry, shown or not.
507	- **UX-7 (MUST) [D]** Offer a "Needs attention" filter, which shows only entries that are not valid or have a warning. It searches **every** entry, not only those already shown.
508	- **UX-8 (MUST) [D]** Always make clear whether the results belong to the current text or an earlier one. When the text differs from the text last checked successfully, keep the results, but change their heading from "Results" to "Previous results" and show: "Your text has changed. Press Check to update these results." If the text is changed back exactly, undo both.
509	- **UX-9 (MUST) [D]** Show a character that cannot be seen, such as U+2800, as a marked code. This is only for display: validation always uses the original text.
510	- **UX-10 (MUST) [D]** If there is no answer after **35 seconds**, stop waiting, show the "Register unavailable" message and turn the Check button back on. Our backend may still be working, so do not send those numbers again until their request has ended. The page closes it after 60 seconds, so that nothing waits for ever. A late answer is still shown, but never overwrites newer results.
511	
512	### Design and first use
513	
514	| ID | Level | Requirement | Source |
515	|---|---|---|---|
516	| DES-1 | MUST | A first-time visitor can use the page without instructions, and finds it clear and pleasant | [A] |
517	| DES-2 | MUST | Layout, typography, spacing and colour are consistent and suit a professional audience | [A] |
518	| DES-3 | MUST | The page always looks intentional: before use, while checking, and when input is empty, wrong or very long | [A] |
519	| DES-4 | MUST | The text box has a visible label and shows an example CIN and LLPIN | [D] |
520	| DES-5 | SHOULD | A "Try an example" button fills in a few sample identifiers | [D] |
521	| DES-6 | MUST | The page does not use FileSure's logo or claim to be an official FileSure product | [D] |
522	
523	### Responsive design and mobile use
524	
525	"Responsive" means that the layout adapts to the screen size.
526	
527	| ID | Level | Requirement | Source |
528	|---|---|---|---|
529	| MOB-1 | MUST | The page looks good and works on a phone as well as on a laptop | [A] |
530	| MOB-2 | MUST | At 360 pixels wide, a common small phone size, the page does not scroll sideways | [D] |
531	| MOB-3 | MUST | On narrow screens, each result can be read from top to bottom, without a wide table | [D] |
532	| MOB-4 | MUST | Long identifiers, names and errors wrap instead of being cut off | [D] |
533	| MOB-5 | MUST | Buttons are easy to tap, at least 44 pixels high | [D] |
534	| MOB-6 | SHOULD | The text box uses text of at least 16 pixels, because iPhones zoom in on smaller text boxes | [D] |
535	
536	## 11. Security and privacy
537	
538	| ID | Level | Requirement | Source |
539	|---|---|---|---|
540	| SEC-1 | MUST | The API key exists only in a backend environment variable, `DATA_GOV_IN_API_KEY` | [D] |
541	| SEC-2 | MUST | The key never appears in anything sent to the browser | [D] |
542	| SEC-3 | MUST | Never log secrets. **The API key is part of the request address, so full request addresses must not be logged, and error details must be cleaned first** | [D] |
543	| SEC-4 | MUST | The key never appears in Git, documentation or chat logs. `.env` stays ignored by Git | [D] |
544	| SEC-5 | MUST | The backend validates every entry itself. It only sends correctly formed identifiers to the API, so it cannot be used to make other requests | [D] |
545	| SEC-6 | MUST | Show user input and register values as plain text, never as code the browser could run | [D] |
546	| SEC-7 | MUST | Send the browser only the values it needs. Registered addresses, which may be people's homes, are not sent | [D] |
547	| SEC-8 | MUST | Do not store submitted identifiers permanently | [D] |
548	| SEC-9 | MUST | A reply from the backend never has more than **30,000 bytes** of JSON text, whatever was sent. The limits for its parts are below this table | [D] |
549	
550	**The parts of a reply (SEC-9).** All of this is MUST and [D]:
551	
552	| Part | Limit | Past the limit |
553	|---|---|---|
554	| All details from one register record, counted as the JSON text that we send | **600 bytes** | The whole record is refused. It is never cut, and no part of it is shown. The page explains this with its own message (ST-5) |
555	| All explanations of mistakes together | **5,000 bytes** | A mistake that no longer fits has only its code, such as `CIN_STATE`. No mistake is left out |
556	| The text of one entry that is not valid | **100 characters** | The rest becomes "…" |
557	
558	Which result belongs to which entry:
559	
560	- **An entry that is not valid** gets its own result, with its position in the request, even if the same entry was sent twice. So does a foreign company number, which is "Not supported" (ID-2).
561	- **A valid identifier** is matched by the identifier itself, and its result has no position. Repeats share one result.
562	
563	## 12. Performance and reliability
564	
```

</details>

<details>
<summary>Output of tool call 866 · 21:26:47</summary>

```text
1	// TEMPORARY: checks that Vercel's Mumbai servers can reach data.gov.in.
2	// It looks up one fixed company and ignores everything a visitor sends.
3	// Delete it after the hosting test. The real function will be api/lookup.js.
4	
5	import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
6	
7	const TEST_CIN = "L17110MH1973PLC019786"; // Reliance Industries Limited
8	const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
9	const TIME_LIMIT_MS = 8000;
10	
11	// Vercel calls this for GET requests to /api/hosting-check.
12	export async function GET() {
13	  // Work only on a preview, which needs a Vercel login. Anywhere else, pretend not to exist.
14	  if (process.env.VERCEL_ENV !== "preview") {
15	    return reply(404, { error: "Not found" });
16	  }
17	
18	  const formatValid = checkIdentifier(TEST_CIN, currentYearInIndia()).valid;
19	  const startedAt = Date.now();
20	  const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");
21	
22	  // Only our own fixed reason is logged, never an error message or an address.
23	  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);
24	
25	  return reply(200, {
26	    region: process.env.VERCEL_REGION ?? "unknown",
27	    cin: TEST_CIN,
28	    formatValid,
29	    outcome: result.outcome,
30	    reason: result.reason,
31	    companyName: result.companyName,
32	    companyStatus: result.companyStatus,
33	    durationMs: Date.now() - startedAt,
34	  });
35	}
36	
37	async function lookUp(cin) {
38	  const apiKey = process.env.DATA_GOV_IN_API_KEY;
39	  if (!apiKey) return noCompany("unavailable", "key_missing");
40	
41	  // This address contains the key, so it must never be logged or returned.
42	  const address = new URL(REGISTER_ADDRESS);
43	  address.search = new URLSearchParams({ "api-key": apiKey, format: "json", "filters[CIN]": cin, limit: "1" });
44	
45	  try {
46	    const response = await fetch(address, {
47	      signal: AbortSignal.timeout(TIME_LIMIT_MS),
48	      redirect: "error", // never follow a redirect, which could send the key to another site
49	    });
50	    if (response.status === 429) return noCompany("rate_limited", "too_many_requests");
51	    if (!response.ok) return noCompany("unavailable", `http_${response.status}`);
52	    return readRecord(await response.json(), cin);
53	  } catch (error) {
54	    // The error's message could contain the address, so we use only its type.
55	    if (error?.name === "TimeoutError") return noCompany("unavailable", "timeout");
56	    if (error instanceof SyntaxError) return noCompany("unavailable", "unreadable_reply");
57	    return noCompany("unavailable", "connection_failed");
58	  }
59	}
60	
61	function readRecord(body, cin) {
62	  if (body?.status !== "ok" || !Array.isArray(body.records)) return noCompany("unavailable", "unexpected_reply");
63	  if (body.records.length === 0) return noCompany("not_found", null);
64	
65	  const record = body.records[0];
66	  if (record?.CIN !== cin) return noCompany("unavailable", "different_company");
67	  return {
68	    outcome: "found",
69	    reason: null,
70	    companyName: String(record.CompanyName ?? ""),
71	    companyStatus: String(record.CompanyStatus ?? ""),
72	  };
73	}
74	
75	// The result when there is no company to show: what happened, then why.
76	function noCompany(outcome, reason) {
77	  return { outcome, reason, companyName: null, companyStatus: null };
78	}
79	
80	function reply(status, body) {
81	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
82	}
83	
```

</details>

### Claude · 30 December 2026, 21:26:51 IST

Now the tests that already exist for these scenarios, and Vercel's documentation on opening a protected Preview, logs and the firewall.

<details>
<summary>Tool call 867 · Bash: List the names of the existing tests for the lookup · 21:26:53</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && for f in tests/lookup-api.test.js tests/register.test.js tests/lookup.test.js tests/app.test.js; do echo "=== $f"; grep -nE "^\s*(describe|test|it)\(" "$f" | sed -E 's/, (async )?\(.*$//' | cut -c1-190; done
```

**description:** `List the names of the existing tests for the lookup`

</details>

<details>
<summary>Tool call 868 · Bash: Read Vercel's documentation about protected previews, logs and the firewall · 21:26:55</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; mkdir -p "$S/preview/docs" && cd "$S/preview/docs"; get(){ curl -sSL -m 30 -w "%{http_code} $1\n" "https://vercel.com/docs/$1.md" -o "$(echo "$1" | tr / _).md"; }; for p in deployment-protection/methods-to-bypass-deployment-protection/trusted-sources deployment-protection/methods-to-bypass-deployment-protection oidc cli/env cli/logs cli/firewall logs/runtime vercel-firewall/vercel-waf/rate-limiting; do get "$p"; done; ls -la | awk '{print $5, $9}'; echo "=== trusted sources"; grep -nE "development|default|header|token|create|setting" deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md | cut -c1-420 | head -50
```

**description:** `Read Vercel's documentation about protected previews, logs and the firewall`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 867 · 21:26:58</summary>

```text
=== tests/lookup-api.test.js
57:describe("accepted requests"
58:  test("a company and an LLP"
67:  test("T4: repeats are looked up once, after tidying"
73:  test("T38: 25 different identifiers, even with repeats, and never more than 3 at once"
89:describe("refused requests never reach the register"
101:    test(name
108:  test("a request that is too large"
113:  test("a form sent by another website"
121:  test("other methods: Vercel refuses what this file does not export"
126:describe("IN-14: an entry that is not valid gets its own answer, and never stops the others"
142:    test(name
155:  test("only bad entries: an answer for each, and no lookup at all"
163:  test("IN-11: bad entries do not use a place in the limit of 25"
170:  test("the log counts only real lookups, and never shows what was sent"
177:describe("IN-18: limits on one request"
182:  test("exactly 2,000 bytes are accepted, and 2,001 are not"
189:  test("an enormous request gets the same short reply"
197:    test(`the size is counted in bytes, not characters: ${character} takes ${size}`
210:  test("a request that says it is too large is refused without reading it"
217:  test("a request that gives a wrong size, or none that makes sense, is measured anyway"
224:  test("exactly 50 entries are accepted, and 51 are not, even if some are valid"
231:  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused"
235:  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue"
244:  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them"
258:  test("a refusal never repeats or logs what was sent"
268:describe("SEC-9: the size of a reply"
281:  test("50 entries with every possible mistake: at most 20,000 bytes"
289:  test("T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes"
303:  test("each entry that is not valid has its own result and position, but repeats of a valid number share one"
310:  test("when there is no room to explain everything, each entry still has its position and all its codes"
323:  test("an entry is repeated up to 100 characters, and its position says which one it was"
336:  test("a valid number among very many spaces is still accepted, and the spaces are not repeated"
341:  test("T95: a record that is too large is refused whole after one attempt, and the page is told why"
354:test("API-9: a redirect is never followed, so the key never reaches another site"
389:test("extra fields in the request change nothing"
394:describe("failed lookups"
395:  test("a missing key gives a normal reply, and the log says why"
403:  test("the visitor is told about rate limiting"
409:  test("some succeed and some fail"
=== tests/register.test.js
65:describe("a record is found"
66:  test("T23: gives only the details we show, never the address"
79:  test("T24: an LLP has no listing status or class"
89:  test("sends one exact request to the fixed address, with the key"
102:  test("SEC-9: a record of more than 600 bytes is refused whole"
118:  test("SEC-9: no detail is ever cut: it is given in full, or the whole record is refused"
133:  test("OUT-6: tidies state names"
141:  describe("OUT-5: registration dates"
152:      test(name
161:    test("CIN-17: \"today\" is the date in India, not the server's"
167:  test("T37: blank or missing details become null"
176:test("T32: an empty list means not found, after exactly one request"
182:describe("temporary failures get one retry"
192:    test(`T31: ${reason}, then success`
198:    test(`T30: ${reason} twice is unavailable, with no third request`
205:  test("API-4: the time limit also covers a reply that stops half way"
210:  test("API-5: waits before the retry"
218:describe("other failures are not retried"
232:    test(name
239:  test("T34: with no key, no request is sent"
247:describe("rate limiting"
248:  test("T33: a 429 is never retried, stops the rest, and keeps earlier results"
257:  test("API-6: a lookup waiting to retry does not send its retry"
266:describe("several lookups"
267:  test("T38: never more than 3 at once, and results keep their order"
283:  test("REL-4: one failure does not affect the others"
290:  test("T36: when every request hangs, everything still stops at the total limit"
301:  test("API-7: the total limit also shortens a request that has just started"
309:test("T40: the key and the address never appear in results, even when an error contains them"
=== tests/lookup.test.js
23:test("sends the identifiers to our own backend and nowhere else"
31:test("matches replies by identifier, not by position"
36:test("an identifier missing from the reply is unavailable"
40:describe("any failure gives \"unavailable\" for every identifier, and never throws"
50:    test(name
57:test("cancelling the request ends the wait"
65:test("UX-10: a request without a reply is closed after 60 seconds, and not before"
75:test("UX-10: the time limits in different files fit together"
86:test("T39: no file sent to the browser mentions the key or data.gov.in's API"
=== tests/app.test.js
96:describe("UX-4: the page never sends the same submission twice while it is running"
97:  test("repeated clicks during a slow lookup send one request"
108:  test("clicks that arrive before the button is turned off are ignored too"
115:  test("adding a blank line does not send the same numbers again"
128:describe("UX-4: the page never asks again about a number that is being looked up"
150:  test("1. A, then B, then A again while A is running"
164:  test("2. A, then an empty box, then A again"
176:  test("2. the same, when the answer arrives while the box is empty"
187:  test("3. A, then A and B: only B is asked about, and each answer reaches its own entry"
202:  test("4. A, then B, and B finishes first"
220:  test("5. A, then B, and A fails: B is not affected, and A can be tried again"
235:  test("5. A fails after the user has come back to it"
246:  test("6. the same numbers after the lookup has finished: nothing is asked again"
258:  test("IN-11: each check still covers at most 25 numbers, including those that are running"
267:  test("a number past the limit of 25 shows the lookup that an earlier check started"
277:  test("T87: answers also reach entries that are not on the page yet"
286:  test("the example replaces the text during a lookup: the button comes back, and old results do not"
297:  describe("UX-10: no reply within 35 seconds"
298:    test("the page stops waiting, says so, and can be used again"
310:    test("trying again does not repeat the lookup, and the late answer is used"
321:    test("a late answer is shown even if the user does nothing, and is remembered"
331:    test("a late answer does not touch newer results"
347:    test("trying again with another number asks only about that one"
360:    test("nothing waits for ever: after 60 seconds the request is closed, and the next try asks again"
378:    test("if the connection then fails, the next try asks again"
388:    test("an answer in time ends both limits"
400:describe("the button always comes back"
409:    test(name
419:  test("after a failed lookup, pressing Check tries again"
430:  test("a reply that breaks the drawing"
439:  test("entries with nothing to look up turn it off only while they are drawn"
448:test("T89: different text can be checked straight away, and only its answers are shown"
465:test("a new number added during a lookup is looked up too"
477:test("T90: checking again asks only for what failed"
487:test("the format results are on the page before the register replies"
```

</details>

<details>
<summary>Output of tool call 868 · 21:27:08</summary>

```text
200 deployment-protection/methods-to-bypass-deployment-protection/trusted-sources
200 deployment-protection/methods-to-bypass-deployment-protection
200 oidc
200 cli/env
200 cli/logs
200 cli/firewall
200 logs/runtime
200 vercel-firewall/vercel-waf/rate-limiting
 
0 .
0 ..
19035 cli_env.md
58420 cli_firewall.md
11626 cli_logs.md
7096 deployment-protection_methods-to-bypass-deployment-protection.md
17936 deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md
23379 logs_runtime.md
5390 oidc.md
8560 vercel-firewall_vercel-waf_rate-limiting.md
=== trusted sources
3:description: Let other Vercel projects and external services reach your protected deployments by presenting a verified OIDC token.
25:Trusted Sources control which workloads can reach this project's protected deployments: this project itself, other Vercel projects in the same team, and external services like GitHub Actions or GitLab CI. Every authorized caller authenticates with a short-lived OIDC token signed by its own identity provider, so you don't share a static secret or open the deployment to the public internet.
31:- **This project**: pinned at the top of the **Vercel Projects** list and labeled `(this project)`. By default it can call its own deployments within the same environment, and `development` can call preview so the Vercel CLI works without extra config. You can customize this with `from` and `to` rules.
33:- **External Services**: any non-Vercel workload that can issue OIDC tokens, such as GitHub Actions, GitLab CI, or Bitbucket Pipelines, added to the **External Services** list.
37:Each request from a trusted caller carries an OIDC token in the `x-vercel-trusted-oidc-idp-token` header. Vercel validates the token against its issuer, confirms the caller matches a rule on this project, and lets the request through Deployment Protection.
44:C->>V: Request with x-vercel-trusted-oidc-idp-token
45:V->>V: Verify token against issuer JWKS
53:1. The token's signature is valid for the configured issuer.
54:2. Every required claim you configured matches a value on the token.
57:If any check fails, the request falls through to the project's other Deployment Protection settings.
67:In addition, the `development` environment can call preview deployments. This is what lets the Vercel CLI reach a preview.
69:No other caller is allowed until you add it to Trusted Sources. When you add another Vercel project, the default is matching-environment only (development to preview is reserved for self-access). You can override either default with custom rules.
73:The **Vercel Projects** subgroup covers calls from one Vercel project to another in the same team. The calling project's function forwards its [Vercel OIDC token](/docs/oidc), and Vercel verifies the token against this project's trusted source list.
75:Secure Backend Access with OIDC Federation must be on in the calling project so Vercel attaches the token. It's on by default. If `getVercelOidcToken()` returns no token, check **Settings** > **Security** > **Secure Backend Access with OIDC Federation** on the calling project.
77:### Forward the OIDC token from your code
79:In the calling project's function, read the OIDC token with [`getVercelOidcToken`](/docs/oidc/reference#helper-libraries) from `@vercel/oidc` and forward it on the request. The helper resolves the token from `VERCEL_OIDC_TOKEN` in builds and local development, and from the request context inside Vercel Functions, so you don't read the header yourself:
88:    return new Response('Missing OIDC token', { status: 401 });
94:      headers: {
95:        'x-vercel-trusted-oidc-idp-token': oidcToken,
106:This project is always pinned to the top of **Vercel Projects** and labeled `(this project)`. By default, it can call its own deployments within the same environment, and the `development` environment can call preview deployments so the Vercel CLI works out of the box.
111:- Remove the development to preview default if you don't want CLI access.
116:1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
118:3. The editor opens with the default `from` and `to` rules prefilled. Tweak, add, or remove rules to match the access you want.
123:> Saved rules replace the defaults. If you still want production to reach
124:> production, preview to reach preview, or development to reach preview for CLI
127:To return to the default, open the menu on the same row and select **Reset to default**.
131:1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
135:5. The access rules editor prefills with the default `from` and `to` pairs (matching environments). Tweak, add, or remove rows to map environments on the trusted project to environments on this project.
148:The **External Services** subgroup covers any non-Vercel workload that signs OIDC tokens with its own issuer. For each service, you tell Vercel three things:
150:1. The provider's **issuer URL**, for example `https://token.actions.githubusercontent.com`. Vercel uses the issuer to discover the JWKS endpoint for token verification.
151:2. The **workload identity** that the token must prove. Every entry must include `aud`, plus at least one identity claim that scopes the workload (such as `repository` for GitHub Actions). The exact identity claims depend on the issuer.
154:On every incoming request, Vercel verifies the token's signature against the issuer's JWKS, checks every claim you configured against the token, and confirms the deployment's environment is allowed by the rule.
162:| GitHub Actions              | `https://token.actions.githubusercontent.com`                                         | `repository`, `repository_id`, `repository_owner`, `repository_owner_id`, or `sub` |
178:1. Go to **Settings** and select [**Deployment Protection**](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Fsettings%2Fdeployment-protection\&title=Go+to+Deployment+Protection+settings).
182:5. Optionally enter a **Workflow** name to match the `workflow` claim in your GitHub Actions OIDC token.
189:To require additional token claims, such as `environment`, `workflow_ref`, or `workflow_sha`, use the [Update Project API](/docs/rest-api/projects/update-an-existing-project) to configure `trustedSources.oidcProviders`. Map `https://token.actions.githubusercontent.com` to an array of rules. In each rule's `claims` object, map each claim to an array of accepted strings. Keep all required claims in the same rule so
219:Each claim you configure has a comma-separated list of accepted values. A token passes the claim check when, for every claim you list:
221:- The claim is present on the token.
222:- One of the token's values for that claim is in your accepted list.
228:### Attach the OIDC token from your code
230:The external service must attach its OIDC token to each outgoing request in the `x-vercel-trusted-oidc-idp-token` header.
239:      id-token: write
242:        id: token
245:            const token = await core.getIDToken();
246:            core.setSecret(token);
247:            core.setOutput('token', token);
250:            -H "x-vercel-trusted-oidc-idp-token: ${{ steps.token.outputs.token }}"
253:Calling `getIDToken()` without an argument uses the default audience `https://github.com/<org>`, which matches the audience the guided form configures. If you pass a custom audience, configure the same value under **Use a custom audience** in the dashboard.
259:  id_tokens:
265:      -H "x-vercel-trusted-oidc-idp-token: $VERCEL_OIDC_TOKEN"
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:27:12**

The docs confirm that a short-lived token from your CLI sign-in can open the Preview by default, with no setting to change. I'm next looking at how that token is issued, what the logs reveal, and the read-only firewall commands.



<details>
<summary>Tool call 869 · Bash: Read how the short-lived token works and how the logs command works · 21:27:13</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== env run / OIDC token"; grep -nE "env run|OIDC|12 hour|valid for|expire|writ(e|ing) to disk|without writing|development" cli_env.md oidc.md | cut -c1-330 | head -40; echo; echo "=== vercel logs"; sed -n '20,200p' cli_logs.md | cut -c1-420
```

**description:** `Read how the short-lived token works and how the logs command works`

</details>

<details>
<summary>Output of tool call 869 · 21:27:14</summary>

````text
=== env run / OIDC token
cli_env.md:23:To use your project's environment variables with local tools like `next dev` or `gatsby dev`, run `vercel env pull <file>`. Run it again after you update variables on Vercel. Before you reuse a file, check [when the CLI keeps local-only variables](#exporting-development-environment-variables).
cli_env.md:25:To run a command with environment variables without writing them to a file, use `vercel env run -- <command>`. This fetches the environment variables directly from your linked Vercel project and passes them to the specified command.
cli_env.md:29:Some frameworks make use of environment variables during local development through CLI commands like `next dev` or `gatsby dev`. The `vercel env pull` sub-command will export development environment variables to a local `.env.local` file or a different file of your choice.
cli_env.md:50:The CLI always refreshes `VERCEL_OIDC_TOKEN` from Vercel. It never keeps `VERCEL_ANALYTICS_ID`, `VERCEL_SPEED_INSIGHTS_ID`, or `VERCEL_WEB_ANALYTICS_ID` as local-only entries.
cli_env.md:166:vercel env set API_URL=https://api.example.com LOG_LEVEL=info --environment preview,development --type config
cli_env.md:250:The `vercel env run` sub-command runs any command with environment variables from your linked Vercel project, without writing them to a file. Use it to test with production-like settings without storing secrets on disk.
cli_env.md:253:vercel env run -- <command>
cli_env.md:256:Using `vercel env run` to run a command with
cli_env.md:257:development Environment Variables from your Vercel Project.
cli_env.md:260:vercel env run -- next dev
cli_env.md:263:Run the Next.js development server with development Environment Variables.
cli_env.md:266:vercel env run -e preview -- npm test
cli_env.md:272:vercel env run -e production -- next build
cli_env.md:278:vercel env run -e preview --git-branch feature-x -- next dev
cli_env.md:281:Run the development server with preview Environment Variables for a specific
cli_env.md:287:> flags for `vercel env run` and the command you want to
cli_env.md:292:The following options are available for `vercel env run`:
cli_env.md:294:- `-e, --environment`: Specify the environment to pull variables from. Defaults to `development`. Accepts `development`, `preview`, `production`, or the name of a [custom environment](/docs/deployments/environments#custom-environments).
cli_env.md:353:vercel env add DEV_API_KEY --environment development --value "sk_test_..." --sensitive --yes
oidc.md:2:title: OpenID Connect (OIDC) Federation
oidc.md:3:description: Replace long-lived credentials with short-lived OpenID Connect (OIDC) tokens, both when your Vercel deployments access other services and when your workloads access Vercel.
oidc.md:7:navTitle: "OIDC"
oidc.md:21:Long-lived credentials, such as access keys and API tokens, are a security risk: if one leaks, anyone who has it can use it until you notice and rotate it. OpenID Connect (OIDC) federation replaces them with short-lived tokens that identify the workload itself, such as a deployment or a CI/CD job. This approach is als
oidc.md:23:OIDC federation on Vercel works in two directions:
oidc.md:25:- **From Vercel to other services**: Vercel's OIDC Identity Provider (IdP) issues short-lived Vercel OIDC tokens to your builds and Vercel Functions. Cloud providers such as Amazon Web Services, Google Cloud Platform, and Microsoft Azure, and your own APIs, can trust these tokens and exchange them for short-lived cred
oidc.md:26:- **From your workloads to Vercel**: Vercel can trust the OIDC tokens that your workloads receive, from providers such as GitHub Actions or from Vercel itself, so those workloads can access Vercel without a long-lived access token. See [Authenticate to Vercel with OIDC](#authenticate-to-vercel-with-oidc).
oidc.md:30:- **No persisted credentials**: You don't copy long-lived access tokens into environment variables or CI/CD secrets. Each workload exchanges a short-lived OIDC token for the access it needs, so there's nothing to leak or rotate.
oidc.md:32:- **Local development access**: You can give local development environments short-lived Vercel OIDC tokens too, so long-lived credentials don't need to be stored locally. See [In Local Development](/docs/oidc/access-other-services#in-local-development).
oidc.md:34:## Choose how to use OIDC
oidc.md:38:[Access other clouds and APIs](/docs/oidc/access-other-services): Exchange the Vercel OIDC token for credentials on AWS, Google Cloud Platform, Microsoft Azure, or your own API.
oidc.md:48:## Authenticate to Vercel with OIDC
oidc.md:50:Any workload that has an OIDC token from an issuer you trust can authenticate to Vercel with that token, instead of a long-lived access token. This includes CI/CD jobs, such as GitHub Actions workflows, and Vercel deployments themselves. Vercel verifies each token's signature against the issuer's published keys and ch
oidc.md:54:Built-in apps are apps that Vercel provides, such as Turborepo CLI. You don't create or configure the app. Instead, you create an [OIDC policy](/docs/oidc/policies) that lets matching workloads exchange their OIDC tokens for a short-lived access token for the built-in app. Use a built-in app when it already does what 
oidc.md:58:Custom apps powering [Sign in with Vercel](/docs/sign-in-with-vercel) can authenticate to Vercel with an OIDC token instead of a client secret. You configure the issuers and claims to trust on the app itself, rather than with OIDC policies:
oidc.md:60:- [Configure OIDC-based authentication](/docs/sign-in-with-vercel/manage-from-dashboard#configure-oidc-based-authentication) for your app
oidc.md:61:- [Authenticate with an OIDC token](/docs/sign-in-with-vercel/authorization-server-api#authenticate-with-an-oidc-token) when you request a token

=== vercel logs

> **Note:**
>
> This page describes `vercel logs` in Vercel CLI v64.0.0 and later. For
> earlier versions, see
> [Removed and changed options](#removed-and-changed-options).

By default, you get the latest 100 records from the last 30 minutes for the linked project, across production, preview, and custom environments. How far back you can query, and which request fields you can filter, depend on your plan. See [runtime log limits](/docs/logs/runtime#limits) and [Observability Plus limitations](/docs/observability/observability-plus#limitations).

You can find more detailed logs on the [Logs](/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Flogs\&title=Open+Logs) page in the Vercel Dashboard.

## Usage

```bash title="terminal"
# Runtime logs from the last 30 minutes
vercel logs

# CDN request records with a 5xx status
vercel logs requests --query 'httpStatus >= 500'
```

Using the `vercel logs` command to view runtime logs or CDN request records.

## Unique options

These options only apply to the `vercel logs` command.

### Project

The `--project` option, shorthand `-p`, sets the project ID or name. It defaults to the linked project.

```bash title="terminal"
vercel logs --project my-app
```

### All projects

Use `-a, --all` to query every project on your team. Omit `--project`, `--deployment`, and `--next`. When you select JSON fields, include `projectId` to identify each project.

```bash title="terminal"
vercel logs function-invocations --all --since 1h
```

### Deployment

The `--deployment` option filters by a deployment ID or URL.

```bash title="terminal"
vercel logs --deployment dpl_xxxxx
```

### Environment

The `-e, --environment` option filters by deployment environment, including custom environments.

```bash title="terminal"
vercel logs --environment production
```

### Query

The `-q, --query` option filters results using Vercel's supported subset of [Kibana Query Language (KQL)](https://www.elastic.co/docs/reference/query-languages/kql).

```bash title="terminal"
vercel logs runtime --query 'level:error AND timeout'
```

Filtering runtime logs to error entries that mention "timeout".

The following KQL syntax is supported:

| Syntax                                                               | Description                                                       |
| -------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `field:value`                                                        | The field equals the value.                                       |
| `field:(a OR b)`                                                     | The field matches any listed value.                               |
| `field:*`                                                            | The field is present.                                             |
| `field != value`                                                     | The field does not equal the value.                               |
| `field > value`, `field >= value`, `field < value`, `field <= value` | Compare a numeric field on request records, such as `httpStatus`. |
| `field:*text*`                                                       | The field value contains `text`.                                  |
| `AND`, `OR`, `NOT`                                                   | Combine clauses.                                                  |
| `(...)`                                                              | Group clauses.                                                    |

When you write a query:

| Rule         | Description                                                                                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quoting      | Wrap the complete query in single quotes. Double-quote values that contain spaces or KQL-reserved characters, including request IDs that contain colons. |
| Runtime logs | A bare word searches the message, case-insensitive. Multiple bare words combine with `AND`.                                                              |
| `requestId`  | Uses the query time window. When the request is older than 30 minutes, widen the window with [`--since`](#since).                                        |
| Fields       | Run `vercel logs runtime --help`, `vercel logs requests --help`, or `vercel logs function-invocations --help` to list the fields you can filter.         |

### Since

The `--since` option, shorthand `-s`, sets the start of the time window. You can use a relative duration such as `1h` or `30m`, an ISO 8601 timestamp, or `now`. If you omit it, the window starts 30 minutes before `--until`, or 30 minutes before now.

```bash title="terminal"
vercel logs --since 2h
```

### Until

The `--until` option, shorthand `-u`, sets the end of the time window. It accepts the same values as `--since`. If you omit it, the command uses the current time.

```bash title="terminal"
vercel logs --since 2026-01-15T10:00:00Z --until 2026-01-15T11:00:00Z
```

### Limit

The `-n, --limit` option sets the maximum number of records to return. The default is 100, and the maximum is 10,000.

```bash title="terminal"
vercel logs --limit 500
```

### Next

The `--next` option continues a previous query. The cursor keeps the team, project, filter, and time window.

When the query matches more records than the command returned, table output prints a `Next page:` command. With `--json`, pass the summary line's `pagination.next` value. You can change `--limit` on the next page. Passing `--next` together with `--all`, `--project`, `--deployment`, `--environment`, `--query`, `--since`, or `--until` fails with a usage error.

```bash title="terminal"
vercel logs --next <cursor>
```

### JSON

The `--json` option prints one JSON object per line.

- Each record uses a `type` of `"log"`, `"request"`, or `"invocation"`. Read fields under `.data`.
- The last line is a `summary` with `recordsReturned`, `timeRange`, `pagination` (`hasMore` and `next`), and `excludedIntervals`.

An empty result prints only the summary line.

```bash title="terminal"
vercel logs runtime --query 'level:error' --json | jq 'select(.type == "log") | .data'
```

Printing runtime logs as JSON Lines and reading each record with `jq`.

[`--non-interactive`](/docs/cli/global-options#non-interactive) implies `--json`.

### Select JSON fields

Use `--fields <FIELDS>` with `--json` to select a comma-separated list of fields. You can repeat the option. Run the subcommand with `--help` to list its fields.

With `--json --records-only`, stdout contains one unwrapped record per line. The CLI sends the summary and warnings to stderr. Repeat `--fields` and `--records-only` with `--next` to keep the same output format.

```bash title="terminal"
vercel logs function-invocations --json --fields invocationId,functionDurationMs,errorCode --records-only
```

## Removed and changed options

The options and arguments in this table are from earlier versions. Use the replacement instead. If you pass one of them, the command prints the replacement.

| Old usage                    | Replacement                                                              |
| ---------------------------- | ------------------------------------------------------------------------ |
| `--search <text>`            | `--query` with a bare word, for example `--query 'timeout'`.             |
| `--level error`              | `--query 'level:error'`.                                                 |
| `--source serverless`        | `--query 'source:function'`.                                             |
| `--source static`            | Static and CDN traffic is in `vercel logs requests`.                     |
| `--status-code 500`          | `vercel logs requests --query 'httpStatus:500'`.                         |
| `--status-code 5xx`          | `vercel logs requests --query 'httpStatus >= 500 AND httpStatus < 600'`. |
| `--request-id <id>`          | `--query 'requestId:"<id>"'`.                                            |
| `--branch <name>`            | No longer supported. Remove it from the command.                         |
| `--expand`                   | Removed. The command shows full runtime messages by default.             |
| `--no-follow`, `--no-branch` | Removed. The command runs a query for the time window you set.           |
| Positional deployment, `-d`  | `--deployment`. The `-d` shorthand is now always `--debug`.              |
| `-j` shorthand for JSON      | `--json`.                                                                |

`--search`, `--source`, `--branch`, `--expand`, and `-j` fail with a usage error. In v65.12.0 and later, the command still runs the other options and a positional deployment as their replacement, and prints a warning. A value or combination that the command can't convert, such as `--level` with `--status-code`, fails with a usage error.

`--follow` is deprecated. The command prints a warning and returns the query results instead of streaming.

## Examples

Show production runtime errors from the last hour:

```bash title="terminal"
vercel logs runtime --environment production --query 'level:error' --since 1h
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

<details>
<summary>Tool call 870 · Bash: Read what Vercel's runtime logs show and which firewall commands only read · 21:27:15</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== runtime logs: what is kept, for how long, and what is shown"; grep -nEi "hobby|retention|1 hour|outgoing|external api|url|query|header|duration|request id|search param|redact|sensitive" logs_runtime.md | cut -c1-420 | head -60; echo; echo "=== firewall commands that only read"; grep -nE "^#+ |vercel firewall [a-z-]+( [a-z-]+)?" cli_firewall.md | cut -c1-150 | head -90
```

**description:** `Read what Vercel's runtime logs show and which firewall commands only read`

</details>

<details>
<summary>Output of tool call 870 · 21:27:15</summary>

```text
=== runtime logs: what is kept, for how long, and what is shown
4:url: "https://vercel.com/docs/logs/runtime"
15:search_with_vercel_cli: "npx vercel@latest docs search \"<query>\""
16:search_kb_with_vercel_cli: "npx vercel@latest kb search \"<query>\""
69:Run [`vercel logs`](/docs/cli/logs) from your linked project directory. By default, it shows the latest 100 runtime log entries from the last 30 minutes. Use `--query` to filter entries and `--since` to look further back:
72:vercel logs --environment production --query 'level:error' --since 1h
119:Like host and routes, you can filter your logs based on deployment URLs.
127:| **[Vercel Functions](/docs/functions)**            | Logs generated from your Vercel Functions invocations. Log details include additional runtime Request Id details and other basic info |
137:`requestType` is a Logs search filter that Vercel derives from other request fields, not a field you can query directly. To query logs from the CLI, see the [`vercel logs` query options](/docs/cli/logs#query).
139:Cron jobs created with [Vercel Schedules](/docs/schedules) send `user-agent: vercel-cron/1.0` only to path targets, so only path-target runs match `requestType:cron`. To audit cron executions, use [Vercel Schedules](/docs/schedules), or read the schedule request headers in your handler. See [Request headers](/docs/schedules/handle-runs#request-headers) and [Reading the cron schedule header](/docs/schedules/cron-j
147:You can filter your logs based on the actual URL path requested by users. Request Path shows the specific path that was accessed (e.g., `/blog/my-post`), unlike [Route](#route), which shows the pattern (e.g., `/blog/[slug]`). This is useful for debugging specific requests or analyzing traffic to particular URLs.
185:| **[requestPath](#request-path)** | The actual URL path requested (e.g., `/blog/my-post`)                             |
220:| **Request Id**         | Unique identifier of request created only for runtime logs                                                                                                                                                     |
222:| **Search Params**      | Search parameters of the request path                                                                                                                                                                          |
230:| **Middleware**         | Metadata about middleware execution such as location and duration                                                                                                                                              |
231:| **Function**           | Metadata about function execution including function name, location, runtime, duration, memory usage, and start type                                                                                           |
234:| **Outgoing Requests**  | Sub-requests made during the function execution                                                                                                                                                                |
245:You can share a log entry with other [team members](/docs/rbac/managing-team-members) to view the particular log and context you are looking at. Click on the log you want to share, copy the current URL of your browser, and send it to team members through the medium of your choice.
247:You can also build a Logs URL to open a filtered view or a specific request. Project Logs URLs use the following format:
253:To link to a project's Logs without fixing the team or project in the URL, use the dashboard deep-link route with an encoded path: `https://vercel.com/d?to=%2F%5Bteam%5D%2F%5Bproject%5D%2Flogs&title=Logs`.
255:Logs URLs accept these query parameters:
259:| `search`               | URL-encoded Logs search filter, such as `level:error` or `requestId:"iad1::..."`. Use `search` for the filter. The dashboard ignores `query`. |
263:| `selectedLogId`        | Request ID to open in the request details panel.                                                                                              |
265:Presets longer than your plan's retention are trimmed. `maximum` uses the longest window your plan allows: 1 hour on Hobby, 1 day on Pro, 3 days on Enterprise, and 14 days with Observability Plus. See [Limits](#limits).
267:For example, this URL opens project Logs filtered to errors in the last hour:
273:This URL opens project Logs for a specific request, with the request ID in double quotes:
281:Logs are streamed. Each `log` output can be up to 256KB, and each request can log up to 1MB of data in total, with a limit of 256 individual log lines per request. If you exceed the log entry limits, you can only query the most recent logs.
285:| Plan                                   | Retention time  |
287:| **Hobby**                              | 1 hour of logs  |
298:> plans](/docs/plans/hobby#upgrading-to-pro). For example, if you upgrade from
299:> [Hobby](/docs/plans/hobby) to [Pro](/docs/plans/pro-plan), you will have access to

=== firewall commands that only read
25:## Usage
45:## Overview
47:### `overview`
52:vercel firewall overview
55:Using the `vercel firewall overview` command to show firewall configuration and recent activity.
67:# Show configuration and recent activity
68:vercel firewall overview
70:# Report the same data as JSON
71:vercel firewall overview --json
74:### `status`
79:vercel firewall status
82:Using the `vercel firewall status` command to show firewall configuration in execution order.
91:## Traffic
101:| `vercel firewall traffic list`                       | Succeeds on every team plan. The default window is the last 24 hours.                    
102:| `vercel firewall traffic list --since 1h`            | Succeeds. The window starts inside retention.                                            
103:| `vercel firewall traffic list --since 7d`            | Requires Observability Plus.                                                             
104:| `vercel firewall traffic list --since 5d --until 4d` | Requires Observability Plus. The window is one day long, but it starts before retained da
116:### `traffic list`
121:vercel firewall traffic list
124:Using the `vercel firewall traffic list` command to show requests by firewall action and the top clients behind them.
147:  vercel firewall traffic inspect <dimension> <value>
170:# Show traffic from the last day
171:vercel firewall traffic list
173:# Show the last hour, with the top 20 rows per list
174:vercel firewall traffic list --since 1h --limit 20
176:# Show which countries and user agents denied traffic came from
177:vercel firewall traffic list --action deny --dimension country --dimension user-agent
179:# Scope the report to the period and rule of one alert
180:vercel firewall traffic list --alert al_abc123
183:### `traffic inspect`
188:vercel firewall traffic inspect <dimension> <value>
191:Using the `vercel firewall traffic inspect` command to show one traffic dimension value in detail.
230:# Inspect one client IP
231:vercel firewall traffic inspect ip 1.2.3.4
233:# See which IPs a rule acted on
234:vercel firewall traffic inspect rule rule_abc123 --group-by ip
236:# Inspect a path over the last week
237:vercel firewall traffic inspect path /api/checkout --since 7d
239:# Narrow one client to what the firewall denied
240:vercel firewall traffic inspect ip 1.2.3.4 --action deny
246:Error: No firewall traffic for IP Address "9.9.9.9" in this window. Run vercel firewall traffic list to see which values have traffic, or widen th
249:## Alerts
253:### `alerts list`
258:vercel firewall alerts list
261:Using the `vercel firewall alerts list` command to list recent firewall alerts.
273:# List alerts from the last day
274:vercel firewall alerts list
276:# List alerts from the last week
277:vercel firewall alerts list --since 7d
280:### `alerts inspect`
285:vercel firewall alerts inspect <alert-id>
288:Using the `vercel firewall alerts inspect` command to show one alert in detail.
298:# Inspect an alert by id
299:vercel firewall alerts inspect al_abc123
304:## Persistent actions
308:### `persistent-actions list`
313:vercel firewall persistent-actions list
316:Using the `vercel firewall persistent-actions list` command to list actions applied to specific clients.
329:# List actions from the last hour
330:vercel firewall persistent-actions list
332:# Widen the window and show more rows
333:vercel firewall persistent-actions list --since 6h --limit 50
336:### `persistent-actions inspect`
341:vercel firewall persistent-actions inspect <ip>
344:Using the `vercel firewall persistent-actions inspect` command to show one action in detail.
359:# Inspect the most recent action for an IP
360:vercel firewall persistent-actions inspect 51.158.168.18
362:# Pick one of several actions for the same IP
363:vercel firewall persistent-actions inspect 51.158.168.18 --host vercel.com --action challenge
365:# Include the paths the client requested
366:vercel firewall persistent-actions inspect 51.158.168.18 --paths
371:## Custom rules
375:### `rules list`
380:vercel firewall rules list
383:Using the `vercel firewall rules list` command to list all rules.
394:# List all rules
395:vercel firewall rules list
397:# Show full details
398:vercel firewall rules list --expand
401:### `rules inspect`
406:vercel firewall rules inspect <name-or-id>
409:Using the `vercel firewall rules inspect` command to show a rule's full configuration.
419:# Inspect by name
420:vercel firewall rules inspect "Block bots"
422:# Inspect by ID
423:vercel firewall rules inspect rule_abc123
425:# Inspect a managed bot rule
426:vercel firewall rules inspect bot-protection
429:### `rules add`
434:vercel firewall rules add [name] [options]
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 21:27:20 IST

Runtime logs are kept for only one hour on the free plan, so I'll look at them now, before testing. I'll read the current firewall settings in the same step.

<details>
<summary>Tool call 871 · PowerShell: Read which details the log commands can show · 21:27:22</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
"=== help: requests"; cmd /c "vercel logs requests --help 2>&1" | Out-String -Width 220
"=== help: function-invocations"; cmd /c "vercel logs function-invocations --help 2>&1" | Out-String -Width 220
```

**description:** `Read which details the log commands can show`

**timeout:** `60000`

</details>

<details>
<summary>Tool call 872 · PowerShell: Read the last hour of logs before testing, and the firewall command's help · 21:27:25</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"=== function runs in the last hour, before my tests"
cmd /c "vercel logs function-invocations --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1000 | ForEach-Object { $_.Substring(0, [Math]::Min(6000, $_.Length)) }
"=== runtime messages in the last hour"
cmd /c "vercel logs runtime --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1000 | ForEach-Object { $_.Substring(0, [Math]::Min(4000, $_.Length)) }
"=== firewall help"; cmd /c "vercel firewall status --help 2>&1" | Out-String -Width 200
```

**description:** `Read the last hour of logs before testing, and the firewall command's help`

**timeout:** `60000`

</details>

<details>
<summary>Tool call 873 · Bash: Read what one log entry contains and which rate limits the free plan offers · 21:27:26</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; echo "=== what one log entry shows"; sed -n '205,240p' logs_runtime.md | cut -c1-520; echo "=== rate limit on the free plan"; grep -nEi "hobby|per project|included|1,000,000|window|key" vercel-firewall_vercel-waf_rate-limiting.md | cut -c1-360 | head -30
```

**description:** `Read what one log entry contains and which rate limits the free plan offers`

</details>

<details>
<summary>Output of tool call 871 · 21:27:27</summary>

```text
2026-12-30 21:27:24
=== help: requests

▲ vercel logs requests [options]
Display CDN request records

Defaults: linked project, all environments, latest 100 requests, last 30m.
Display HTTP status, method, cache result, request ID, and host and path.
Display the selected requests from newest to oldest.
Use --since 1h for the last hour; --until 1h ends one hour ago.
Without --since, the window is the 30m before --until (or now). Start must be
before end.
Time bounds use [since, until): start is inclusive and end is exclusive.
--query 'requestId:"<request-id>"' uses the same window; set --since and --until
as needed.
Query context and Next page commands are printed on stderr.
--json prints typed lines ending with a summary; --non-interactive implies
--json.
With --records-only, stdout contains only records. Read the summary and warnings
from stderr.
--next keeps the original target, filter, and window, and uses the team in the
cursor.
Paging is best-effort: records sharing a timestamp at a page boundary can repeat
or be skipped.
Background function executions are always excluded, even if a filter selects
them.
Use vercel logs function-invocations to display them.
--all queries every project in the team (--scope, the linked project's team, or
your default team).
Each row then shows its project. JSON records include projectId by default; add
it to --fields to distinguish projects.
Team-owned projects only.

Options:
  -a, --all                        Query across all projects in the team
  --deployment <DEPLOYMENT>        Filter to a deployment ID or URL
  -e, --environment <ENVIRONMENT>  Filter by environment, including custom
                                   environments
  --fields <FIELDS>                Select JSON output fields (comma-separated,
                                   repeatable; requires --json)
  --json                           Output JSON Lines (typed records and summary;
                                   combine with --fields or --records-only)
  -n, --limit <NUMBER>             Limit returned requests (default: 100, max:
                                   10000)
  --next <CURSOR>                  Continue a previous query from its summary's
                                   next value
  -p, --project <NAME_OR_ID>       Select a project (default: linked project)
  -q, --query <EXPRESSION>         Filter requests with KQL-inspired syntax
  --records-only                   Print unwrapped JSON records on stdout and
                                   summary on stderr (requires --json)
  -s, --since <TIME>               Start time (inclusive): ISO 8601, relative,
                                   or now (default: 30m before the end)
  -u, --until <TIME>               End time (exclusive): ISO 8601, relative, or
                                   now (default: now)

Common --query fields:
  projectId          string; example: projectId:prj_xxxxx
  environment        string; example: environment:production
  deploymentId       string; example: deploymentId:dpl_xxxxx
  requestId          string; example: requestId:"<request-id>"
  requestHostname    string; example: requestHostname:my-app.vercel.app
  requestPath        string; example: requestPath:*checkout*
  requestMethod      string; example: requestMethod:POST
  httpStatus         number; example: httpStatus >= 500
  route              string; example: route:/api/checkout
  cacheResult        string; example: cacheResult:MISS
  edgeNetworkRegion  string; example: edgeNetworkRegion:iad1
  service            string; example: service:api

  Additional public fields supported by the API are accepted.

Filter syntax (KQL-inspired):
  field:value          Match a value
  field:(a OR b)       Match either value
  field:*              Match records where the field is present
  field != value       Exclude a value
  field:*text*         Match text within a string field
  >, >=, <, <=         Compare numeric fields
  AND, OR, NOT, (...)  Combine expressions

  Use field expressions; bare-text search is unavailable for requests.
  Use the requestId value from a request record; quote IDs that contain colons.
  Double quote field values that contain spaces or reserved characters.
  Quotes work only in field values.
  Wildcards support prefix, suffix, and contains matching.
  Infix wildcards are unavailable.
  --deployment and --environment combine with --query using AND.

JSON output fields:
  timestamp, projectId, requestId, deploymentId, environment,
  requestHostname, requestPath, requestMethod, httpStatus, route,
  pathType, cacheResult, edgeNetworkRegion, service,
  clientIpCountry, clientUserAgent, wafAction

  Pass comma-separated names to --fields (repeatable; requires --json).
  Names are case-sensitive top-level keys.

Global Options: See `vercel --help`

Examples:
  Display recent CDN requests
    vercel logs requests

  Display recent CDN requests across all projects in the team
    vercel logs requests --all

  Find requests with server errors
    vercel logs requests --query 'httpStatus >= 500 AND httpStatus < 600'

  Find POST requests with cache misses
    vercel logs requests --query 'requestMethod:POST AND cacheResult:MISS'

  Find requests for checkout paths
    vercel logs requests --query 'requestPath:*checkout*'

  Find production server errors
    vercel logs requests --environment production --query 'httpStatus >= 500 AND httpStatus < 600'

  Output request records as JSON Lines
    vercel logs requests --query 'httpStatus >= 500' --json

  Output selected request fields across all projects (summary on stderr)
    vercel logs requests --all --query 'httpStatus >= 500' --json --fields projectId,requestId,requestPath --records-only

=== help: function-invocations

▲ vercel logs function-invocations [options]
Display function invocations

Defaults: linked project, all environments, latest 100 invocations, last 30m.
Display HTTP status, method, duration, path type, request ID, and host and path.
An error code, such as [timeout], follows the path when one was reported.
Use --json for Active CPU, memory, and the other measures.
Background function executions, such as ISR revalidations, are included.
Middleware invocations are excluded.
Display the selected invocations from newest to oldest.
Use --since 1h for the last hour; --until 1h ends one hour ago.
Without --since, the window is the 30m before --until (or now). Start must be
before end.
Time bounds use [since, until): start is inclusive and end is exclusive.
--query 'requestId:"<request-id>"' uses the same window; set --since and --until
as needed.
Query context and Next page commands are printed on stderr.
--json prints typed lines ending with a summary; --non-interactive implies
--json.
With --records-only, stdout contains only records. Read the summary and warnings
from stderr.
--next keeps the original target, filter, and window, and uses the team in the
cursor.
Paging is best-effort: records sharing a timestamp at a page boundary can repeat
or be skipped.
Older windows may require Observability Plus.
--all queries every project in the team (--scope, the linked project's team, or
your default team).
Each row then shows its project. JSON records include projectId by default; add
it to --fields to distinguish projects.
Team-owned projects only.

Options:
  -a, --all                        Query across all projects in the team
  --deployment <DEPLOYMENT>        Filter to a deployment ID or URL
  -e, --environment <ENVIRONMENT>  Filter by environment, including custom
                                   environments
  --fields <FIELDS>                Select JSON output fields (comma-separated,
                                   repeatable; requires --json)
  --json                           Output JSON Lines (typed records and summary;
                                   combine with --fields or --records-only)
  -n, --limit <NUMBER>             Limit returned invocations (default: 100,
                                   max: 10000)
  --next <CURSOR>                  Continue a previous query from its summary's
                                   next value
  -p, --project <NAME_OR_ID>       Select a project (default: linked project)
  -q, --query <EXPRESSION>         Filter function invocations with KQL-inspired
                                   syntax
  --records-only                   Print unwrapped JSON records on stdout and
                                   summary on stderr (requires --json)
  -s, --since <TIME>               Start time (inclusive): ISO 8601, relative,
                                   or now (default: 30m before the end)
  -u, --until <TIME>               End time (exclusive): ISO 8601, relative, or
                                   now (default: now)

Common --query fields:
  projectId           string; example: projectId:prj_xxxxx
  environment         string; example: environment:production
  deploymentId        string; example: deploymentId:dpl_xxxxx
  requestId           string; example: requestId:"<request-id>"
  invocationId        string; example: invocationId:"<invocation-id>"
  pathType            string; example: pathType:background_func
  errorCode           string; example: errorCode:timeout
  httpStatus          number; example: httpStatus >= 500
  route               string; example: route:/api/checkout
  requestPath         string; example: requestPath:*checkout*
  requestMethod       string; example: requestMethod:POST
  functionStartType   string; example: functionStartType:cold
  functionRegion      string; example: functionRegion:iad1
  runtime             string; example: runtime:nodejs22.x
  functionDurationMs  number; example: functionDurationMs >= 10000
  functionCpuTimeMs   number; example: functionCpuTimeMs >= 1000
  peakMemoryMb        number; example: peakMemoryMb >= 512

  Common values:
    pathType:          func, streaming_func, background_func, edge,
                       edge-function, partial_prerender, prerender
    errorCode:         general, timeout, system, system_startup, throttle
                       (empty when the invocation reported no error)
    functionStartType: cold, hot, prewarmed

  errorCode is always present, so errorCode:* matches every invocation.
  Use errorCode != "" to find invocations that reported an error.
  One request can have several records, such as two ISR revalidations,
  and with Fluid compute several requests can share one invocationId,
  so neither ID identifies a record.

  Durations are in milliseconds and memory is in megabytes.
  Unrecorded measures are -1, so pair an upper bound with >= 0:
  functionDurationMs < 100 AND functionDurationMs >= 0.
  Additional public fields supported by the API are accepted.

Filter syntax (KQL-inspired):
  field:value          Match a value
  field:(a OR b)       Match either value
  field:*              Match records where the field is present
  field != value       Exclude a value
  field:*text*         Match text within a string field
  >, >=, <, <=         Compare numeric fields
  AND, OR, NOT, (...)  Combine expressions

  Use field expressions; bare-text search is unavailable for function
  invocations.
  Use the requestId value from a request or log record; quote IDs that contain
  colons.
  Double quote field values that contain spaces or reserved characters.
  Quotes work only in field values.
  Wildcards support prefix, suffix, and contains matching.
  Infix wildcards are unavailable.
  --deployment and --environment combine with --query using AND.

JSON output fields:
  timestamp, projectId, requestId, invocationId, deploymentId,
  environment, requestHostname, requestPath, requestMethod,
  httpStatus, route, pathType, runtime, functionRegion,
  functionStartType, edgeNetworkRegion, errorCode,
  clientUserAgent, workflowRunId, workflowStepId,
  functionDurationMs, ttfbMs, billedDurationMs, functionCpuTimeMs,
  peakMemoryMb, provisionedMemoryMb, coldStartDurationMs

  Pass comma-separated names to --fields (repeatable; requires --json).
  Names are case-sensitive top-level keys.

Global Options: See `vercel --help`

Examples:
  Display recent function invocations
    vercel logs function-invocations

  Display recent function invocations across all projects in the team
    vercel logs function-invocations --all

  Find background function executions that reported an error
    vercel logs function-invocations --query 'pathType:background_func AND errorCode != ""'

  Find invocations that timed out
    vercel logs function-invocations --query 'errorCode:timeout'

  Find invocations that ran for 10 seconds or more
    vercel logs function-invocations --query 'functionDurationMs >= 10000'

  Find the invocations of one request
    vercel logs function-invocations --query 'requestId:"<request-id>"'

  Output selected invocation fields as JSON Lines
    vercel logs function-invocations --json --fields invocationId,functionDurationMs,errorCode

  Output selected invocation fields as unwrapped JSON Lines (summary on stderr)
    vercel logs function-invocations --json --fields invocationId,functionDurationMs,errorCode --records-only
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 872 · 21:27:34</summary>

```text
=== function runs in the last hour, before my tests

{"status":"error","reason":"not_linked","message":"Your codebase isn't linked to a project on Vercel. Run `vercel link`, select a project with --scope <team> --project <name>, or pass --scope <team> --all for team-wide logs.","cliVersion":"69.11.1","invocationId":"fd471784-c270-481f-9e41-742a72d521ff"}

=== runtime messages in the last hour

{"status":"error","reason":"not_linked","message":"Your codebase isn't linked to a project on Vercel. Run `vercel link`, select a project with --scope <team> --project <name>, or pass --scope <team> --all for team-wide logs.","cliVersion":"69.11.1","invocationId":"956d066d-269c-4a9e-915a-a5ff71572559"}

=== firewall help

▲ vercel firewall status [options]
Show firewall configuration in execution order, including managed rulesets and
bypass paths

Options:
  --json                      Output as JSON
  -p, --project <NAME_OR_ID>  Project name or ID (default: linked project)

Global Options: See `vercel --help`

Examples:
  Show firewall status
    vercel firewall status
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 873 · 21:27:35</summary>

```text
=== what one log entry shows
> `message` and `requestPath`
> field. Other fields can be filtered using the left sidebar or the filters in
> the search bar.

## Log details

You can view details for each request to analyze and improve your debugging experience. When you click a log from the list, the following details appear in the right sidebar:

| **Info**               | **Description**                                                                                                                                                                                                |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Request Method**     | The HTTP method used (GET, POST, etc.)                                                                                                                                                                         |
| **Request Path**       | Request path of the log                                                                                                                                                                                        |
| **Time**               | Timestamp at which the log was recorded in UTC                                                                                                                                                                 |
| **Status Code**        | HTTP status code for the log message                                                                                                                                                                           |
| **Host**               | Name of the [domain](/docs/domains) or subdomain for which the log was generated                                                                                                                               |
| **Request Id**         | Unique identifier of request created only for runtime logs                                                                                                                                                     |
| **Request User Agent** | Name of the browser from which the request originated                                                                                                                                                          |
| **Search Params**      | Search parameters of the request path                                                                                                                                                                          |
| **Region**             | The edge region where the request was processed                                                                                                                                                                |
| **Firewall**           | If request was allowed through firewall                                                                                                                                                                        |
| **Vercel Cache**       | The Vercel CDN Cache status, see [`x-vercel-cache`](/docs/caching/cache-status) for the possible values.                                                                                                       |
| **Cache Reason**       | Why the response missed, bypassed, or served stale. Shown for static, ISR, and PPR requests, and for function responses the CDN declined to store. See [Cache Status and Reasons](/docs/caching/cache-status). |
| **Cache Age**          | For ISR responses, how long ago the served cache entry was generated                                                                                                                                           |
| **Cache TTL**          | For ISR responses, how long the cache entry stays fresh before it revalidates                                                                                                                                  |
| **PPR State**          | The [PPR state](/docs/partial-prerendering/ppr-state) for Partial Prerendering routes (`Static`, `Partial`, `Dynamic`)                                                                                         |
| **Middleware**         | Metadata about middleware execution such as location and duration                                                                                                                                              |
| **Function**           | Metadata about function execution including function name, location, runtime, duration, memory usage, and start type                                                                                           |
| **Deployment**         | Metadata about the deployment that produced the logs including id, environment, and branch                                                                                                                     |
| **Events**             | Timeline of events during the request with timing information                                                                                                                                                  |
| **Outgoing Requests**  | Sub-requests made during the function execution                                                                                                                                                                |
| **Log Messages**       | The bottom panel shows a list of log messages produced in chronological order                                                                                                                                  |

### Show additional logs

Towards the end of the log results window is a button called **Show New Logs**. By default, it is set to display log results for the past **30 minutes**.

=== rate limit on the free plan
29:> Rate limit counters are tracked on a per-region basis; traffic matching a given rate limit key in multiple regions can exceed the limit you configure for any single region.
53:   4. Select Fixed Window (all plans) or Token Bucket (Enterprise) for the limiting strategy
57:1. Update the **Time Window** field as needed (defaults to 60s) and the **Request Limit** field as needed (defaults to 100 requests)
58:   - The **Request Limit** defines the maximum number of requests allowed in the selected time window from a common source
59:2. Select the key(s) from the request's source that you want to match against
88:A request counts toward the limit only when its response matches all of the rule's response conditions. If the rule has more than one condition group joined by **OR**, the response conditions apply no matter which group the request matched. Response conditions require at least one request condition and the **Fixed Window** algorithm. If the rule uses **To
94:| Resource               | Hobby                                 | Pro                                   | Enterprise                                           |
96:| Included counting keys | IP, JA4 Digest                        | IP, JA4 Digest                        | IP, JA4 Digest, User Agent and arbitrary Header keys |
97:| Counting algorithm     | Fixed window                          | Fixed window                          | Fixed window, Token bucket                           |
98:| Counting window        | Minimum: **10s**, Maximum: **10mins** | Minimum: **10s**, Maximum: **10mins** | Minimum: **10s**, Maximum: **1hr**                   |
99:| Number of rules        | 1 per project                         | 40 per project                        | 250 per project                                      |
100:| Included requests      | 1,000,000 Allowed requests            | Usage-based                           | Custom                                               |
102:Hobby projects can have one WAF Rate Limiting rule within their total of 3 [custom firewall rules](/docs/vercel-firewall/vercel-waf/custom-rules).
104:On the Pro plan, rate limiting rules in [Priority projects](/docs/vercel-firewall/priority-projects#rate-limiting-counting-keys) can also use the User Agent and Header counting keys. The Token bucket counting algorithm requires the Enterprise plan. Rate limiting rules count toward the project's custom rule limit, which is [higher for Priority projects](/
110:| Resource | Price | Included (Pro) |
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 21:27:37 IST

The commands need the team's name as well. That works without linking anything, so I'll read the logs and the firewall settings again with it.

<details>
<summary>Tool call 874 · PowerShell: Read the last hour of logs and the current firewall settings, reading only · 21:27:41</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
"=== function runs in the last hour, before my tests"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(7000, $_.Length)) }
"=== runtime messages in the last hour"
cmd /c "vercel logs runtime --scope first-byte3 --project cin-checker --since 1h --limit 200 --non-interactive 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(4000, $_.Length)) }
"=== firewall settings"
cmd /c "vercel firewall status --scope first-byte3 --project cin-checker --json 2>&1" | Out-String -Width 1500 | ForEach-Object { $_.Substring(0, [Math]::Min(5000, $_.Length)) }
"files here: " + ((Get-ChildItem -Force | Select-Object -ExpandProperty Name) -join ', ')
```

**description:** `Read the last hour of logs and the current firewall settings, reading only`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 874 · 21:27:52</summary>

```text
2026-12-30 21:27:42
=== function runs in the last hour, before my tests

{"status":"error","reason":"plan_upgrade_required","message":"Function invocations in this window require Observability Plus.","hint":"Check whether Observability Plus is disabled for this project or the team needs a subscription. Enable it if already subscribed. Otherwise, Subscribe with `vercel buy addon observability-plus`.","retryable":false,"userActionRequired":true,"data":{"httpStatus":402,"serverMessage":"Observability Plus is required for function invocations that start more than 30 minutes ago.","code":"payment_required"},"cliVersion":"69.11.1","invocationId":"bbb65f96-7674-48a2-acdd-e3669431142a"}

=== runtime messages in the last hour

{"type":"summary","recordsReturned":0,"timeRange":{"start":"2026-12-30T14:57:46.591Z","end":"2026-12-30T15:57:46.591Z"},"pagination":{"hasMore":false,"next":null},"excludedIntervals":[]}

=== firewall settings
{
  "firewallEnabled": true,
  "attackMode": {
    "enabled": false
  },
  "bypass": null,
  "bypassUnavailable": {
    "reason": "plan",
    "message": "IP Bypass is unavailable for team first-byte3. Pro and Enterprise plans include it."
  },
  "botProtection": {
    "enabled": false,
    "action": null
  },
  "aiBots": {
    "enabled": false,
    "action": null
  },
  "owasp": {
    "enabled": false,
    "action": null,
    "requiresUpgrade": true,
    "upgrade": "security-plus"
  },
  "bypasses": {
    "system": {
      "state": "unknown",
      "skips": [
        "system-rules",
        "bot-management"
      ]
    },
    "custom": {
      "state": "inactive",
      "count": 0,
      "skips": [
        "bot-management",
        "managed-rulesets"
      ]
    }
  },
  "requestFlow": [
    {
      "id": "system-rules",
      "order": 1,
      "group": "system-rules",
      "label": "System Rules",
      "description": "Vercel-managed protections covering multiple threat categories",
      "configurable": false,
      "skippableBy": [
        "system"
      ],
      "skippedBy": [],
      "state": "active"
    },
    {
      "id": "attack-mode",
      "order": 2,
      "group": null,
      "label": "Attack Challenge Mode",
      "description": "Challenges all visitors with a verification page when enabled",
      "configurable": true,
      "skippableBy": [],
      "skippedBy": [],
      "state": "inactive"
    },
    {
      "id": "ip-blocking",
      "order": 3,
      "group": "custom-rules",
      "label": "IP Blocking",
      "description": "User-configured IP and CIDR block rules",
      "configurable": true,
      "skippableBy": [],
      "skippedBy": [],
      "state": "inactive",
      "count": 0
    },
    {
      "id": "custom-rules",
      "order": 4,
      "group": "custom-rules",
      "label": "Custom Firewall Rules",
      "description": "User-configured firewall rules",
      "configurable": true,
      "skippableBy": [],
      "skippedBy": [],
      "state": "inactive",
      "count": 0
    },
    {
      "id": "bot-management",
      "order": 5,
      "group": "managed-rulesets",
      "label": "Bot Management",
      "description": "Automated bot detection and verification",
      "configurable": true,
      "skippableBy": [
        "system",
        "custom"
      ],
      "skippedBy": [],
      "state": "inactive",
      "action": null
    },
    {
      "id": "managed-rulesets",
      "order": 6,
      "group": "managed-rulesets",
      "label": "Managed Rulesets",
      "description": "OWASP Top 10 and other curated security rulesets",
      "configurable": true,
      "skippableBy": [
        "custom"
      ],
      "skippedBy": [],
      "state": "inactive",
      "count": 0,
      "rulesets": [
        {
          "id": "owasp",
          "label": "OWASP",
          "state": "unavailable",
          "unavailable": {
            "reason": "plan",
            "upgrade": "security-plus"
          }
        },
        {
          "id": "ai-bots",
          "label": "AI Bots",
          "state": "inactive",
          "action": null
        }
      ]
    },
    {
      "id": "deployment-routing",
      "order": 7,
      "group": "routing",
      "label": "Deployment Routing",
      "description": "The request is routed to the deployment and the response is generated",
      "configurable": false,
      "skippableBy": [],
      "skippedBy": [],
      "state": "terminal"
    },
    {
      "id": "response-returned",
      "order": 8,
      "group": "routing",
      "label": "Response Returned",
      "description": "If no rules blocked the request, the response is returned",
      "configurable": false,
      "skippableBy": [],
      "skippedBy": [],
      "state": "terminal"
    }
  ],
  "rules": {
    "active": 0,
    "inactive": 0,
    "total": 0
  },
  "ipBlocks": 0,
  "draftChanges": 0
}

files here:
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:28:30**

No firewall rules exist, so nothing caps request rates, which I'll come back to. Next I'm reading the help for generating a short-lived token, without creating anything yet.



<details>
<summary>Tool call 875 · PowerShell: Read the help for running a command with a short-lived token, and list variable names · 21:28:31</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
cmd /c "vercel env run --help 2>&1" | Out-String -Width 200
"=== names and places of the project's variables (no values)"
cmd /c "vercel env ls --scope first-byte3 --project cin-checker --non-interactive 2>&1" | Out-String -Width 220 | ForEach-Object { $_.Substring(0, [Math]::Min(1500, $_.Length)) }
```

**description:** `Read the help for running a command with a short-lived token, and list variable names`

**timeout:** `60000`

</details>

<details>
<summary>Tool call 876 · Bash: Read how long the short-lived token is valid and what it allows · 21:28:34</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs"; curl -sSL -m 30 "https://vercel.com/docs/oidc/access-other-services.md" -o oidc_access.md; curl -sSL -m 30 "https://vercel.com/docs/oidc/reference.md" -o oidc_reference.md; grep -nEi "local development|12 hours|valid for|expire|lifetime|TTL|refresh" oidc_access.md oidc_reference.md | cut -c1-420 | head -24; echo "=== where the header goes"; sed -n '35,70p' deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md | cut -c1-500
```

**description:** `Read how long the short-lived token is valid and what it allows`

</details>

<details>
<summary>Output of tool call 875 · 21:28:37</summary>

```text
▲ vercel env run <command>... [options]
Run a command with environment variables from the linked Vercel project

Options:
  -e, --environment <ENVIRONMENT>  Specify the environment to pull variables
                                   from (default: development)
  --git-branch <BRANCH>            Specify the Git branch to pull specific
                                   Environment Variables for
  -p, --project <NAME_OR_ID>       Project name or ID (default: linked project)

Global Options: See `vercel --help`

Examples:
  Run Next.js dev server with development environment variables
    vercel env run -- next dev

  Run tests with preview environment variables for a specific branch
    vercel env run -e preview --git-branch feature-x -- npm test

=== names and places of the project's variables (no values)

> Environment Variables found for first-byte3/cin-checker [387ms]

 name                       value     type      environments    created    
 DATA_GOV_IN_API_KEY        Hidden    Secret    Preview         10h ago    

Next steps:
- Add an Environment Variable:
  vercel env add --scope first-byte3 --non-interactive --project cin-checker
- Remove an Environment Variable:
  vercel env remove --scope first-byte3 --non-interactive --project cin-checker
- Pull Development Environment Variables into .env.local:
  vercel env pull --scope first-byte3 --non-interactive --project cin-checker
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 876 · 21:28:41</summary>

````text
oidc_access.md:67:Vercel does not generate a fresh OIDC token for each execution. Function tokens have a Time to Live (TTL) of two hours. Vercel reuses a token for the first part of that time, and then issues a new one. The token that your Function receives stays valid throughout the Function's [maximum execution duration](/docs/functions/configuring-functions/duration).
oidc_access.md:69:### In Local Development
oidc_access.md:71:You can download the `VERCEL_OIDC_TOKEN` straight to your local development environment using the CLI command
oidc_reference.md:211:| `exp` | Expires at | Build tokens expire after one hour. Function tokens for `preview` and `production` expire after two hours. `development` tokens expire after 12 hours.                                                                                                                                                   |
=== where the header goes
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
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
````

</details>

**Progress note · 21:29:14**

The token needs no linked project, expires in 12 hours, and leaves out your API key, which is set for Preview only. I'm writing the tests and running them locally against a pretend register first, then I'll use the Chrome test tool.



<details>
<summary>Tool call 877 · Bash: Look at the earlier Chrome test tool to reuse its parts · 21:29:15</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; ls *.mjs */*.mjs 2>/dev/null | tr '\n' ' '; echo; f=$(ls six.mjs */six.mjs 2>/dev/null | head -1); echo "=== $f"; sed -n '1,95p' "$f"; g=$(ls fake-flight.mjs */fake-flight.mjs 2>/dev/null | head -1); echo "=== $g"; cat "$g"
```

**description:** `Look at the earlier Chrome test tool to reuse its parts`

</details>

<details>
<summary>Tool call 878 · Bash: Re-read the exact expected replies in the backend tests · 21:29:16</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && sed -n '1,56p' tests/lookup-api.test.js; echo ...; sed -n '89,125p' tests/lookup-api.test.js; echo ...; sed -n '177,262p' tests/lookup-api.test.js
```

**description:** `Re-read the exact expected replies in the backend tests`

</details>

<details>
<summary>Output of tool call 877 · 21:29:18</summary>

```text
apply.mjs apply2.mjs audit/agree.mjs audit/attack.mjs audit/bound.mjs audit/cutoff.mjs audit/premises.mjs audit/rawfuzz.mjs audit/record.mjs audit/shape.mjs behave.mjs big.mjs big2.mjs biggest.mjs biggest2.mjs cdp.mjs claude.mjs dates.mjs dbg.mjs doc-links.mjs doc-numbers.mjs doc/agree3.mjs err.mjs exact.mjs exp-duration.mjs exp-parts.mjs exp-redirect.mjs exp-register-size.mjs exp-timeout.mjs fail.mjs fail2.mjs fake-copy.mjs fake-fail.mjs fake-fail2.mjs fake-fix.mjs fake-flight-old.mjs fake-flight.mjs fake-large.mjs fake-late.mjs fake-review.mjs fake-start.mjs fix.mjs fix2.mjs fix4/agree2.mjs fix4/claims.mjs fix4/sizes.mjs grow.mjs guard.mjs hostile.mjs hosting-fake.mjs hosting-real.mjs http.mjs large.mjs late.mjs layout.mjs links.mjs live.mjs live2.mjs msg/specific.mjs msgs.mjs mut-lookup.mjs mut2.mjs mut4.mjs mut5.mjs mut6.mjs mutant-tests.mjs mutant.mjs mutate.mjs mutate2.mjs mutate3.mjs nft/t.mjs nft/trace2.mjs page-fix.mjs page-lookup.mjs perf.mjs polish.mjs pre/docs-vs-files.mjs pre/find-analysis.mjs pre/find-deploy.mjs pre/find-export.mjs pre/find-said.mjs pre/key-in-history.mjs pre/no-outside.mjs pre/privacy-staged.mjs pre/privacy.mjs preview/find-rules.mjs probe.mjs probe2.mjs r429.mjs random-ux10.mjs random-ux4.mjs readme-example.mjs regress.mjs regress2.mjs replies.mjs review.mjs section10.mjs section10b.mjs shots.mjs six.mjs size.mjs t29.mjs third.mjs ux4.mjs worst.mjs 
=== six.mjs
import { launch } from "./cdp.mjs"; const c = await launch(), E = c.evaluate, w = (ms) => new Promise((r) => setTimeout(r, ms)); let bad = 0, n = 0;
const ok = (name, cond, info = "") => { n++; if (!cond) bad++; console.log((cond ? "   ok   " : "   FAIL ") + name + (cond ? "" : "  -> " + JSON.stringify(info))); };
const api = async (plan) => JSON.parse(await (await fetch("http://127.0.0.1:3999/" + (plan ? "?plan=" + encodeURIComponent(JSON.stringify(plan)) : ""))).text());
const id = (k) => `U74999DL2020PTC0000${String(k).padStart(2, "0")}`, [A, B, C] = [id(1), id(2), id(3)], owner = (x) => "OWNER OF " + x;
const put = async (t) => { await E(`(()=>{const b=document.getElementById("identifiers");b.focus();b.select();return 0})()`); if (t) await c.send("Input.insertText", { text: t }); else await c.key("Delete", "Delete", 46); await w(40); await until((x) => x.button === "Check", 2000); };
const click = async (times = 1) => { const p = await E(`(()=>{const e=document.getElementById("check-button");e.scrollIntoView({block:"center"});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`); for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await c.send("Input.dispatchMouseEvent", { type, x: p[0], y: p[1], button: "left", clickCount: 1 }); await w(120); };
const see = () => E(`(()=>{const g=i=>document.getElementById(i),b=g("check-button");return {shown:!g("results").hidden,entries:[...g("result-list").children].map(li=>(li.innerText.match(/OWNER OF \\w{21}/)??li.innerText.match(/Checking the register|could not be retrieved|lookup limit reached/)??["nothing"])[0]),button:b.textContent+(b.disabled?" (off)":""),register:g("register-summary").textContent,heading:g("results-heading").textContent,error:g("input-error").hidden?null:g("input-error").textContent}})()`);
const start = async (plan) => { await c.open(1280, 900); await api(plan); await E(`window.sent=[];window.realFetch=fetch;window.fetch=(...a)=>{sent.push(JSON.parse(a[1].body).identifiers);return realFetch(...a)};0`); };
const sent = () => E("sent"); const end = async () => { const log = await api(); return { lookups: log.map((e) => e.id), overlaps: Math.max(0, ...log.map((e) => e.overlaps)) }; };
const until = async (test, ms = 9000) => { const t = Date.now(); let s; do { s = await see(); if (test(s)) return s; await w(40); } while (Date.now() - t < ms); return s; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b); const waiting = "Checking the register", off = "Checking… (off)";

console.log("1. A, then B, then A again while A is running"); await start({ [A]: { ms: 2500 }, [B]: { ms: 900 } });
await put(A); await click(3); let s = await see(); ok("A is waiting, and the button is off", same([s.entries, s.button], [[waiting], off]), s);
await put(B); s = await until((x) => x.button === "Check", 1000); ok("changed text: button on within a second, old results marked", s.button === "Check" && s.heading === "Previous results", s);
await click(3); await put(A); await click(3); s = await see(); ok("A again: still waiting, button off", same([s.entries, s.button, s.heading], [[waiting], off, "Results"]), s);
s = await until((x) => x.button === "Check"); ok("A's own answer is shown, and the button is back", same([s.entries, s.register], [[owner(A)], "Register: 1 found."]), s);
let r = await end(); ok("9 clicks sent only [A] and [B]", same(await sent(), [[A], [B]]), await sent()); ok("data.gov.in was asked once for each", same(r.lookups, [A, B]) && r.overlaps === 0, r);

console.log("2. A, then an empty box, then A again"); await start({ [A]: { ms: 2500 } });
await put(A); await click(); await put(""); await click(); s = await see(); ok("empty box: message, no results, button on", s.error === "Enter at least one CIN or LLPIN, one per line." && !s.shown && s.button === "Check", s);
await put(A); await click(); s = await see(); ok("A again: waiting, button off, message gone", same([s.shown, s.entries, s.button, s.error], [true, [waiting], off, null]), s);
s = await until((x) => x.button === "Check"); r = await end(); ok("answered, after one request and one lookup", same([s.entries, await sent(), r.lookups], [[owner(A)], [[A]], [A]]), [s, r]);

console.log("3. A, then A and B while A is running"); await start({ [A]: { ms: 1500 }, [B]: { ms: 2500 } });
await put(A); await click(); await put(A + "\n" + B); await click(); ok("only B is newly requested", same(await sent(), [[A], [B]]), await sent());
s = await until((x) => x.entries[0] !== waiting); ok("A is filled in first, while B still waits", same([s.entries, s.button, s.register], [[owner(A), waiting], off, "Checking the register for 1 entry…"]), s);
s = await until((x) => x.button === "Check"); r = await end(); ok("both answered, one lookup each", same([s.entries, s.register, r.lookups], [[owner(A), owner(B)], "Register: 2 found.", [A, B]]), [s, r]);

console.log("4. A, then B, and B finishes before A"); await start({ [A]: { ms: 2500 }, [B]: { ms: 60 } });
await put(A); await click(); await put(B); await click(); s = await until((x) => x.button === "Check"); ok("B is shown while A still runs", same(s.entries, [owner(B)]) && (await api()).some((e) => !e.end), s);
await E(`window.changes=0;new MutationObserver(l=>changes+=l.length).observe(document.getElementById("results"),{subtree:true,childList:true,attributes:true,characterData:true});0`);
await w(3200); s = await see(); ok("A's late answer has arrived and nothing in the results was touched", (await api()).every((e) => e.end) && same(s.entries, [owner(B)]) && await E("changes") === 0, [s, await E("changes")]);
await put(A); await click(); s = await see(); ok("going back to A shows it at once, without a request", same([s.entries, s.button, await sent()], [[owner(A)], "Check", [[A], [B]]]), s);

console.log("5. A, then B, and A fails"); await start({ [A]: { ms: 1200, fail: true }, [B]: { ms: 2500 } });
await put(A); await click(); await put(B); await click(); await w(1500); s = await see(); ok("A has failed: B still waits, and nothing about A is shown", same([s.entries, s.button], [[waiting], off]) && (await api())[0].end, s);
s = await until((x) => x.button === "Check"); ok("B is answered normally", same([s.entries, s.register], [[owner(B)], "Register: 1 found."]), s);
await api({ [A]: { ms: 800 } }); await put(A + "\n" + B); await click(); ok("A alone is tried again", same(await sent(), [[A], [B], [A]]), await sent()); s = await until((x) => x.button === "Check"); ok("and now succeeds", same(s.entries, [owner(A), owner(B)]), s);
await start({ [A]: { ms: 1500, fail: true }, [B]: { ms: 60 } }); await put(A); await click(); await put(B); await click(); await put(A); await click(); s = await until((x) => x.button === "Check"); ok("A fails after coming back to it: a clear message, and the button is back", same([s.entries, s.register], [["could not be retrieved"], "Register: 1 unavailable. The format results above are not affected."]), s);

console.log("6. The same numbers after the lookup has finished"); await start({});
await put(A + "\n" + B); await click(); await until((x) => x.button === "Check"); await click(); await put(B + "\n\n " + A.toLowerCase()); await click(); s = await see();
ok("shown at once from memory, in the new order", same([s.entries, s.button], [[owner(B), owner(A)], "Check"]), s); r = await end(); ok("no second request or lookup", same([await sent(), r.lookups], [[[A, B]], [A, B]]), r);
await put([A, B, C].join("\n")); await click(); await until((x) => x.button === "Check"); ok("a new number is still looked up, alone", same(await sent(), [[A, B], [C]]), await sent());

console.log("The limit of 25, with lookups running"); const many = Array.from({ length: 45 }, (_, i) => id(i + 10)); await start(Object.fromEntries(many.map((x) => [x, { ms: 250 }])));
await put(many.slice(0, 25).join("\n")); await click(); await put(many.slice(15).join("\n")); await click(); ok("25, then only the 15 that are new", same(await sent(), [many.slice(0, 25), many.slice(25, 40)]), (await sent()).map((x) => x.length));
s = await until((x) => x.button === "Check", 15000); r = await end(); ok("25 answered, 5 past the limit", s.register === "Register: 25 found, 5 not checked." && r.lookups.length === 40 && new Set(r.lookups).size === 40, [s.register, r.lookups.length]);
console.log("Reload during a lookup"); await start({ [A]: { ms: 1500 } }); await put(A); await click(); await c.open(1280, 900); s = await see(); ok("a reloaded page starts clean, with the button on", !s.shown && s.button === "Check", s);
ok("no errors or console messages", c.log.exceptions.length === 0 && c.log.console.length === 0, [c.log.exceptions, c.log.console]);
console.log(`\n${n - bad} of ${n} passed`); await c.close(); process.exit(bad ? 1 : 0);
=== fake-flight.mjs
// Real local server and real backend code, with a made-up key. The pretend data.gov.in has a delay and an outcome for each number, and keeps a list of every lookup.
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123"; let plan = {}, log = []; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const j = (b, s = 200) => new Response(JSON.stringify(b), { status: s });
globalThis.fetch = async (address, { signal }) => { const id = new URL(address).searchParams.get("filters[CIN]"); const entry = { id, start: Date.now(), end: null, overlaps: log.filter((e) => e.id === id && !e.end).length }; log.push(entry); const { ms = 60, fail } = plan[id] ?? {};
  await sleep(ms); entry.end = Date.now(); signal.throwIfAborted(); if (fail) return j({}, 403); return j({ status: "ok", records: [{ CIN: id, CompanyName: "OWNER OF " + id, CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] }); };
import { createServer } from "node:http"; createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.searchParams.has("plan")) { plan = JSON.parse(u.searchParams.get("plan")); log = []; } s.end(JSON.stringify(log)); }).listen(3999, "127.0.0.1");
await import("file:///C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/scripts/dev-server.js");
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 878 · 21:29:18</summary>

```text
// Run with: npm test
// Tests the backend function as Vercel would call it. data.gov.in is never contacted, and the key is made up.

import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import * as backend from "../api/lookup.js";

const CIN = "L17110MH1973PLC019786";
const LLPIN = "AAA-0565";
const KEY = "MADE-UP-KEY-123";
const cins = (count) => Array.from({ length: count }, (_, index) => `U74999DL2020PTC${String(index + 1).padStart(6, "0")}`);

const realFetch = globalThis.fetch;
const realKey = process.env.DATA_GOV_IN_API_KEY;
const realError = console.error;
let requested;
let logs;

beforeEach(() => {
  process.env.DATA_GOV_IN_API_KEY = KEY;
  logs = [];
  console.error = (...parts) => logs.push(parts.join(" "));
  fakeRegister((identifier) => found(identifier));
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
  if (realKey === undefined) delete process.env.DATA_GOV_IN_API_KEY;
  else process.env.DATA_GOV_IN_API_KEY = realKey;
});

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A COMPANY", CompanyStatus: "Active", Registered_Office_Address: "PRIVATE ADDRESS" }] });

function fakeRegister(answer) {
  requested = [];
  globalThis.fetch = async (address) => {
    const identifier = new URL(address).searchParams.get("filters[CIN]");
    requested.push(identifier);
    return answer(identifier);
  };
}

// Sends text exactly as given, and checks on every reply that nothing private is in it.
async function sendText(body, type = "application/json", headers = {}) {
  const request = new Request("https://example.com/api/lookup", { method: "POST", headers: { "Content-Type": type, ...headers }, body });
  const response = await backend.POST(request);
  const text = await response.text();
  assert.doesNotMatch(text + logs.join(), /MADE-UP|api\.data\.gov\.in|PRIVATE/);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("access-control-allow-origin"), null); // other websites cannot read it
  return { status: response.status, body: JSON.parse(text) };
}
const send = (identifiers) => sendText(JSON.stringify({ identifiers }));

...
describe("refused requests never reach the register", () => {
  const cases = [
    ["T42: 26 different identifiers", JSON.stringify({ identifiers: cins(26) })],
    ["an empty list", '{"identifiers":[]}'],
    ["an empty request", ""],
    ["broken JSON", '{"identifiers":['],
    ["null", "null"],
    ["a list on its own", JSON.stringify([CIN])],
    ["text instead of a list", JSON.stringify({ identifiers: CIN })],
    ["26 different identifiers and an invalid one", JSON.stringify({ identifiers: [...cins(26), "hello"] })],
  ];
  for (const [name, body] of cases) {
    test(name, async () => {
      const reply = await sendText(body);
      assert.deepEqual(reply, { status: 400, body: { error: "Send between 1 and 25 valid CINs or LLPINs." } });
      assert.deepEqual(requested, []);
    });
  }

  test("a request that is too large", async () => {
    assert.equal((await sendText(JSON.stringify({ identifiers: [CIN], extra: "x".repeat(2_000) }))).status, 413);
    assert.deepEqual(requested, []);
  });

  test("a form sent by another website", async () => {
    const body = JSON.stringify({ identifiers: [CIN] });
    for (const type of ["text/plain", "application/x-www-form-urlencoded", "application/jsonx"]) {
      assert.equal((await sendText(body, type)).status, 415);
    }
    assert.deepEqual(requested, []);
  });

  test("other methods: Vercel refuses what this file does not export", () => {
    assert.deepEqual(Object.keys(backend), ["POST"]);
  });
});

...
describe("IN-18: limits on one request", () => {
  const TOO_LARGE = { status: 413, body: { error: "This request is too large. The limit is 2,000 bytes." } };
  const TOO_MANY = { status: 400, body: { error: "Send at most 50 entries at a time." } };
  const ofSize = (bytes) => JSON.stringify({ identifiers: [CIN] }).padEnd(bytes); // JSON ignores the spaces

  test("exactly 2,000 bytes are accepted, and 2,001 are not", async () => {
    assert.deepEqual(await sendText(ofSize(2_001)), TOO_LARGE);
    assert.deepEqual(requested, []);
    assert.equal((await sendText(ofSize(2_000))).status, 200);
    assert.deepEqual(requested, [CIN]);
  });

  test("an enormous request gets the same short reply", async () => {
    assert.deepEqual(await sendText(ofSize(4_000_000)), TOO_LARGE);
    assert.deepEqual(await send(Array(100_000).fill(CIN)), TOO_LARGE);
    assert.deepEqual(requested, []);
  });

  // The number of bytes each character takes in UTF-8, which is how requests are sent.
  for (const [character, size] of Object.entries({ "é": 2, "₹": 3, "😀": 4 })) {
    test(`the size is counted in bytes, not characters: ${character} takes ${size}`, async () => {
      const entries = JSON.stringify({ identifiers: [CIN, character.repeat(1_900 / size)] });
      const filledTo = (bytes) => entries + " ".repeat(bytes - Buffer.byteLength(entries));
      assert.equal(Buffer.byteLength(filledTo(2_000)), 2_000);
      assert.equal((await sendText(filledTo(2_000))).status, 200);
      assert.deepEqual(requested, [CIN]);

      assert.ok(filledTo(2_001).length < 1_100); // counting characters would accept this one easily
      assert.deepEqual(await sendText(filledTo(2_001)), TOO_LARGE);
      assert.deepEqual(requested, [CIN]);
    });
  }

  test("a request that says it is too large is refused without reading it", async () => {
    const headers = { "Content-Type": "application/json", "Content-Length": "2001" };
    const request = new Request("https://example.com/api/lookup", { method: "POST", headers, body: "{}" });
    assert.equal((await backend.POST(request)).status, 413);
    assert.equal(request.bodyUsed, false);
  });

  test("a request that gives a wrong size, or none that makes sense, is measured anyway", async () => {
    for (const stated of ["10", "0", "-1", "many", ""]) {
      assert.deepEqual(await sendText(ofSize(2_001), "application/json", { "Content-Length": stated }), TOO_LARGE);
    }
    assert.equal((await sendText(ofSize(2_000), "application/json", { "Content-Length": "2000" })).status, 200);
  });

  test("exactly 50 entries are accepted, and 51 are not, even if some are valid", async () => {
    assert.equal((await send(Array(50).fill(1))).body.results.length, 50);
    assert.deepEqual(await send([CIN, ...Array(50).fill(1)]), TOO_MANY);
    assert.deepEqual(await send(Array(51).fill(CIN)), TOO_MANY); // repeats count as entries too
    assert.deepEqual(requested, []);
  });

  test("900 tiny entries, which once gave a reply of 141,313 characters, are refused", async () => {
    assert.deepEqual(await send(Array(900).fill(1)), TOO_MANY);
  });

  test("IN-12: an entry of more than 100 characters gets its own answer, and the others continue", async () => {
    const { status, body } = await send([CIN, "x".repeat(100), "x".repeat(101), "x".repeat(1_500), LLPIN]);
    assert.equal(status, 200);
    assert.deepEqual(requested, [CIN, LLPIN]);
    assert.deepEqual(body.results.map(({ outcome }) => outcome), ["found", "found", "invalid", "invalid", "invalid"]);
    const codes = body.results.slice(2).map(({ errors }) => errors.map((error) => error.code));
    assert.deepEqual(codes, [["NOT_RECOGNISED"], ["TOO_LONG"], ["TOO_LONG"]]);
  });

  test("T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them", async () => {
    const mistakes = Array.from({ length: 25 }, (_, index) => `WRONG ${index}`);
    const { status, body } = await send(cins(25).flatMap((cin, index) => [mistakes[index], cin]));
    const identifiers = (wanted) => body.results.filter(({ outcome }) => outcome === wanted).map(({ identifier }) => identifier);
    assert.equal(status, 200);
    assert.equal(requested.length, 25);
    assert.deepEqual(identifiers("found"), cins(25));
    assert.deepEqual(identifiers("invalid"), mistakes);

    const invalid = body.results.filter(({ outcome }) => outcome === "invalid");
    assert.deepEqual(invalid.map(({ position }) => position), mistakes.map((_, index) => 2 * index + 1));
    for (const { errors } of invalid) assert.match(errors[0].message, /^This does not look like/); // explained in full
  });

  test("a refusal never repeats or logs what was sent", async () => {
    for (const body of [JSON.stringify({ identifiers: ["SECRET TEXT", ...Array(50).fill(CIN)] }), '{"identifiers":["SECRET TEXT"]}'.padEnd(2_001)]) {
      assert.doesNotMatch(JSON.stringify(await sendText(body)), /SECRET|L17110/);
      assert.deepEqual(logs, []);
    }
```

</details>

<details>
<summary>Tool call 879 · Bash: Read the Chrome control tool and confirm that the clean copy equals the commit · 21:29:22</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S"; cat cdp.mjs; echo; echo "=== the clean copy of the commit is still exactly f24b291"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker" && n=0; for f in $(git ls-tree -r --name-only f24b291); do cmp -s <(git show "f24b291:$f") "$S/pre/copy-commit/$f" && n=$((n+1)) || echo "DIFFERENT $f"; done; echo "$n of $(git ls-tree -r --name-only f24b291 | wc -l) files the same"
```

**description:** `Read the Chrome control tool and confirm that the clean copy equals the commit`

</details>

<details>
<summary>Output of tool call 879 · 21:29:37</summary>

```text
// Drives real Chrome over its debugging connection, using only Node's built-ins.
import { spawn } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
export const S = path.dirname(process.argv[1]);
export async function launch() {
  const profile = path.join(S, "chrome-" + process.pid);
  const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new","--remote-debugging-port=0","--user-data-dir="+profile,"--no-first-run","--no-default-browser-check","--hide-scrollbars","about:blank"], { stdio: ["ignore","ignore","pipe"] });
  const url = await new Promise((ok, no) => { let b=""; chrome.stderr.on("data", d => { b+=d; const m=b.match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(()=>no(new Error("chrome did not start "+b)),20000); });
  const port = new URL(url).port;
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==="page");
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
  let id=0; const waiting=new Map(); const log={console:[],exceptions:[],requests:[],dialogs:[]}; const once=[]; let dialogAnswer=true;
  const send=(method,params={})=>new Promise((ok,no)=>{ const i=++id; waiting.set(i,{ok,no,method}); ws.send(JSON.stringify({id:i,method,params})); });
  ws.onmessage=e=>{ const m=JSON.parse(e.data); if(m.id){const w=waiting.get(m.id);waiting.delete(m.id); m.error?w.no(new Error(w.method+" "+m.error.message)):w.ok(m.result);return;}
    if(m.method==="Runtime.consoleAPICalled") log.console.push(m.params.type+": "+m.params.args.map(a=>a.value??a.description).join(" "));
    if(m.method==="Runtime.exceptionThrown") log.exceptions.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text);
    if(m.method==="Network.requestWillBeSent") log.requests.push(m.params.request.url.slice(0,80));
    if(m.method==="Page.javascriptDialogOpening"){ log.dialogs.push(m.params.message); send("Page.handleJavaScriptDialog",{accept:dialogAnswer}); }
    for(const o of [...once]) if(o.m===m.method){once.splice(once.indexOf(o),1);o.r();} };
  for (const d of ["Page","Runtime","Network"]) await send(d+".enable");
  const evaluate=async(expression)=>{ const r=await send("Runtime.evaluate",{expression,awaitPromise:true,returnByValue:true,userGesture:true}); if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text); return r.result.value; };
  const open=async(width,height,mobile=false)=>{ await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile}); const l=new Promise(r=>once.push({m:"Page.loadEventFired",r})); await send("Page.navigate",{url:"http://localhost:3000/"}); await l; await evaluate("new Promise(r=>setTimeout(r,150))"); };
  const shot=async(name,full=true)=>{ const r=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:full}); fs.writeFileSync(path.join(S,"shots",name),Buffer.from(r.data,"base64")); };
  const key=async(k,code,vk,text)=>{ await send("Input.dispatchKeyEvent",{type:"keyDown",key:k,code,windowsVirtualKeyCode:vk,...(text?{text}:{})}); await send("Input.dispatchKeyEvent",{type:"keyUp",key:k,code,windowsVirtualKeyCode:vk}); };
  return { send, evaluate, open, shot, key, log, answerDialogs:v=>dialogAnswer=v, close:async()=>{ try{await send("Browser.close");}catch{} ws.close(); chrome.kill(); } };
}

=== the clean copy of the commit is still exactly f24b291
33 of 33 files the same
```

</details>

**Progress note · 21:30:22**

I'm writing two bounded test scripts outside the project, one for the backend and one driving Chrome, that hide secrets and send the sign-in token only to the Preview.



<details>
<summary>Tool call 880 · Write: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\common.mjs · 21:30:29</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\common.mjs`

**content:**

```text
// Shared by the Preview tests. BASE is a local server (rehearsal) or the Preview (the real run).
// The sign-in token and the API key are only ever compared. say() removes them from anything it prints.
import fs from "node:fs";

export const BASE = process.env.BASE ?? "http://localhost:3999";
export const IS_PREVIEW = BASE.startsWith("https://");
const PREVIEW_HOST = "cin-checker-git-hosting-test-first-byte3.vercel.app";
if (IS_PREVIEW && new URL(BASE).host !== PREVIEW_HOST) throw new Error("only the Preview of hosting-test may be tested");

const TOKEN = IS_PREVIEW ? process.env.VERCEL_OIDC_TOKEN ?? "" : "";
if (IS_PREVIEW && !TOKEN) { console.log("no sign-in token was given, so nothing was sent"); process.exit(2); }
const KEY = /^\s*DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m.exec(fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"))[1].trim();

const secrets = [KEY, KEY.slice(0, 16), KEY.slice(-16), encodeURIComponent(KEY), Buffer.from(KEY).toString("base64").slice(0, 24),
  TOKEN, ...TOKEN.split(".").slice(1)].filter((text) => text.length > 11);
export const hasSecret = (text) => secrets.some((secret) => text.toLowerCase().includes(secret.toLowerCase()));
export const looksPrivate = (text) => hasSecret(text) || /api-key|api\.data\.gov\.in|DATA_GOV|Registered_Office|Bearer |x-vercel-(protection|trusted|oidc)/i.test(text);
export function say(text = "") {
  let clean = String(text);
  for (const secret of secrets) clean = clean.replaceAll(secret, "[REMOVED]");
  console.log(clean);
}
// Only ever given to requests for BASE.
export const signIn = TOKEN ? { "x-vercel-trusted-oidc-idp-token": TOKEN } : {};
export const save = (name, data) => {
  const text = JSON.stringify(data, null, 1);
  if (hasSecret(text)) throw new Error("a secret would have been saved, so nothing was written");
  fs.writeFileSync(new URL(`./results/${IS_PREVIEW ? "preview" : "local"}-${name}.json`, import.meta.url), text);
};
fs.mkdirSync(new URL("./results/", import.meta.url), { recursive: true });

// Well-formed test numbers that we made up. U99999MH2020PTC999999 (T25) is known not to be in the register.
export const madeUp = (from, count) => Array.from({ length: count }, (_, i) => `U99999MH2020PTC9999${String(from + i).padStart(2, "0")}`);

```

</details>

<details>
<summary>Output of tool call 880 · 21:30:30</summary>

```text
File created successfully at: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\common.mjs (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 881 · Write: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\api-tests.mjs · 21:30:52</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\api-tests.mjs`

**content:**

```text
// Sends a fixed list of requests to /api/lookup, one after another. Only the last one leads to a real lookup.
import { execFileSync } from "node:child_process";
import { BASE, hasSecret, looksPrivate, madeUp, save, say, signIn } from "./common.mjs";

const PROJECT = "C:/Users/PRATHAM/OneDrive/Desktop/cin_checker";
const COMMIT = "f24b29163462b50b400d77f97cba36be8d4bfdc0";
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function ask(path, options = {}) {
  const startedAt = performance.now();
  // Redirects are not followed, so the token can never reach another site.
  const response = await fetch(BASE + path, { ...options, headers: { ...options.headers, ...signIn }, redirect: "manual", signal: AbortSignal.timeout(45_000) });
  const text = await response.text();
  return { status: response.status, headers: response.headers, text, ms: Math.round(performance.now() - startedAt), location: response.headers.get("location") };
}

// 1. Is this the deployment that we want, and does the sign-in work?
const first = await ask("/");
if (first.status !== 200) {
  say(`The page answered ${first.status}${first.location ? `, and leads to ${new URL(first.location, BASE).host}` : ""}. Stopped before any test.`);
  process.exit(3);
}
const files = ["index.html", "styles.css", "js/app.js", "js/codes.js", "js/identifiers.js", "js/list.js", "js/lookup.js", "js/results.js"];
let sameFiles = 0;
for (const file of files) {
  const online = file === "index.html" ? first : await ask(`/${file}`);
  const committed = execFileSync("git", ["-C", PROJECT, "show", `${COMMIT}:public/${file}`], { encoding: "utf8", env: { ...process.env, GIT_OPTIONAL_LOCKS: "0" } });
  if (online.status === 200 && online.text.replace(/\r/g, "") === committed) sameFiles++;
  else say(`   DIFFERENT: ${file} (${online.status})`);
}
say(`page files the same as in commit ${COMMIT.slice(0, 7)}: ${sameFiles} of ${files.length}`);
for (const path of ["/src/register.js", "/.env", "/package.json", "/vercel.json", "/api/lookup.js"]) {
  const { status, text } = await ask(path);
  say(`   ${status === 404 ? "ok  " : "LOOK"} ${path} answers ${status}${hasSecret(text) ? " AND CONTAINS A SECRET" : ""}`);
}

// 2. The requests. "lookups" is how many real lookups each one may cause.
const json = (identifiers) => JSON.stringify({ identifiers });
const TOO_LARGE = { error: "This request is too large. The limit is 2,000 bytes." };
const TOO_MANY = { error: "Send at most 50 entries at a time." };
const NOT_1_TO_25 = { error: "Send between 1 and 25 valid CINs or LLPINs." };
const NOT_JSON = { error: "Send the request as JSON." };
const longEntry = (bytes) => json(["x".repeat(bytes - Buffer.byteLength(json([""])))]);
const rupees = json(["₹".repeat(640)]);
const allMistakes = "X1711OM1 9A3P1C01978A"; // 21 characters, and wrong in 7 ways

const tests = [
  { name: "C1. 26 different valid numbers", body: json(madeUp(10, 26)), status: 400, reply: NOT_1_TO_25 },
  { name: "C2. 51 entries", body: json(["AAA-0565", ...Array(50).fill("x")]), status: 400, reply: TOO_MANY },
  { name: "C3. 2,001 bytes", body: longEntry(2_001), bytes: 2_001, status: 413, reply: TOO_LARGE },
  { name: "C4. exactly 2,000 bytes", body: longEntry(2_000), bytes: 2_000, status: 200,
    check: ({ results }) => results.length === 1 && results[0].outcome === "invalid" && results[0].position === 1
      && results[0].identifier === `${"x".repeat(100)}…` && same(results[0].errors.map((e) => e.code), ["TOO_LONG"]) },
  { name: "C5. exactly 50 entries, all with a missing hyphen", body: json(Array(50).fill("AAA0565")), status: 200,
    check: ({ results }) => results.length === 50 && results.every((r, i) => r.outcome === "invalid" && r.position === i + 1 && r.errors[0].code === "LLPIN_HYPHEN" && r.record === null) },
  { name: "C6. 50 entries with 7 mistakes each: size of the reply", body: json(Array(50).fill(allMistakes)), status: 200, maxReply: 20_000,
    check: ({ results }) => results.length === 50 && results.every((r) => r.errors.length === 7) },
  { name: "C7. 100,000 bytes", body: json(["AAA-0565"]).padEnd(100_000), bytes: 100_000, status: 413, reply: TOO_LARGE },
  { name: "C8. 2,001 bytes, but only about 720 characters", body: rupees + " ".repeat(2_001 - Buffer.byteLength(rupees)), bytes: 2_001, status: 413, reply: TOO_LARGE },
  { name: "C9. not sent as JSON", body: json(["AAA-0565"]), type: "text/plain", status: 415, reply: NOT_JSON },
  { name: "C10. broken JSON", body: '{"identifiers":[', status: 400, reply: NOT_1_TO_25 },
  { name: "C11. an empty list", body: json([]), status: 400, reply: NOT_1_TO_25 },
  { name: "C12. GET instead of POST", method: "GET", status: 405, ownReply: false },
  { name: "C13. five different bad entries", body: json(["AAA0565", 5, null, "F06315", "hello"]), status: 200,
    check: ({ results }) => same(results.map((r) => [r.position, r.outcome, r.errors[0].code]),
      [[1, "invalid", "LLPIN_HYPHEN"], [2, "invalid", "NOT_TEXT"], [3, "invalid", "NOT_TEXT"], [4, "not_supported", "FOREIGN_NOT_SUPPORTED"], [5, "invalid", "NOT_RECOGNISED"]]) },
  { name: "B2. AAA-0565 three times, written differently", body: json(["AAA-0565", " aaa-0565 ", "AAA-0565"]), status: 200, lookups: 1,
    check: ({ results }) => results.length === 1 && results[0].identifier === "AAA-0565" && !("position" in results[0]) && ["found", "unavailable"].includes(results[0].outcome) },
];

const allowed = tests.reduce((sum, test) => sum + (test.lookups ?? 0), 0);
if (allowed !== 1) throw new Error("this list may cause exactly one real lookup");
say(`\n${tests.length} requests to /api/lookup, with at most ${allowed} real lookup`);

const results = [];
for (const test of tests) {
  const { name, body, method = "POST", type = "application/json", bytes, status, ownReply = true } = test;
  if (bytes && Buffer.byteLength(body) !== bytes) throw new Error(`${name}: the test itself is wrong, ${Buffer.byteLength(body)} bytes`);
  const answer = await ask("/api/lookup", method === "GET" ? { method } : { method, body, headers: { "Content-Type": type } });
  const problems = [];
  if (answer.status !== status) problems.push(`status ${answer.status} instead of ${status}`);
  let reply = null;
  try { reply = JSON.parse(answer.text); } catch { if (ownReply) problems.push("the reply is not JSON"); }
  if (test.reply && !same(reply, test.reply)) problems.push(`unexpected reply: ${answer.text.slice(0, 160)}`);
  if (test.check && !(reply?.results && test.check(reply))) problems.push(`unexpected results: ${answer.text.slice(0, 300)}`);
  const size = Buffer.byteLength(answer.text);
  if (size > (test.maxReply ?? 30_000)) problems.push(`a reply of ${size} bytes`);
  if (ownReply && answer.headers.get("cache-control") !== "no-store") problems.push(`cache-control is ${answer.headers.get("cache-control")}`);
  if (answer.headers.get("access-control-allow-origin") !== null) problems.push("other websites could read the reply");
  if (looksPrivate(answer.text) || hasSecret(JSON.stringify([...answer.headers]))) problems.push("SOMETHING PRIVATE IS IN THE REPLY");
  results.push({ name, sentBytes: body ? Buffer.byteLength(body) : 0, status: answer.status, ms: answer.ms, replyBytes: size, id: answer.headers.get("x-vercel-id"), at: new Date().toISOString(), lookups: test.lookups ?? 0,
    reply: answer.text.length < 700 ? answer.text : `${answer.text.slice(0, 300)}…`, problems });
  say(`   ${problems.length ? "FAIL" : "ok  "} ${name}: ${answer.status}, ${answer.ms} ms, reply ${size} bytes${problems.length ? ` -> ${problems.join("; ")}` : ""}`);
  await wait(250);
}
const last = results.at(-1);
say(`\nthe reply to B2: ${last.reply}`);
save("api", results);
const bad = results.filter((r) => r.problems.length).length;
say(`\n${results.length - bad} of ${results.length} as expected`);
process.exit(bad ? 1 : 0);

```

</details>

<details>
<summary>Output of tool call 881 · 21:30:53</summary>

```text
File created successfully at: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\api-tests.mjs (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 882 · Write: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\fake-register.mjs · 21:30:58</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\fake-register.mjs`

**content:**

```text
// For the rehearsal only: a pretend data.gov.in for the real backend code. Nothing leaves this computer.
// It writes down every lookup, so that the rehearsal can count them.
import fs from "node:fs";
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123456789";
const LOG = process.env.LOOKUP_LOG;
const company = (CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass) =>
  ({ CIN, CompanyName, CompanyStatus, Listingstatus, CompanyStateCode, CompanyRegistrationdate_date, CompanyClass, Registered_Office_Address: "PRIVATE" });
const records = {
  "L17110MH1973PLC019786": company("L17110MH1973PLC019786", "RELIANCE INDUSTRIES LIMITED", "Active", "Listed", "maharashtra", "1973-05-08", "Public"),
  "AAA-0565": company("AAA-0565", "TERRA NOVA SUPPLY SERVICES LLP", "Active", "", "haryana", "2010-01-19", ""),
  "U14107ML2006PTC008239": company("U14107ML2006PTC008239", "A PRETEND COMPANY", "Active", "Unlisted", "meghalaya", "2008-02-01", "Private"),
  "U99999DL9999PLC905030": company("U99999DL9999PLC905030", "ANOTHER PRETEND COMPANY", "Active", "Unlisted", "delhi", "9999-12-31", "Public"),
  "AAA-0072": company("AAA-0072", "A PRETEND LLP", "Strike Off", "", "delhi", "2009-06-01", ""),
};
globalThis.fetch = async (address) => {
  const identifier = new URL(address).searchParams.get("filters[CIN]");
  fs.appendFileSync(LOG, `${identifier}\n`);
  await new Promise((resolve) => setTimeout(resolve, 120));
  return new Response(JSON.stringify({ status: "ok", records: records[identifier] ? [records[identifier]] : [] }));
};

```

</details>

<details>
<summary>Output of tool call 882 · 21:30:58</summary>

```text
File created successfully at: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\fake-register.mjs (file state is current in your context — no need to Read it back)
```

</details>

### Claude · 30 December 2026, 21:31:12 IST

The page test has to read results the way the page draws them, so I'll check that part of `app.js` first.

<details>
<summary>Tool call 883 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js · 21:31:13</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\public\js\app.js`

**offset:** `226`

**limit:** `136`

</details>

<details>
<summary>Output of tool call 883 · 21:31:13</summary>

```text
226	function showSummary() {
227	  const formatNumber = (number) => number.toLocaleString("en-US");
228	  find("summary").textContent = summarize(allEntries);
229	  showRegisterSummary();
230	  find("filter-all-text").textContent = `All (${formatNumber(allEntries.length)})`;
231	  find("filter-attention-text").textContent =
232	    `Needs attention (${formatNumber(allEntries.filter(needsAttention).length)})`;
233	}
234	
235	// Filters every entry, then starts again from the first 100 matches (UX-7).
236	function applyFilter() {
237	  matchingEntries = filterEntries(allEntries, attentionFilter.checked);
238	  shownCount = 0;
239	  resultList.replaceChildren();
240	  find("nothing-to-show").hidden = matchingEntries.length > 0;
241	  showNextEntries();
242	}
243	
244	// Builds the next group away from the page, then adds it in one step (UX-6).
245	function showNextEntries() {
246	  const group = document.createDocumentFragment();
247	  const entries = getNextEntries(matchingEntries, shownCount);
248	  for (const entry of entries) group.append(drawEntry(entry));
249	  resultList.append(group);
250	  shownCount += entries.length;
251	
252	  const [shown, total] = [shownCount, matchingEntries.length].map((number) => number.toLocaleString("en-US"));
253	  find("progress").textContent = matchingEntries.length > 0 ? `Showing ${shown} of ${total}` : "";
254	
255	  const next = getNextEntries(matchingEntries, shownCount).length;
256	  moreButton.hidden = next === 0;
257	  moreButton.textContent = `Show ${next} more`;
258	}
259	
260	// Moves the keyboard position to the first new result, because the button may disappear.
261	function showMore() {
262	  const firstNew = shownCount;
263	  showNextEntries();
264	  resultList.children[firstNew].focus({ preventScroll: true });
265	}
266	
267	function drawEntry(entry) {
268	  const item = createElement("li", `result result-${getStatus(entry).name}`);
269	  item.tabIndex = -1; // can receive focus from showMore(), but is not a Tab stop
270	  fillEntry(item, entry);
271	  return item;
272	}
273	
274	// Also used to fill an entry again when the register replies. The <li> itself stays,
275	// so the keyboard position is not lost.
276	function fillEntry(item, entry) {
277	  const result = registerResults.get(entry.normalized);
278	  item.replaceChildren();
279	
280	  const head = createElement("div", "result-head");
281	  head.append(createElement("span", "result-line", `Line ${entry.line}`));
282	  // <bdi> keeps right-to-left text from affecting the text around it.
283	  const shownText = createElement("bdi", "result-text");
284	  appendVisible(shownText, getShownText(entry));
285	  head.append(shownText);
286	  if (entry.sameAsLine !== null) head.append(createElement("span", "result-repeat", `Same as line ${entry.sameAsLine}`));
287	  head.append(drawStatus(getStatus(entry)));
288	  item.append(head);
289	  if (shownText.querySelector(".invisible-character")) {
290	    item.append(createElement("p", "result-hidden-note", "The marked codes are characters that cannot be seen."));
291	  }
292	
293	  if (entry.errors.length > 0) item.append(drawMessages(entry.errors, "result-errors"));
294	
295	  const register = getRegister(entry, result);
296	  if (register) item.append(drawRegister(register));
297	
298	  const details = getDetails(entry, result);
299	  item.append(drawDetails(details), ...drawSources(details));
300	  if (entry.warnings.length > 0) item.append(drawMessages(entry.warnings, "result-warnings", "Warning: "));
301	}
302	
303	function drawRegister({ state, details, messages }) {
304	  const box = createElement("div", `register register-${state}`);
305	  if (details.length > 0) box.append(drawDetails(details), ...drawSources(details));
306	  for (const message of messages) box.append(createElement("p", "", message));
307	  return box;
308	}
309	
310	function drawStatus({ name, label }) {
311	  const status = createElement("span", "result-status");
312	  const symbol = createElement("span", "result-symbol", STATUS_SYMBOLS[name]);
313	  symbol.ariaHidden = "true"; // screen readers read the label instead
314	  status.append(symbol, label);
315	  return status;
316	}
317	
318	function drawMessages(messages, className, prefix = "") {
319	  const list = createElement("ul", className);
320	  for (const { message } of messages) {
321	    const line = createElement("li", "", prefix);
322	    appendVisible(line, message); // a message can quote what the user typed
323	    list.append(line);
324	  }
325	  return list;
326	}
327	
328	// Adds text to an element, with a marked code in place of each invisible character (UX-9).
329	function appendVisible(element, text) {
330	  for (const part of splitInvisible(text)) {
331	    element.append(part.invisible ? createElement("span", "invisible-character", part.text) : part.text);
332	  }
333	}
334	
335	function drawDetails(details) {
336	  const list = createElement("dl", "result-details");
337	  for (const { label, value, note } of details) {
338	    const row = document.createElement("div");
339	    const description = createElement("dd", "", value);
340	    if (note) description.append(createElement("small", "", note));
341	    row.append(createElement("dt", "", label), description);
342	    list.append(row);
343	  }
344	  return list;
345	}
346	
347	// Says once where the details came from, such as "Decoded from CIN: listing, state" (DATA-1).
348	function drawSources(details) {
349	  const sources = new Set(details.map((detail) => detail.source).filter((source) => source !== null));
350	  return [...sources].map((source) => {
351	    const labels = details.filter((detail) => detail.source === source).map((detail) => detail.label.toLowerCase());
352	    return createElement("p", "result-source", `${source}: ${labels.join(", ")}`);
353	  });
354	}
355	
356	function createElement(tag, className, text = "") {
357	  const element = document.createElement(tag);
358	  if (className) element.className = className;
359	  element.textContent = text;
360	  return element;
361	}
```

</details>

### Claude · 30 December 2026, 21:31:38 IST

Now the page test. It takes every expected message directly from the approved requirements, so nothing is invented.

<details>
<summary>Tool call 884 · Write: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\page-tests.mjs · 21:32:39</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\page-tests.mjs`

**content:**

```text
// Uses the page in real Chrome, as a visitor would. At most 26 real lookups: 1 for repeats and 25 for the limit.
// Failures are simulated inside the browser: those requests are answered here and never reach the backend.
import { spawn } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { BASE, hasSecret, looksPrivate, madeUp, save, say, signIn } from "./common.mjs";

const MAX_REAL_LOOKUPS = 26;
const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let passed = 0, failed = 0;
const notes = [];
function ok(name, condition, observed = "") {
  if (condition) passed++; else failed++;
  notes.push({ name, ok: Boolean(condition), ...(condition ? {} : { observed }) });
  say(`   ${condition ? "ok  " : "FAIL"} ${name}${condition ? "" : `  -> ${JSON.stringify(observed)?.slice(0, 700)}`}`);
}

// ---------- The approved wording, read from docs/requirements.md, section 10 ----------
const doc = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/docs/requirements.md", "utf8").replace(/\r/g, "");
const lookupTable = doc.slice(doc.indexOf("### Lookup messages"), doc.indexOf("### Page behaviour"));
const wording = (state) => { const row = lookupTable.split("\n").find((line) => line.startsWith(`| ${state} | `)); if (!row) throw new Error(`no wording for ${state}`); return row.slice(`| ${state} | `.length, -2).replaceAll("**", ""); };
const SAYS = { notFound: wording("Not found"), unavailable: wording("Register unavailable"), rateLimited: wording("Register unavailable: rate limited"),
  tooLarge: wording("Register unavailable: record too large"), notChecked: wording("Register not checked"), missing: wording("Missing details"), wrongDate: wording("Register's date not usable: company") };

// ---------- Chrome ----------
const profile = here(`./chrome-${process.pid}`);
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check",
  "--disable-background-networking", "--disable-component-update", "--disable-sync", "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const debugAddress = await new Promise((resolve, reject) => { let text = ""; chrome.stderr.on("data", (part) => { text += part; const found = text.match(/ws:\/\/\S+/); if (found) resolve(found[0]); }); setTimeout(() => reject(new Error("Chrome did not start")), 20_000); });
const target = (await (await fetch(`http://127.0.0.1:${new URL(debugAddress).port}/json`)).json()).find((t) => t.type === "page");
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => { socket.onopen = resolve; });
let lastId = 0; const waiting = new Map(), listeners = {};
const send = (method, params = {}) => new Promise((resolve, reject) => { const id = ++lastId; waiting.set(id, { resolve, reject, method }); socket.send(JSON.stringify({ id, method, params })); });
socket.onmessage = ({ data }) => { const message = JSON.parse(data);
  if (message.id) { const call = waiting.get(message.id); waiting.delete(message.id); if (message.error) call.reject(new Error(`${call.method}: ${message.error.message}`)); else call.resolve(message.result); return; }
  listeners[message.method]?.(message.params); };
async function stop(code) { save("page", { notes, sent, replies, realLookups, blocked }); try { await send("Browser.close"); } catch { /* already closed */ } socket.close(); chrome.kill(); await wait(800); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch { say("the temporary Chrome profile could not be removed"); } process.exit(code); }

// ---------- Every request passes through here ----------
const origin = new URL(BASE).origin;
const sent = [], replies = [], blocked = [], messages = [];
let mode = "real", realLookups = 0, held = null;
const simulated = (identifiers, answer) => JSON.stringify({ results: identifiers.map((identifier) => ({ identifier, outcome: "unavailable", reason: "error", record: null, ...answer })) });
const record = { name: "SIMULATED NAME", status: "Active", listing: null, state: "Haryana", year: 2010, dateIsWrong: false, companyClass: null };
const fulfil = (requestId, code, body, type = "application/json") => send("Fetch.fulfillRequest", { requestId, responseCode: code, responseHeaders: [{ name: "Content-Type", value: type }], body: Buffer.from(body).toString("base64") });
listeners["Fetch.requestPaused"] = async ({ requestId, request }) => {
  const url = new URL(request.url);
  if (url.origin !== origin) { blocked.push(url.host || url.protocol); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return; }
  if (url.pathname === "/api/lookup") {
    const { identifiers } = JSON.parse(request.postData);
    sent.push({ mode, identifiers });
    if (mode === "fail") return void await send("Fetch.failRequest", { requestId, errorReason: "ConnectionFailed" });
    if (mode === "rate_limited" || mode === "record_too_large") return void await fulfil(requestId, 200, simulated(identifiers, { reason: mode }));
    if (mode === "504") return void await fulfil(requestId, 504, "An error occurred with your deployment\n\nFUNCTION_INVOCATION_TIMEOUT", "text/plain");
    if (mode === "hold") { held = { requestId, identifiers }; return; }
    realLookups += identifiers.length;
    if (realLookups > MAX_REAL_LOOKUPS) { say("STOPPED: this would be more real lookups than planned"); await send("Fetch.failRequest", { requestId, errorReason: "BlockedByClient" }); return void await stop(4); }
    sent.at(-1).at = Date.now();
  }
  await send("Fetch.continueRequest", { requestId, headers: Object.entries({ ...request.headers, ...signIn }).map(([name, value]) => ({ name, value })) });
};
const lookupsOnTheWay = new Map();
listeners["Network.responseReceived"] = ({ requestId, response }) => { if (new URL(response.url).pathname === "/api/lookup" && mode === "real") lookupsOnTheWay.set(requestId, response); };
listeners["Network.loadingFinished"] = async ({ requestId }) => { const response = lookupsOnTheWay.get(requestId); if (!response) return; lookupsOnTheWay.delete(requestId);
  const { body, base64Encoded } = await send("Network.getResponseBody", { requestId }); const text = base64Encoded ? Buffer.from(body, "base64").toString() : body;
  replies.push({ status: response.status, id: response.headers["x-vercel-id"] ?? null, ms: Date.now() - sent.findLast((s) => s.mode === "real").at, bytes: Buffer.byteLength(text), private: looksPrivate(text) || hasSecret(JSON.stringify(response.headers)), results: JSON.parse(text).results }); };
listeners["Runtime.consoleAPICalled"] = ({ args }) => messages.push(args.map((a) => a.value ?? a.description).join(" "));
listeners["Runtime.exceptionThrown"] = ({ exceptionDetails }) => messages.push(`exception: ${exceptionDetails.exception?.description ?? exceptionDetails.text}`);
let loaded; listeners["Page.loadEventFired"] = () => loaded?.();
for (const part of ["Page", "Runtime", "Network"]) await send(`${part}.enable`);
await send("Fetch.enable", { patterns: [{ urlPattern: "*" }] });

// ---------- Using the page ----------
const evaluate = async (expression) => { const { result, exceptionDetails } = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text); return result.value; };
async function open(width = 1280, height = 900) { await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false }); const done = new Promise((resolve) => { loaded = resolve; }); await send("Page.navigate", { url: `${BASE}/` }); await done; await wait(200); }
const see = () => evaluate(`(() => {
  const g = (id) => document.getElementById(id), b = g("check-button"), text = (e) => e ? e.textContent : null;
  const pairs = (list) => Object.fromEntries([...list].map((row) => [row.querySelector("dt").textContent, { value: row.querySelector("dd").firstChild.textContent, note: text(row.querySelector("small")) }]));
  return { shown: !g("results").hidden, heading: g("results-heading").textContent, summary: g("summary").textContent, register: g("register-summary").textContent, button: b.textContent, off: b.disabled,
    entries: [...g("result-list").children].map((li) => { const box = li.querySelector(".register"); return {
      line: text(li.querySelector(".result-line")), typed: text(li.querySelector(".result-text")), repeat: text(li.querySelector(".result-repeat")), status: li.querySelector(".result-status").lastChild.textContent,
      errors: [...li.querySelectorAll(".result-errors li")].map(text), warnings: [...li.querySelectorAll(".result-warnings li")].map(text),
      register: box ? box.className.split("register-")[1] : null, says: box ? [...box.children].filter((e) => e.tagName === "P" && !e.className).map(text) : [], about: box ? pairs(box.querySelectorAll("dl > div")) : {},
      details: pairs(li.querySelectorAll(":scope > dl > div")), sources: [...li.querySelectorAll(":scope > .result-source")].map(text) }; }) };
})()`);
async function put(text) { await evaluate(`(() => { const b = document.getElementById("identifiers"); b.focus(); b.select(); })()`); await send("Input.insertText", { text }); await wait(60); }
async function press(times = 1) { const [x, y] = await evaluate(`(() => { const e = document.getElementById("check-button"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  for (let i = 0; i < times; i++) for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 }); await wait(150); }
async function answered(limit = 45_000) { const started = Date.now(); let now; do { now = await see(); if (!now.off && now.button === "Check" && !/^Checking/.test(now.register)) return now; await wait(100); } while (Date.now() - started < limit); return now; }
async function shot(name) { const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true }); fs.writeFileSync(here(`./results/${name}.png`), Buffer.from(data, "base64")); }
const value = (entry, label) => entry.details[label]?.value ?? null;

try {
  await open();
  const title = await evaluate("document.title");
  if (title !== "CIN Checker: check company and LLP numbers") { say(`This is not our page, but "${title}". Stopped before any test.`); await stop(3); }

  // ---------- B. The same number more than once: 1 real lookup ----------
  say("B. The same number three times, one of them in lowercase, with a blank line between (T4)");
  await put("L17110MH1973PLC019786\n\n  l17110mh1973plc019786  \nL17110MH1973PLC019786");
  await press(3);
  let now = await answered();
  ok("three quick clicks sent one request, with one number", same(sent.map((s) => s.identifiers), [["L17110MH1973PLC019786"]]), sent);
  ok("three results, with the original line numbers and text", same(now.entries.map((e) => [e.line, e.typed]), [["Line 1", "L17110MH1973PLC019786"], ["Line 3", "l17110mh1973plc019786"], ["Line 4", "L17110MH1973PLC019786"]]), now.entries.map((e) => [e.line, e.typed]));
  ok("two of them say Same as line 1", same(now.entries.map((e) => e.repeat), [null, "Same as line 1", "Same as line 1"]), now.entries.map((e) => e.repeat));
  const outcomeB = now.entries.map((e) => e.register);
  ok("all three share one answer", new Set(outcomeB).size === 1, outcomeB);
  if (outcomeB[0] === "found") {
    ok("the answer is Reliance, on all three", now.entries.every((e) => e.about.Name.value === "RELIANCE INDUSTRIES LIMITED") && now.register === "Register: 3 found.", [now.register, now.entries.map((e) => e.about)]);
    await press(); now = await answered();
    ok("pressing Check again sends nothing", sent.length === 1, sent);
    await put("\nL17110MH1973PLC019786\n\nl17110mh1973plc019786"); await press(); now = await answered();
    ok("changed text with the same number sends nothing, and shows the answer", sent.length === 1 && now.entries.length === 2 && now.entries.every((e) => e.register === "found"), [sent.length, now.entries.map((e) => e.register)]);
  } else say(`   the register gave "${outcomeB[0]}", so pressing Check again was skipped: it would be a new lookup`);
  await shot("B-repeats");

  // ---------- C. 30 different numbers: 25 real lookups ----------
  say("\nC. 30 different valid numbers, two repeats and one mistake (T6, T72)");
  await open();
  const known = ["L17110MH1973PLC019786", "AAA-0565", "U99999MH2020PTC999999", "ZZZ-9999", "L27106CT1999PLC013756", "U14107ML2006PTC008239", "U99999DL9999PLC905030", "U74999DL2099PTC123456", "AAA-0072"];
  const first25 = [...known, ...madeUp(50, 16)], extra = madeUp(70, 5), before = sent.length;
  await put([...first25, ...extra, "l17110mh1973plc019786", extra[0].toLowerCase(), "L17110MH1973PLC01978"].join("\n"));
  await press();
  const early = await see();
  ok("the format results are on the page while the register is still being asked", early.shown && early.entries.length === 33 && early.off && early.button === "Checking…", [early.entries.length, early.button]);
  now = await answered();
  const requestC = sent.slice(before);
  ok("one request, with exactly the first 25 different numbers, in order", requestC.length === 1 && same(requestC[0].identifiers, first25), requestC.map((s) => s.identifiers.length));
  const at = (line) => now.entries[line - 1];
  const past = [26, 27, 28, 29, 30, 32].map(at);
  ok("lines 26 to 30, and the repeat of line 26, say that the limit was reached", past.every((e) => e.register === "not_checked" && same(e.says, [SAYS.notChecked]) && e.about.Name.value === "Not checked" && e.about.Status.value === "Not checked"), past.map((e) => [e.register, e.says]));
  ok("they are still valid, with their decoded details", past.every((e) => e.status === "Valid format" && value(e, "Listing") === "Unlisted" && value(e, "State") === "Maharashtra" && value(e, "Year of incorporation") === "2020" && value(e, "Company type") === "Private limited company"), past.map((e) => e.details));
  ok("line 31 repeats line 1 and shares its answer", at(31).repeat === "Same as line 1" && at(31).register === at(1).register, at(31));
  ok("line 33 is invalid, with the reason and no lookup", at(33).status === "Invalid format" && same(at(33).errors, ["A CIN has 21 characters. This one has 20."]) && at(33).register === null, at(33));
  const counts = {}; for (const e of now.entries.slice(0, 25)) counts[e.register] = (counts[e.register] ?? 0) + 1;
  ok("all 25 were answered: found or not found", (counts.found ?? 0) + (counts.not_found ?? 0) === 25, counts);
  say(`   the 25 answers: ${JSON.stringify(counts)}. The page says: ${now.summary} | ${now.register}`);
  await shot("C-limit");

  say("\n   The approved real examples (T23 to T29), which are among the 25:");
  ok("T23 Reliance: Listed, Maharashtra, 1973, class Public", at(1).register === "found" && at(1).about.Name.value === "RELIANCE INDUSTRIES LIMITED" && same(["Listing", "State", "Year of incorporation", "Class in the register"].map((l) => value(at(1), l)), ["Listed", "Maharashtra", "1973", "Public"]), at(1));
  ok("T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing", at(2).register === "found" && at(2).about.Name.value === "TERRA NOVA SUPPLY SERVICES LLP" && value(at(2), "State") === "Haryana" && value(at(2), "Year of incorporation") === "2010" && value(at(2), "Listing") === "Not applicable to LLPs" && at(2).says.length === 0, at(2));
  ok("T28 the register's year comes first, with a note about the CIN's", at(6).register === "found" && value(at(6), "Year of incorporation") === "2008" && at(6).details["Year of incorporation"].note === "The CIN indicates the year as 2006.", at(6));
  ok("T29 an impossible date in the register: explained, with a warning", at(7).register === "found" && at(7).says.includes(SAYS.missing) && value(at(7), "Year of incorporation") === "9999" && at(7).details["Year of incorporation"].note === SAYS.wrongDate && at(7).warnings.some((w) => w.includes("9999 is in the future")), at(7));
  ok("a future year gives a warning, and the number stays valid", at(8).status === "Valid format" && at(8).warnings.some((w) => w.includes("2099 is in the future")), at(8));
  say(`   T53, for information: AAA-0072 is "${at(9).register}", status "${at(9).about.Status?.value}", and says "${at(9).status}"`);

  // ---------- A. Not found: the same page, so no new lookup ----------
  say("\nA. Numbers that are not in the register (T25, T26, T27)");
  const beforeA = sent.length;
  await put(["U99999MH2020PTC999999", "ZZZ-9999", "L27106CT1999PLC013756"].join("\n")); await press(); now = await answered();
  ok("their answers were remembered: no new request", sent.length === beforeA, sent.slice(beforeA));
  const [company, llp, chhattisgarh] = now.entries;
  ok("all three are not found, and still say Valid format", now.entries.every((e) => e.register === "not_found" && e.status === "Valid format") && now.register === "Register: 3 not found.", [now.register, now.entries.map((e) => [e.register, e.status])]);
  ok("each one has the approved message", now.entries.every((e) => e.says[0] === SAYS.notFound), now.entries.map((e) => e.says));
  ok("T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited", same(["Company or LLP", "Listing", "State", "Year of incorporation", "Company type"].map((l) => value(company, l)), ["Company", "Unlisted", "Maharashtra", "2020", "Private limited company"]) && company.sources.some((s) => s.startsWith("Decoded from CIN: ")), [company.details, company.sources]);
  ok("T26 an LLPIN has nothing to decode: name, status, state and year are Not available", [llp.about.Name.value, llp.about.Status.value, value(llp, "State"), value(llp, "Year of incorporation")].every((v) => v === "Not available") && value(llp, "Listing") === "Not applicable to LLPs" && value(llp, "Company or LLP") === "LLP", llp);
  ok("T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained", value(chhattisgarh, "State") === "Chhattisgarh" && chhattisgarh.says.some((s) => /appears to have no Chhattisgarh companies/.test(s)), chhattisgarh.says);
  const all = await evaluate("document.body.innerText");
  const claims = all.split(/(?<=[.!?])\s+/).filter((s) => /not exist|no such|fake|doesn.t exist|\blive\b|real-time|up to date/i.test(s) && !/does not mean/.test(s));
  ok("nothing on the page claims that a company or LLP does not exist, or that the data is live", claims.length === 0, claims);
  await shot("A-not-found");

  // ---------- D. Failures, simulated inside the browser: 0 lookups ----------
  say("\nD. Failures. These replies are simulated in the browser and never reach the backend");
  await open();
  const two = ["U74999DL2020PTC000001", "AAA-0565"], realBefore = realLookups;
  const state = () => now.entries.map((e) => e.register);
  mode = "fail"; await put(two.join("\n")); await press(); now = await answered();
  ok("connection lost: unavailable, with the approved message", same(state(), ["unavailable", "unavailable"]) && now.entries.every((e) => same(e.says, [SAYS.unavailable])), now.entries.map((e) => e.says));
  ok("the format results stay: Delhi, 2020 for the company", value(now.entries[0], "State") === "Delhi" && value(now.entries[0], "Year of incorporation") === "2020" && now.entries.every((e) => e.status === "Valid format") && now.register === "Register: 2 unavailable. The format results above are not affected.", [now.register, now.entries[0].details]);
  let requests = sent.length; mode = "rate_limited"; await press(); now = await answered();
  ok("pressing Check again tries the failed numbers once more", sent.length === requests + 1 && same(sent.at(-1).identifiers, two), sent.slice(requests));
  ok("rate limited: the approved message", now.entries.every((e) => same(e.says, [SAYS.rateLimited])), now.entries.map((e) => e.says));
  mode = "record_too_large"; await press(); now = await answered();
  ok("record too large: the approved message, which does not suggest waiting", now.entries.every((e) => same(e.says, [SAYS.tooLarge])) && !/few minutes/.test(SAYS.tooLarge), now.entries.map((e) => e.says));
  mode = "504"; await press(); now = await answered();
  ok("Vercel's own time-out page (504): unavailable, without technical details", now.entries.every((e) => same(e.says, [SAYS.unavailable])), now.entries.map((e) => e.says));

  say("   no reply at all. This part takes about 36 seconds");
  mode = "hold"; requests = sent.length; await press(); const startedAt = Date.now(); now = await see();
  ok("the page says that it is checking, and the button is off", same(state(), ["waiting", "waiting"]) && now.off && now.button === "Checking…", [state(), now.button]);
  await wait(33_500 - (Date.now() - startedAt)); now = await see();
  ok("after 33.5 seconds it still waits", same(state(), ["waiting", "waiting"]) && now.off, state());
  now = await answered(6_000); const waited = (Date.now() - startedAt) / 1000;
  ok(`after about 35 seconds it stops waiting (${waited.toFixed(1)}), and the button is back`, same(state(), ["unavailable", "unavailable"]) && waited > 34 && waited < 36.5, [state(), waited]);
  await press(); now = await see();
  ok("trying again sends nothing, because the first request is still open", sent.length === requests + 1 && same(state(), ["waiting", "waiting"]), [sent.length - requests, state()]);
  await fulfil(held.requestId, 200, simulated(held.identifiers, { outcome: "found", reason: null, record })); now = await answered(3_000);
  ok("the late answer is still shown", same(state(), ["found", "found"]) && now.entries.every((e) => e.about.Name.value === "SIMULATED NAME"), state());
  ok("none of these reached the backend", realLookups === realBefore, realLookups - realBefore);

  // ---------- Afterwards ----------
  say("\nEverything together");
  ok("two real requests in all, with 1 and 25 numbers", same(sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length), [1, 25]), sent.filter((s) => s.mode === "real").map((s) => s.identifiers.length));
  ok("both real replies: 200, one result for each number, under 30,000 bytes, nothing private", replies.length === 2 && replies.every((r) => r.status === 200 && r.bytes < 30_000 && !r.private) && same(replies.map((r) => r.results.length), [1, 25]), replies.map((r) => [r.status, r.bytes, r.private, r.results.length]));
  ok("the page asked no other site", blocked.length === 0, blocked);
  ok("no errors in the page's console", messages.length === 0, messages);
  for (const r of replies) say(`   real reply: ${r.status}, ${r.results.length} result(s), ${r.ms} ms, ${r.bytes} bytes`);
} catch (error) { failed++; say(`   the test itself stopped: ${error.message}`); }
say(`\n${passed} of ${passed + failed} passed. Real lookups: ${realLookups}`);
await stop(failed ? 1 : 0);

```

</details>

<details>
<summary>Output of tool call 884 · 21:32:40</summary>

```text
File created successfully at: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\page-tests.mjs (file state is current in your context — no need to Read it back)
```

</details>

<details>
<summary>Tool call 885 · Bash: Rehearse the backend tests on this computer with a pretend register · 21:32:42</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/preview" && : > lookups-local.log && export LOOKUP_LOG="$S/preview/lookups-local.log" && (cd "$S/pre/copy-commit" && PORT=3999 NODE_OPTIONS="--import=file:///$S/preview/fake-register.mjs" node scripts/dev-server.js > "$S/preview/server-local.txt" 2>&1 &) ; for i in $(seq 1 40); do curl -s -o /dev/null --max-time 2 http://localhost:3999/ && break; sleep 0.25; done; unset NODE_OPTIONS; echo "##### rehearsal: backend"; BASE=http://localhost:3999 timeout 60 node api-tests.mjs; echo "exit $?"; echo "pretend lookups so far: $(wc -l < lookups-local.log) ($(sort lookups-local.log | uniq -c | tr '\n' ' '))"
```

**description:** `Rehearse the backend tests on this computer with a pretend register`

**timeout:** `110000`

</details>

<details>
<summary>Output of tool call 885 · 21:32:50</summary>

```text
##### rehearsal: backend
page files the same as in commit f24b291: 8 of 8
   ok   /src/register.js answers 404
   ok   /.env answers 404
   ok   /package.json answers 404
   ok   /vercel.json answers 404
   ok   /api/lookup.js answers 404

14 requests to /api/lookup, with at most 1 real lookup
   ok   C1. 26 different valid numbers: 400, 117 ms, reply 55 bytes
   ok   C2. 51 entries: 400, 6 ms, reply 46 bytes
   ok   C3. 2,001 bytes: 413, 32 ms, reply 64 bytes
   ok   C4. exactly 2,000 bytes: 200, 8 ms, reply 308 bytes
   ok   C5. exactly 50 entries, all with a missing hyphen: 200, 7 ms, reply 9004 bytes
   ok   C6. 50 entries with 7 mistakes each: size of the reply: 200, 12 ms, reply 17360 bytes
   ok   C7. 100,000 bytes: 413, 8 ms, reply 64 bytes
   ok   C8. 2,001 bytes, but only about 720 characters: 413, 7 ms, reply 64 bytes
   ok   C9. not sent as JSON: 415, 7 ms, reply 37 bytes
   ok   C10. broken JSON: 400, 8 ms, reply 55 bytes
   ok   C11. an empty list: 400, 7 ms, reply 55 bytes
   ok   C12. GET instead of POST: 405, 2 ms, reply 18 bytes
   ok   C13. five different bad entries: 200, 6 ms, reply 969 bytes
   ok   B2. AAA-0565 three times, written differently: 200, 155 ms, reply 225 bytes

the reply to B2: {"results":[{"identifier":"AAA-0565","outcome":"found","reason":null,"record":{"name":"TERRA NOVA SUPPLY SERVICES LLP","status":"Active","listing":null,"state":"Haryana","year":2010,"dateIsWrong":false,"companyClass":null}}]}

14 of 14 as expected
exit 0
pretend lookups so far: 1 (      1 AAA-0565 )
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 21:32:55 IST

The backend rehearsal works: 14 of 14, with exactly one pretend lookup. Now the page rehearsal in Chrome.

<details>
<summary>Tool call 886 · Bash: Rehearse the page tests in Chrome with a pretend register · 21:32:57</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/preview" && : > lookups-local.log; BASE=http://localhost:3999 timeout 110 node page-tests.mjs; echo "exit $?"; echo "pretend lookups: $(wc -l < lookups-local.log), different: $(sort -u lookups-local.log | wc -l), repeated: $(sort lookups-local.log | uniq -d | tr '\n' ' ')"; ls results; ls -d chrome-* 2>/dev/null || echo "temporary Chrome profile removed"
```

**description:** `Rehearse the page tests in Chrome with a pretend register`

**timeout:** `130000`

</details>

<details>
<summary>Output of tool call 886 · 21:33:47</summary>

```text
B. The same number three times, one of them in lowercase, with a blank line between (T4)
   ok   three quick clicks sent one request, with one number
   ok   three results, with the original line numbers and text
   ok   two of them say Same as line 1
   ok   all three share one answer
   ok   the answer is Reliance, on all three
   ok   pressing Check again sends nothing
   ok   changed text with the same number sends nothing, and shows the answer

C. 30 different valid numbers, two repeats and one mistake (T6, T72)
   ok   the format results are on the page while the register is still being asked
   ok   one request, with exactly the first 25 different numbers, in order
   ok   lines 26 to 30, and the repeat of line 26, say that the limit was reached
   ok   they are still valid, with their decoded details
   ok   line 31 repeats line 1 and shares its answer
   ok   line 33 is invalid, with the reason and no lookup
   ok   all 25 were answered: found or not found
   the 25 answers: {"found":5,"not_found":20}. The page says: 33 entries: 32 with a valid format, 1 with an invalid format. 2 repeats. 2 with a warning. | Register: 6 found, 20 not found, 6 not checked.

   The approved real examples (T23 to T29), which are among the 25:
   ok   T23 Reliance: Listed, Maharashtra, 1973, class Public
   ok   T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing
   ok   T28 the register's year comes first, with a note about the CIN's
   ok   T29 an impossible date in the register: explained, with a warning
   ok   a future year gives a warning, and the number stays valid
   T53, for information: AAA-0072 is "found", status "Strike Off", and says "Valid format"

A. Numbers that are not in the register (T25, T26, T27)
   ok   their answers were remembered: no new request
   ok   all three are not found, and still say Valid format
   ok   each one has the approved message
   ok   T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited
   ok   T26 an LLPIN has nothing to decode: name, status, state and year are Not available
   ok   T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained
   ok   nothing on the page claims that a company or LLP does not exist, or that the data is live

D. Failures. These replies are simulated in the browser and never reach the backend
   ok   connection lost: unavailable, with the approved message
   ok   the format results stay: Delhi, 2020 for the company
   ok   pressing Check again tries the failed numbers once more
   ok   rate limited: the approved message
   ok   record too large: the approved message, which does not suggest waiting
   ok   Vercel's own time-out page (504): unavailable, without technical details
   no reply at all. This part takes about 36 seconds
   ok   the page says that it is checking, and the button is off
   ok   after 33.5 seconds it still waits
   ok   after about 35 seconds it stops waiting (34.9), and the button is back
   ok   trying again sends nothing, because the first request is still open
   ok   the late answer is still shown
   ok   none of these reached the backend

Everything together
   ok   two real requests in all, with 1 and 25 numbers
   ok   both real replies: 200, one result for each number, under 30,000 bytes, nothing private
   ok   the page asked no other site
   ok   no errors in the page's console
   real reply: 200, 1 result(s), 144 ms, 247 bytes
   real reply: 200, 25 result(s), 1226 ms, 2873 bytes

42 of 42 passed. Real lookups: 26
exit 0
pretend lookups: 26, different: 25, repeated: L17110MH1973PLC019786 
A-not-found.png
B-repeats.png
C-limit.png
local-api.json
local-page.json
temporary Chrome profile removed
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:34:00**

The rehearsal passed all 42 checks with the planned number of lookups. Next I'll run scenario D on the backend, with the committed code against a pretend register that hangs, fails or refuses.



<details>
<summary>Tool call 887 · Bash: Test the committed backend against a pretend register that fails in eight ways, in real time · 21:34:15</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; powershell.exe -NoProfile -Command "Get-NetTCPConnection -LocalPort 3999 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id \$_ -Force -Confirm:\$false }"; sleep 1
cat > "$S/preview/fake-failing.mjs" <<'EOF'
// A pretend data.gov.in that fails in a way chosen for each test. Nothing leaves this computer.
import fs from "node:fs"; import { createServer } from "node:http";
process.env.DATA_GOV_IN_API_KEY = "MADE-UP-KEY-123456789";
let plan = "ok", asked = [], now = 0, most = 0; const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers });
const found = (CIN) => json({ status: "ok", records: [{ CIN, CompanyName: "A PRETEND COMPANY", CompanyStatus: "Active", Listingstatus: "Unlisted", CompanyStateCode: "delhi", CompanyRegistrationdate_date: "2020-01-01", CompanyClass: "Private" }] });
globalThis.fetch = async (address, { signal, redirect }) => {
  const id = new URL(address).searchParams.get("filters[CIN]"); asked.push(id); now++; most = Math.max(most, now); const times = asked.filter((x) => x === id).length;
  try {
    if (plan === "hang") await new Promise((_, no) => signal.addEventListener("abort", () => no(signal.reason)));
    await wait(100); signal.throwIfAborted();
    if (plan === "503 once" && times === 1) return json({}, 503);
    if (plan === "503 always") return json({}, 503);
    if (plan === "no connection") throw new TypeError(`fetch failed ${address}`); // a message with the key in it
    if (plan === "429 at the third" && asked.indexOf(id) >= 2) return json({}, 429);
    if (plan === "403") return json({ error: "Key not authorised" }, 403);
    if (plan === "redirect") { if (redirect !== "error") return json({ leaked: true }); throw new TypeError("unexpected redirect"); }
    if (plan === "not json") return new Response("<html>down for maintenance</html>");
    return found(id);
  } finally { now--; }
};
createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.searchParams.has("plan")) { plan = u.searchParams.get("plan"); asked = []; most = 0; } s.end(JSON.stringify({ asked: asked.length, different: new Set(asked).size, most })); }).listen(3998, "127.0.0.1");
EOF
cat > "$S/preview/failing-tests.mjs" <<'EOF'
import fs from "node:fs";
const cins = (n) => Array.from({ length: n }, (_, i) => `U74999DL2020PTC${String(i + 1).padStart(6, "0")}`);
const control = async (plan) => (await fetch(`http://127.0.0.1:3998/${plan ? `?plan=${encodeURIComponent(plan)}` : ""}`)).json();
let bad = 0;
for (const [plan, count, want] of [
  ["503 once", 1, (r, a) => r[0].outcome === "found" && a.asked === 2], ["503 always", 1, (r, a) => r[0].reason === "error" && a.asked === 2],
  ["no connection", 2, (r, a) => r.every((x) => x.outcome === "unavailable" && x.reason === "error") && a.asked === 4], ["redirect", 1, (r, a) => r[0].outcome === "unavailable" && a.asked === 2],
  ["429 at the third", 10, (r, a) => r.filter((x) => x.outcome === "found").length === 2 && r.filter((x) => x.reason === "rate_limited").length === 8 && a.asked <= 5],
  ["403", 1, (r, a) => r[0].reason === "error" && a.asked === 1], ["not json", 1, (r, a) => r[0].reason === "error" && a.asked === 1],
  ["hang", 25, (r, a, s) => r.length === 25 && r.every((x) => x.outcome === "unavailable" && x.reason === "error") && a.most === 3 && s > 29 && s < 31]]) {
  await control(plan); const t = performance.now();
  const response = await fetch("http://localhost:3999/api/lookup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ identifiers: cins(count) }) });
  const text = await response.text(), seconds = (performance.now() - t) / 1000, a = await control(), { results } = JSON.parse(text);
  const tally = {}; for (const r of results) { const k = r.reason ?? r.outcome; tally[k] = (tally[k] ?? 0) + 1; }
  const good = response.status === 200 && want(results, a, seconds) && !/MADE-UP|api-key|api\.data/.test(text); if (!good) bad++;
  console.log(`   ${good ? "ok  " : "FAIL"} ${plan}, ${count} number(s): ${response.status} after ${seconds.toFixed(2)} s, ${JSON.stringify(tally)}; the register was asked ${a.asked} time(s), at most ${a.most} at once`);
}
process.exit(bad ? 1 : 0);
EOF
(cd "$S/pre/copy-commit" && PORT=3999 NODE_OPTIONS="--import=file:///$S/preview/fake-failing.mjs" node scripts/dev-server.js > "$S/preview/server-failing.txt" 2>&1 &); for i in $(seq 1 40); do curl -s -o /dev/null --max-time 2 http://localhost:3999/ && break; sleep 0.25; done
timeout 90 node "$S/preview/failing-tests.mjs"; echo "exit $?"; echo "=== what the backend logged"; cat "$S/preview/server-failing.txt"; echo "=== key, address or a number in the log: $(grep -cE 'MADE-UP|api-key|api\.data|U74999' "$S/preview/server-failing.txt")"
powershell.exe -NoProfile -Command "Get-NetTCPConnection -LocalPort 3998,3999 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id \$_ -Force -Confirm:\$false }"; sleep 1; curl -s -o /dev/null --max-time 2 http://localhost:3999/ && echo "STILL RUNNING" || echo "server stopped"
```

**description:** `Test the committed backend against a pretend register that fails in eight ways, in real time`

**timeout:** `130000`

</details>

<details>
<summary>Tool call 888 · Bash: Run the automated tests on the clean copy and list those about failures, limits and repeats · 21:34:18</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S/pre/copy-commit" && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > "$S/preview/test-commit.txt" 2>&1; echo "all automated tests on a clean copy of f24b291: exit $?"; grep -E "^ℹ (tests|pass|fail|skipped)" "$S/preview/test-commit.txt"; echo "=== the ones about failures, limits and repeats"; grep -E "^\s*✔.*(T3[0-9]|API-[0-9]|T4[02]|T9[0-9]|REL-4|IN-1[148]|SEC-9|UX-4|UX-10|T4:|T89|rate limit|redirect|503|timeout|repeat|50 entries|2,000)" "$S/preview/test-commit.txt" | sed 's/ ([0-9.]*ms)//' | cut -c1-170 | head -60
```

**description:** `Run the automated tests on the clean copy and list those about failures, limits and repeats`

**timeout:** `125000`

</details>

<details>
<summary>Output of tool call 887 · 21:35:05</summary>

```text
   ok   503 once, 1 number(s): 200 after 1.32 s, {"found":1}; the register was asked 2 time(s), at most 1 at once
   ok   503 always, 1 number(s): 200 after 1.23 s, {"error":1}; the register was asked 2 time(s), at most 1 at once
   ok   no connection, 2 number(s): 200 after 1.24 s, {"error":2}; the register was asked 4 time(s), at most 2 at once
   ok   redirect, 1 number(s): 200 after 1.23 s, {"error":1}; the register was asked 2 time(s), at most 1 at once
   ok   429 at the third, 10 number(s): 200 after 0.23 s, {"found":2,"rate_limited":8}; the register was asked 5 time(s), at most 3 at once
   ok   403, 1 number(s): 200 after 0.11 s, {"error":1}; the register was asked 1 time(s), at most 1 at once
   ok   not json, 1 number(s): 200 after 0.12 s, {"error":1}; the register was asked 1 time(s), at most 1 at once
   ok   hang, 25 number(s): 200 after 30.02 s, {"error":25}; the register was asked 12 time(s), at most 3 at once
exit 0
=== what the backend logged
CIN Checker is running at http://localhost:3999
Press Ctrl+C to stop.
Register lookup: 1 of 1 unavailable (http_503: 1)
Register lookup: 2 of 2 unavailable (connection_failed: 2)
Register lookup: 1 of 1 unavailable (connection_failed: 1)
Register lookup: 8 of 10 unavailable (rate_limited: 8)
Register lookup: 1 of 1 unavailable (http_403: 1)
Register lookup: 1 of 1 unavailable (unreadable_reply: 1)
Register lookup: 25 of 25 unavailable (timeout: 6, out_of_time: 19)
=== key, address or a number in the log: 0
server stopped
```

</details>

<details>
<summary>Output of tool call 888 · 21:35:22</summary>

```text
all automated tests on a clean copy of f24b291: exit 0
ℹ tests 410
ℹ pass 409
ℹ fail 0
ℹ skipped 1
=== the ones about failures, limits and repeats
  ✔ repeated clicks during a slow lookup send one request
✔ UX-4: the page never sends the same submission twice while it is running
  ✔ IN-11: each check still covers at most 25 numbers, including those that are running
    ✔ trying again does not repeat the lookup, and the late answer is used
  ✔ UX-10: no reply within 35 seconds
✔ UX-4: the page never asks again about a number that is being looked up
✔ T89: different text can be checked straight away, and only its answers are shown
✔ T90: checking again asks only for what failed
  ✔ T4: the same CIN three times gives three results and one lookup
  ✔ T4: repeats are looked up once, after tidying
  ✔ T38: 25 different identifiers, even with repeats, and never more than 3 at once
  ✔ T42: 26 different identifiers
  ✔ IN-11: bad entries do not use a place in the limit of 25
✔ IN-14: an entry that is not valid gets its own answer, and never stops the others
  ✔ exactly 2,000 bytes are accepted, and 2,001 are not
  ✔ exactly 50 entries are accepted, and 51 are not, even if some are valid
  ✔ T56 and IN-14: 25 mistakes among 25 valid numbers stop none of them
  ✔ a refusal never repeats or logs what was sent
✔ IN-18: limits on one request
  ✔ 50 entries with every possible mistake: at most 20,000 bytes
  ✔ T94: 25 of the largest records and 25 entries with every possible mistake: at most 30,000 bytes
  ✔ each entry that is not valid has its own result and position, but repeats of a valid number share one
  ✔ an entry is repeated up to 100 characters, and its position says which one it was
  ✔ a valid number among very many spaces is still accepted, and the spaces are not repeated
  ✔ T95: a record that is too large is refused whole after one attempt, and the page is told why
✔ SEC-9: the size of a reply
✔ API-9: a redirect is never followed, so the key never reaches another site
  ✔ the visitor is told about rate limiting
✔ UX-10: a request without a reply is closed after 60 seconds, and not before
✔ UX-10: the time limits in different files fit together
✔ T39: no file sent to the browser mentions the key or data.gov.in's API
  ✔ SEC-9: a record of more than 600 bytes is refused whole
  ✔ SEC-9: no detail is ever cut: it is given in full, or the whole record is refused
  ✔ T37: blank or missing details become null
✔ T32: an empty list means not found, after exactly one request
  ✔ T31: timeout, then success
  ✔ T30: timeout twice is unavailable, with no third request
  ✔ T31: connection_failed, then success
  ✔ T30: connection_failed twice is unavailable, with no third request
  ✔ T31: http_500, then success
  ✔ T30: http_500 twice is unavailable, with no third request
  ✔ T31: http_502, then success
  ✔ T30: http_502 twice is unavailable, with no third request
  ✔ T31: http_503, then success
  ✔ T30: http_503 twice is unavailable, with no third request
  ✔ T31: http_504, then success
  ✔ T30: http_504 twice is unavailable, with no third request
  ✔ API-4: the time limit also covers a reply that stops half way
  ✔ API-5: waits before the retry
  ✔ T34: a refused key
  ✔ T35: a different company's record
  ✔ T34: with no key, no request is sent
  ✔ T33: a 429 is never retried, stops the rest, and keeps earlier results
  ✔ API-6: a lookup waiting to retry does not send its retry
✔ rate limiting
  ✔ T38: never more than 3 at once, and results keep their order
  ✔ REL-4: one failure does not affect the others
  ✔ T36: when every request hangs, everything still stops at the total limit
  ✔ API-7: the total limit also shortens a request that has just started
✔ T40: the key and the address never appear in results, even when an error contains them
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 21:35:27 IST

All local checks pass, and nothing has gone to the Preview or data.gov.in yet. Everything is ready for the real run, so this is where I need your permission.

<details>
<summary>Tool call 889 · AskUserQuestion · 21:35:29</summary>

**questions:**

```json
[
  {
    "question": "The Preview needs a Vercel login, and you asked me to pause whenever authentication is needed. May I use your existing Vercel CLI sign-in to open the Preview for these tests?",
    "header": "Sign-in",
    "multiSelect": false,
    "options": [
      {
        "label": "Yes, use my sign-in (Recommended)",
        "description": "Vercel gives me a temporary token that expires after 12 hours. I keep it in memory, send it only to this Preview and never show it. No Vercel setting changes. The tests send 16 requests to /api/lookup and need 27 real data.gov.in lookups (54 requests at most, if every lookup is retried)."
      },
      {
        "label": "I'll test in my browser",
        "description": "I give you short steps to follow on the Preview while you are signed in, and you send me what you see. Some of the request limits are harder to test this way."
      },
      {
        "label": "Skip the Preview tests",
        "description": "I report the local results only, and mark every Preview scenario as not tested."
      }
    ]
  }
]
```

</details>

<details>
<summary>Output of tool call 889 · 21:36:08</summary>

```text
Your questions have been answered: "The Preview needs a Vercel login, and you asked me to pause whenever authentication is needed. May I use your existing Vercel CLI sign-in to open the Preview for these tests?"="Yes, use my sign-in (Recommended)". You can now continue with these answers in mind.
```

</details>

### Claude · 30 December 2026, 21:36:11 IST

Thank you. I'll start with the backend requests, which include only one real lookup.

<details>
<summary>Tool call 890 · PowerShell: Send the 14 planned requests to the Preview backend, with one real lookup · 21:36:13</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"started " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$env:BASE = 'https://cin-checker-git-hosting-test-first-byte3.vercel.app'
cmd /c "vercel env run --scope first-byte3 --project cin-checker -- node ..\preview\api-tests.mjs 2>&1" | ForEach-Object { "$_" }
"exit $LASTEXITCODE"
Remove-Item Env:BASE
"files here: " + ((Get-ChildItem -Force | Select-Object -ExpandProperty Name) -join ', ')
"ended " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
```

**description:** `Send the 14 planned requests to the Preview backend, with one real lookup`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 890 · 21:36:40</summary>

```text
started 2026-12-30 21:36:29

page files the same as in commit f24b291: 8 of 8
   ok   /src/register.js answers 404
   ok   /.env answers 404
   ok   /package.json answers 404
   ok   /vercel.json answers 404
   LOOK /api/lookup.js answers 405

14 requests to /api/lookup, with at most 1 real lookup
   ok   C1. 26 different valid numbers: 400, 90 ms, reply 55 bytes
   ok   C2. 51 entries: 400, 50 ms, reply 46 bytes
   ok   C3. 2,001 bytes: 413, 69 ms, reply 64 bytes
   ok   C4. exactly 2,000 bytes: 200, 70 ms, reply 308 bytes
   ok   C5. exactly 50 entries, all with a missing hyphen: 200, 62 ms, reply 9004 bytes
   ok   C6. 50 entries with 7 mistakes each: size of the reply: 200, 67 ms, reply 17360 bytes
   ok   C7. 100,000 bytes: 413, 102 ms, reply 64 bytes
   ok   C8. 2,001 bytes, but only about 720 characters: 413, 59 ms, reply 64 bytes
   ok   C9. not sent as JSON: 415, 56 ms, reply 37 bytes
   ok   C10. broken JSON: 400, 53 ms, reply 55 bytes
   ok   C11. an empty list: 400, 53 ms, reply 55 bytes
   ok   C12. GET instead of POST: 405, 50 ms, reply 0 bytes
   ok   C13. five different bad entries: 200, 50 ms, reply 969 bytes
   ok   B2. AAA-0565 three times, written differently: 200, 833 ms, reply 225 bytes

the reply to B2: {"results":[{"identifier":"AAA-0565","outcome":"found","reason":null,"record":{"name":"TERRA NOVA SUPPLY SERVICES LLP","status":"Active","listing":null,"state":"Haryana","year":2010,"dateIsWrong":false,"companyClass":null}}]}

14 of 14 as expected
exit 0
files here: 
ended 2026-12-30 21:36:40
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:36:57**

All 14 Preview replies match expectations; scenario E's `/api/lookup.js` returned 405 instead of 404, hinting at a second route, which I'll check after the page test and the 26 real lookups.



<details>
<summary>Tool call 891 · PowerShell: Use the Preview page in Chrome, with at most 26 real lookups · 21:36:59</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"started " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
$env:BASE = 'https://cin-checker-git-hosting-test-first-byte3.vercel.app'
cmd /c "vercel env run --scope first-byte3 --project cin-checker -- node ..\preview\page-tests.mjs 2>&1" | ForEach-Object { "$_" }
"exit $LASTEXITCODE"
Remove-Item Env:BASE
"ended " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
```

**description:** `Use the Preview page in Chrome, with at most 26 real lookups`

**timeout:** `240000`

</details>

<details>
<summary>Output of tool call 891 (error) · 21:37:57</summary>

```text
Exit code 1
started 2026-12-30 21:37:03

B. The same number three times, one of them in lowercase, with a blank line between (T4)
   ok   three quick clicks sent one request, with one number
   ok   three results, with the original line numbers and text
   ok   two of them say Same as line 1
   ok   all three share one answer
   ok   the answer is Reliance, on all three
   ok   pressing Check again sends nothing
   ok   changed text with the same number sends nothing, and shows the answer

C. 30 different valid numbers, two repeats and one mistake (T6, T72)
   ok   the format results are on the page while the register is still being asked
   ok   one request, with exactly the first 25 different numbers, in order
   ok   lines 26 to 30, and the repeat of line 26, say that the limit was reached
   ok   they are still valid, with their decoded details
   ok   line 31 repeats line 1 and shares its answer
   ok   line 33 is invalid, with the reason and no lookup
   FAIL all 25 were answered: found or not found  -> {"found":5,"not_found":5,"unavailable":15}
   the 25 answers: {"found":5,"not_found":5,"unavailable":15}. The page says: 33 entries: 32 with a valid format, 1 with an invalid format. 2 repeats. 2 with a warning. | Register: 6 found, 5 not found, 15 unavailable, 6 not checked. The format results above are not affected.

   The approved real examples (T23 to T29), which are among the 25:
   ok   T23 Reliance: Listed, Maharashtra, 1973, class Public
   ok   T24 Terra Nova: LLP, Haryana, 2010, listing not applicable, nothing missing
   ok   T28 the register's year comes first, with a note about the CIN's
   ok   T29 an impossible date in the register: explained, with a warning
   ok   a future year gives a warning, and the number stays valid
   T53, for information: AAA-0072 is "found", status "Strike Off", and says "Valid format"

A. Numbers that are not in the register (T25, T26, T27)
   ok   their answers were remembered: no new request
   ok   all three are not found, and still say Valid format
   ok   each one has the approved message
   ok   T25 keeps its decoded details: Unlisted, Maharashtra, 2020, Private limited
   ok   T26 an LLPIN has nothing to decode: name, status, state and year are Not available
   ok   T27 a real company that the copy lacks: Chhattisgarh is decoded and the gap is explained
   ok   nothing on the page claims that a company or LLP does not exist, or that the data is live

D. Failures. These replies are simulated in the browser and never reach the backend
   ok   connection lost: unavailable, with the approved message
   ok   the format results stay: Delhi, 2020 for the company
   ok   pressing Check again tries the failed numbers once more
   ok   rate limited: the approved message
   ok   record too large: the approved message, which does not suggest waiting
   ok   Vercel's own time-out page (504): unavailable, without technical details
   no reply at all. This part takes about 36 seconds
   ok   the page says that it is checking, and the button is off
   ok   after 33.5 seconds it still waits
   ok   after about 35 seconds it stops waiting (34.9), and the button is back
   ok   trying again sends nothing, because the first request is still open
   ok   the late answer is still shown
   ok   none of these reached the backend

Everything together
   ok   two real requests in all, with 1 and 25 numbers
   ok   both real replies: 200, one result for each number, under 30,000 bytes, nothing private
   ok   the page asked no other site
   ok   no errors in the page's console
   real reply: 200, 1 result(s), 1529 ms, 247 bytes
   real reply: 200, 25 result(s), 1553 ms, 3114 bytes

41 of 42 passed. Real lookups: 26
exit 1
ended 2026-12-30 21:37:57
```

</details>

*[30 December 2026, 21:38:01 IST: Claude Code shortened its working memory here. The conversation itself continues.]*

<details>
<summary>Automatic summary that Claude Code wrote for itself when it shortened its memory · 21:36:58</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, ExitPlanMode, Grep, PowerShell, Read, Skill, TaskStop, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
## 1. Primary Request and Intent

The user (Pratham, learning JavaScript/backend) is building **CIN Checker**, FileSure's take-home assignment (deadline **Thu 31 Dec 2026, 11:59 PM IST**; it is now **30 Dec 2026, about 21:40 IST**). I act as senior engineer/collaborator: explain simply, no needless complexity, never invent rules/data, small reviewable changes, stop for approval at each phase.

**Assignment essentials:** web page where someone pastes CINs/LLPINs one per line → valid or not (and exactly what is wrong), Company or LLP, listed/unlisted, state, year, company type. Free host, no sign-in, clear on first use, phone and laptop, good on empty/wrong/very long input. Submit live link, public GitHub repo, every AI conversation unedited as `.md` in `ai-chats/`, video ~5 min/10 max, camera on, unscripted.

**CURRENT TASK: latest user message (75), verbatim:**

"The initial Vercel Preview smoke test passed.

Commit: `f24b291`
Branch: `hosting-test`
Preview deployment: `https://cin-checker-git-hosting-test-first-byte3.vercel.app`

The following have already been verified:
- `/api/lookup` returned HTTP 200.
- Function ran in Mumbai (`bom1`) on Node.js 24.
- Reliance Industries lookup succeeded.
- Terra Nova Supply Services LLP lookup succeeded.
- Invalid CIN was rejected.
- Future-year warning displayed correctly.
- No API key was visible in the inspected invocation's Network details.

## Objective
Prepare and execute a controlled Preview test plan for the remaining failure scenarios.

### 1. First inspect the implementation and approved requirements
Read: `docs/requirements.md`, `docs/architecture.md`, `api/lookup.js`, `src/register.js`, `public/js/lookup.js`, Relevant tests.
Identify the exact expected behaviour for each scenario before testing. Do not invent expected outcomes.

### 2. Test these scenarios on Preview
Use the existing Preview deployment. Test only with appropriate test identifiers and bounded requests.

**A. Identifier not found** - Submit a correctly formatted identifier that is not present in the register. - Confirm the result says not found without claiming that the company or LLP does not exist. - Confirm decoded identifier details remain available.

**B. Repeated identifiers** - Submit the same valid identifier more than once. - Check the displayed results and whether the frontend avoids unnecessary duplicate lookups. - Check the backend behaviour against the approved requirements.

**C. Request limits** - Test the maximum allowed number of identifiers. - Test more than the allowed number. - Test an oversized request. - Confirm the server rejects invalid requests safely and returns the expected response.

**D. Upstream failure** - Inspect whether a safe, controlled way exists to test timeout or unavailable upstream responses. - Do not deliberately overload data.gov.in or generate repeated real upstream requests. - Prefer existing automated tests or controlled mocks for failure simulation. - If Preview cannot safely simulate the failure, report it as not tested rather than pretending it passed.

**E. Rate limiting and duplicate requests** - Inspect the implementation and current Vercel configuration. - Determine which limits are enforced by the application and which require Vercel configuration. - Do not generate high-volume traffic. - Do not change Vercel settings.

### 3. Logs and secrets
After the Preview tests: - Inspect `/api/lookup` Runtime Logs. - Check statuses, duration and unexpected duplicate invocations. - Check that no API key or authorization secret appears in inspected logs. - Do not expose, copy or print any secret value.

### 4. Temporary endpoint review
Inspect `api/hosting-check.js` and its `vercel.json` configuration. Do not remove it yet. Report: - Why it exists. - Whether it is still needed. - Whether it should be removed before Production. - Any tests or documentation that depend on it.

### 5. Final report
Provide a table with each scenario, test method, expected result, observed result and PASS / FAIL / NOT TESTED status. Also report: - Any bugs or release blockers. - Which tests were real Preview tests and which were local mocked tests. - Any recommended fixes. - Complete Git status. - Current branch and commit.

## Strict boundaries
- Do not edit code or documentation.
- Do not stage, commit, push, merge or deploy.
- Do not change Vercel settings or environment variables.
- Do not contact data.gov.in except for the minimal real lookups necessary for safe Preview testing.
- Do not expose the API key.
- Do not touch `main` or Production.
- Do not remove the temporary endpoint.

Stop after the report and wait for my approval."

**Standing rules still in force (verbatim from user messages):**
- "Pause for my approval whenever authentication or permissions are required." "Keep human confirmation enabled for all Vercel mutations." "Do not modify package dependencies…; ask me first." (from the Vercel setup message, "Important restrictions for the FileSure project"). Also from the hosting-test message: "Do not: … Change production settings. … Disable deployment protection."
- "Work ONLY on `hosting-test`." "Do not switch to `main`." "Do not merge into `main`." "Do not deploy to Production." "Do not modify production environment variables." "Do not overwrite or discard existing uncommitted work." "Do not commit unrelated files." "Keep the temporary hosting test endpoint until the full feature has been tested and reviewed. Do not remove it without reporting first." "Do not claim something is implemented unless it actually exists and has been tested." "**Most important: production on `main` must remain completely unchanged.**" "Do not ask me to reveal or paste the API key." "Do not modify the chat export or export script." "Do not weaken, delete or rewrite existing tests merely to make them pass."
- API key: "the data.gov.in API key is strictly confidential: Never put it in source code, documentation, Git commits, screenshots or public logs. Keep it only in `.env` locally and backend environment variables when deployed. If the key appears in an AI conversation export, tell me immediately so I can revoke/rotate it. Do not edit the original conversation to conceal it." "Read the API key from `.env` locally. Never print, display, log, or expose the API key… Do not modify `.env` or `.gitignore`… Sanitize API URLs and error messages before displaying results. Do not install dependencies unless absolutely necessary." "Never include .env, chat exports, export scripts or temporary files." "Do not log submitted identifiers or secrets."
- Never to be committed: `ai-chats/claude-code/`, `scripts/export_claude_chats.py`, `.env`, any key, secret, credential or private chat export. "Do not delete or modify these files."

## 2. Key Technical Concepts

- Plain HTML/CSS/vanilla JS modules; Node.js 24 function on Vercel Hobby, Mumbai `bom1`; Node built-in test runner; no dependencies.
- data.gov.in: one request per identifier; the key is part of the URL (never log addresses/error text). It blocked us once after ~90 lookups; 60 lookups in 69 s were not blocked.
- Page-side duplicate protection in `app.js` (`registerResults` Map, `inOpenRequests` Set). Four time limits: 30 s backend < 35 s page wait < 40 s Vercel < 60 s browser request.
- Limits: 2,000 bytes, 50 entries, 25 different valid identifiers per request; 3 at once, 8 s per attempt, one retry after 1 s, 30 s total; stop on 429; no redirects; 600 bytes per record; 5,000 bytes of explanations; reply ≤ 30,000 bytes (calculated max 29,405).
- Outcomes `found`/`not_found`/`unavailable` (visitor-visible reasons `rate_limited`, `record_too_large`, else `error`); `invalid`/`not_supported` with `position` and `errors` for bad entries sent directly to the backend.
- **Opening the login-protected Preview:** Vercel "Trusted Sources" default: a project's short-lived *development* OIDC token (12 hours) may call its own Preview deployments; sent in header `x-vercel-trusted-oidc-idp-token`. `vercel env run --scope first-byte3 --project cin-checker -- <command>` gives the token as `VERCEL_OIDC_TOKEN` to one process, in memory only, without linking, without any settings change, and without the API key (which is set for Preview only; never use `-e preview`). `vercel curl` is NOT acceptable: no automation bypass exists, so it would need to create one (= settings change).
- Vercel logs (CLI 69.11.1): need `--scope first-byte3 --project cin-checker`. `function-invocations` and `requests` only for the last **30 minutes** (older needs paid Observability Plus, 402); `runtime` messages kept **1 hour** on Hobby.

## 3. Files and Code Sections

Project root `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`, branch **`hosting-test`** at **`f24b291`** (= origin/hosting-test = GitHub); `main` = origin/main = GitHub main = `be87d0a` (Production https://cin-checker-inky.vercel.app). Nothing staged. Current `git status --short --branch`:
```
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```
**No project file has been changed in this round.** Fingerprints at its start (21:25 IST): scratchpad `preview/before.sha` (35 project files) and `preview/private-before.sha` (19: `.env`, Git index/refs/logs etc.).

**Files inspected for expected behaviour (all read in this context):** `docs/requirements.md` (sections 1–3.1, 6–18), `docs/architecture.md` (all), `api/lookup.js` (131 lines), `src/register.js` (155), `public/js/lookup.js` (44), `public/js/app.js`, `public/js/results.js`, `tests/*.test.js` names and key parts, `api/hosting-check.js` (82), `vercel.json`:
```json
{ "$schema": "https://openapi.vercel.sh/vercel.json", "regions": ["bom1"],
  "functions": { "api/hosting-check.js": { "maxDuration": 15 }, "api/lookup.js": { "maxDuration": 40 } } }
```

**Expected behaviour, from the approved documents:**
- **A (T25, T26, T27, DATA-4, DATA-8, VAL-2, section 10):** `U99999MH2020PTC999999` not found, decoded Unlisted/Maharashtra/2020/Private limited; `ZZZ-9999` not found, name/state/year "Not available"; `L27106CT1999PLC013756` not found although real, Chhattisgarh decoded + note that the copy appears to have no Chhattisgarh companies. Message: "The format is valid, but this identifier is not in the register copy we use. This does not mean the company or LLP does not exist. It is a dated copy, and some records are missing." Status stays "Valid format".
- **B (IN-8, IN-11, T4, LIST-6, UX-4, SEC-9):** a result for every line, repeats say "Same as line 1", one lookup; page never sends a number again while its request is open or once answered; backend: repeats of a valid number share one result without a position.
- **C (IN-11, IN-14, IN-15, IN-17, IN-18, T6, T42, T93, T94; architecture section 5):** 25 different looked up, rest "Register not checked — lookup limit reached…"; 26 different → 400 "Send between 1 and 25 valid CINs or LLPINs."; 51 entries → 400 "Send at most 50 entries at a time."; 2,001 bytes → 413 "This request is too large. The limit is 2,000 bytes."; exactly 2,000 bytes/50 entries accepted; not JSON → 415 "Send the request as JSON."; other methods → 405; no lookups when refused; `Cache-Control: no-store`, no CORS header.
- **D (API-4 to API-9, ST-5, UX-10, T30–T37, T89–T92, T95):** no safe switch exists on Preview (register address is a constant, no test mode in the code, a wrong key would need an env change + redeploy), so **backend upstream failure on Preview = NOT TESTED**; covered by local mocked tests (register.test.js, lookup-api.test.js, lookup.test.js, app.test.js: T30, T31, T32, T33, T34, T36, API-4/5/6/7, API-9 redirect, T95, UX-10…). Extra: replies replaced in the browser on the real Preview page (mock, never reaches the backend).
- **E:** application enforces per-request limits, 3 at once, stop on 429, page-side de-duplication; Vercel enforces 40 s maxDuration, region, Preview login; **number of requests per visitor is not limited anywhere.**

**Findings already established (read-only):**
- `vercel firewall status`: only Vercel's system rules active; custom rules 0 active/0 inactive/0 draft changes, IP blocks 0, attack mode off, bot protection off. So **no rate-limit rule exists** (Hobby allows 1 per project: fixed window 10 s–10 min, by IP or JA4, 1,000,000 allowed requests included).
- Vercel project: login protection `all_except_custom_domains`; no automation bypass; trusted sources not customised (defaults apply); OIDC enabled; settings last changed 30 Dec 11:44:33; `DATA_GOV_IN_API_KEY` is a Secret for **Preview only**; Production runs be87d0a deployed 30 Dec 11:04:06.
- Before my tests, runtime log messages in the last hour: 0 (the user's smoke test is older than the readable window).
- `api/hosting-check.js`: temporary, GET only, looks up fixed CIN Reliance once (8 s limit, no retry), answers only when `VERCEL_ENV === "preview"`, otherwise 404; proved Mumbai → data.gov.in access. Its job is done, since `api/lookup` itself now ran in Mumbai; every GET makes a real lookup, so I must not open it. Recommend removing it together with its `vercel.json` entry (and doc mentions) before merging to `main`. Mentions: README.md:148 (and 172 "early connection test"), CLAUDE.md:54, docs/architecture.md:67 and 299, vercel.json. Still to confirm by grep: that no test depends on it.
- **Documentation now outdated** (report, don't edit): "has not run on Vercel yet" in README.md:53 and 172, CLAUDE.md:55 (and 67), docs/architecture.md:299 and 308.

**Scratchpad** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad`:
- `preview/common.mjs`: BASE from env (only localhost or the exact Preview host allowed; on Preview exits with code 2 if `VERCEL_OIDC_TOKEN` is missing), `say()` removes key/token from output, `signIn` header, `looksPrivate()`, `save()` refuses to write secrets, `madeUp()` test numbers `U99999MH2020PTC9999NN`.
- `preview/api-tests.mjs`: compares 8 page files with commit f24b291, checks 5 private paths (on Vercel `/api/lookup.js` may answer 405 instead of 404: informational "LOOK"), then 14 requests to `/api/lookup` (C1–C13 without lookups, B2 = `AAA-0565` three times = **1 real lookup**); records status, ms, reply size, `x-vercel-id`; redirects not followed; stops with exit 3 if the login is not accepted.
- `preview/page-tests.mjs`: headless Chrome; adds the token only to requests for the Preview origin and blocks other sites; expected messages read from requirements.md section 10; B (Reliance ×3, 1 lookup), C (30 different + repeats + 1 invalid, 25 lookups, including the T23–T29 examples and `AAA-0072` for T53), A (same session, 0 lookups), D (simulated in the browser: connection lost, rate limited, record too large, 504, 35-second wait, late answer; 0 lookups). Hard limit **26 real lookups**. Screenshots `preview/results/B-repeats.png`, `C-limit.png`, `A-not-found.png` (currently from the rehearsal); results `preview/results/local-api.json`, `local-page.json` (real run writes `preview-*.json`).
- `preview/fake-register.mjs` (pretend data.gov.in for rehearsal), `preview/docs/*.md` (Vercel docs), `vercel-setup/` (empty folder to run `vercel` commands from), `pre/copy-commit` (exact copy of f24b291, 33 of 33 files), `pre/key-in-history.mjs`, `pre/privacy.mjs`, `review/proposed-commit.diff`.
- Total planned real lookups for the Preview run: **27** (at most 54 requests to data.gov.in with retries); 16 requests to `/api/lookup`.

**Earlier in this context (done and reported):** pre-commit review; three approved wording corrections (public/js/lookup.js:11–12, tests/lookup.test.js:82, CLAUDE.md:59); commit `f24b291` (`feat: add register lookup`, 21 files, +2,613 −84, no co-author line because the user gave an exact message); push of only `hosting-test` (451cfd7..f24b291); Preview `dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh` READY at 18:25:35 IST (unique URL cin-checker-23vbqqqn1-first-byte3.vercel.app; functions `api/lookup` 13.94 KB and `api/hosting-check` 8.49 KB, both bom1; build log without errors; harmless warning that package.json's Node 24 is used instead of the project setting 26).

## 4. Errors and fixes

- Git Bash `grep $'\r$'` wrongly reported CRLF in every file; a byte count showed only README.md has CRLF. Use Node or `git ls-files --eol`.
- `vercel logs`/`firewall` failed with `not_linked`; fixed by adding `--scope first-byte3 --project cin-checker` (no linking needed).
- `vercel logs function-invocations --since 1h` → 402 (needs Observability Plus for more than 30 minutes ago): use `--since 30m` right after the tests.
- Earlier lessons: never change approved wording without permission; use `timeout 110 npm test`; set `GIT_OPTIONAL_LOCKS=0` for read-only Git; stage files by name only; don't use `git add -N`.

## 5. Problem Solving / checks and results

- Tests at commit time (project and a clean copy of the commit): 410 tests, 409 passed, 0 failed, 1 skipped (Windows doesn't allow a file link).
- After the push: GitHub main be87d0a, hosting-test f24b291; live site's 7 page files identical to `main`; `/js/lookup.js` and `/api/lookup` 404 on Production; Preview without login → 302 to vercel.com/sso-api; key found in no Git object (115 objects).
- **Rehearsal of the Preview tests on this computer with a pretend register (no contact with data.gov.in):** backend 14 of 14 as expected, page files 8 of 8 the same as the commit, 1 pretend lookup; page 42 of 42 passed, 26 pretend lookups (25 different), 35-second wait measured at 34.9 s, temporary Chrome profile removed. These are LOCAL MOCKED results, not Preview results.
- **No request has been sent to the Preview yet in this round, and no token has been created.**

## 6. All user messages

Condensed from earlier summaries: 1. Project kickoff ("Never invent CIN/LLPIN validation rules or company information." "Clearly distinguish verified facts from assumptions."). 2–6. Setup, git init, research. 7–8. Data-source investigation; API key security rules (above). 9–14. Requirements, limits (25), architecture approved, final decisions. 15–25. Validation phases A–C and commits. 26–27. Chat export questions. 28–36. Phase D. 37–44. Core page, theme, independent review, commit. 45. Analyse `export_claude_chats.py`. 46. Export chats last. 47–53. Hosting plan, Step A, security audit, Step B push of `main` only. 54–55. Vercel CLI/plugin setup (restrictions quoted in section 1) and approval of CLI sign-in ("Let me complete any browser-based authentication myself."). 56–58. README creation and commit. 59–61. Mumbai hosting test; key stored as Secret for Preview only. 62. Implement the full register lookup (strict Git rules). 63. Requirements compliance review. 64. Implement approved corrections. 65. Read-only review of working tree. 66. UX-4 in-flight deduplication, T44 wording, bound requests/responses. 67. Final corrections. 68. Decisions (60 s, 5,000 bytes, 100 characters, stronger UX-4 accepted; IN-18, API-9, SEC-9 approved in principle) plus read-only review. 69. Narrowly scoped correction pass. 70. New `record_too_large` message. 71. Documentation correction; 30,000 and 600 bytes final.
72. Pre-commit review of `hosting-test` ("prepare the exact set of files… but **do not stage or commit anything yet**", seven-part report, explicit exclusions quoted above): done and reported.
73. "Proceed with the following approved actions: 1. Make exactly the three wording corrections… 2. Do not change application behaviour or make unrelated edits. 3. Keep the phrase "approved in principle" for API-9, IN-18 and SEC-9 in `docs/requirements.md`. Do not change it. 4. Run the complete test suite again… 5. Stage exactly the 21 reviewed files by explicit filename. Do not use `git add .` or `git add -A`. 6. Before committing, verify… 7. If all checks pass, commit with this exact message: `feat: add register lookup` 8. After committing, report… **Strict boundary:** Do not push, deploy, merge, change Vercel settings, or contact data.gov.in. Stop after the local commit.": done and reported.
74. "I approve pushing commit f24b291 to hosting-test. Push only this branch. Do not merge, deploy Production, or change Vercel settings. Report the push result and Preview deployment status.": done and reported.
75. **Latest:** the controlled Preview test plan, quoted in full in section 1.
(System reminders, background-task notices, MCP authentication notices and the loaded skill text "Base directory for this skill: …access-protected-vercel-deployment" were not user messages.)

## 7. Pending Tasks

To finish message 75:
1. **Stop the local rehearsal server** still running on port 3999 (started from `pre/copy-commit` with the pretend register), e.g. via PowerShell `Get-NetTCPConnection -LocalPort 3999 -State Listen | … Stop-Process -Force`.
2. **Ask the user's permission** (AskUserQuestion; the question must stand on its own) before using their Vercel CLI sign-in, because of the standing rule "Pause for my approval whenever authentication or permissions are required." Explain: the Preview needs a login; I would use their existing CLI sign-in to get a short-lived token (12 hours, kept in memory for the test commands only, never shown, sent only to the Preview, doesn't include the API key); no Vercel setting changes; 16 requests to `/api/lookup`, at most 27 real lookups at data.gov.in. Options: approve (recommended); they run the tests themselves in their browser with my instructions; or local tests only, with the Preview scenarios reported as NOT TESTED.
3. If approved, run from the `vercel-setup` folder with `BASE=https://cin-checker-git-hosting-test-first-byte3.vercel.app`: `vercel env run --scope first-byte3 --project cin-checker -- node <scratchpad>/preview/api-tests.mjs`, then `page-tests.mjs`. Stop if the token isn't accepted (don't retry around the protection), if data.gov.in answers with rate limiting, or if anything unexpected happens. Look at the screenshots.
4. Within 30 minutes: read `vercel logs function-invocations --since 30m`, `vercel logs requests --since 30m` and `vercel logs runtime --since 1h` for the Preview; compare the number of invocations with the requests sent (by `x-vercel-id`/time), statuses, durations, region, errors, duplicates; search the log output for the API key, token and address without printing them. The CLI cannot show the dashboard's "Outgoing Requests" panel; the user checked that themselves.
5. Run the relevant automated tests again for scenario D (local, mocked), confirm by grep which tests/docs mention `hosting-check`.
6. Final checks: `preview/before.sha` and `private-before.sha` unchanged, git status, branch/commit, `main`, GitHub and Production unchanged, no servers or Chrome left running, no `.vercel` folder in the project.
7. Deliver the report in the user's format (table: scenario, test method, expected, observed, PASS/FAIL/NOT TESTED; bugs or release blockers; real Preview versus local mocked tests; recommended fixes; complete Git status; branch and commit; temporary endpoint review), then stop and wait.

Known points for the report: no rate-limit rule yet (needed before Production, a Vercel setting that needs approval); API key not in Production settings; outdated "has not run on Vercel" sentences; remove hosting-check and its `vercel.json` entry together before merging; Safari, Firefox, real phones and screen readers untested.

Later, only after approval: documentation update, removal of `api/hosting-check.js`, WAF rule, Production key, merge to `main`, complete chat export (fix the export script first; the trial export lacks the first 12 messages; add `ai-chats/` to the README structure), video.

## 8. Current Work

I was preparing the controlled Preview tests for message 75. I had read the approved requirements, code and tests, established the exact expected results, inspected the Vercel firewall and protection settings (reading only), written the two bounded test scripts plus helpers in the scratchpad, and rehearsed both locally against a pretend register (14 of 14 and 42 of 42 passed). The last action was the page rehearsal in Chrome. I had told the user: "Your standing rule is to pause whenever authentication is needed, so I won't use your sign-in for the Preview until I've asked. First I'll do everything that doesn't need it."

## 9. Optional Next Step

Stop the rehearsal server on port 3999, then ask the user for permission to use their CLI sign-in for the Preview (item 2 of section 7), and after approval run the prepared tests. This follows the user's words: "Prepare and execute a controlled Preview test plan for the remaining failure scenarios." "Use the existing Preview deployment. Test only with appropriate test identifiers and bounded requests." "Do not change Vercel settings or environment variables." and "Pause for my approval whenever authentication or permissions are required."

**Style constraints in force:** plain language; short, clear sentences; lead with the outcome; markdown links for project file references (relative to project root), full absolute paths for scratchpad files; they/them for unstated pronouns; no spawning agents unless asked (the `web-fetch` agent for reading a page is allowed); never edit files in `ai-chats/`; never write out the chat or a video script; don't modify `.env`, `.gitignore` or `docs/research.md`; keep experiments in the scratchpad.

If specific details from before compaction are needed, the full transcript is at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\PRATHAM\.claude\projects\c--Users-PRATHAM-OneDrive-Desktop-cin-checker\3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl
Continue the conversation from where it left off without asking the user any further questions. Resume directly — do not acknowledge the summary, do not recap what was happening, do not preface with "I'll continue" or similar. Pick up the last task as if the break never happened.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

**Progress note · 21:38:08**

One check failed on the Preview: 15 of 25 lookups came back "unavailable" after 1.5 seconds. I'm not resending that request; I'll check the recorded data and the Vercel logs, which expire soon.



<details>
<summary>Tool call 892 · Bash: Show what the Preview page run recorded · 21:38:10</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; ls -la "$S/preview/results/"; echo; node -e '
const fs=require("fs");const p=process.argv[1];
const j=JSON.parse(fs.readFileSync(p,"utf8"));
const show=(v,d=0,k="")=>{ if(v===null||typeof v!=="object"){return JSON.stringify(v)?.slice(0,300)} };
console.log("top-level keys:",Object.keys(j));
for(const [k,v] of Object.entries(j)){ if(Array.isArray(v)) console.log(k,"= list of",v.length, v[0]&&typeof v[0]==="object"?"with "+Object.keys(v[0]).join(", "):""); else console.log(k,"=",JSON.stringify(v)?.slice(0,300)); }
' "$S/preview/results/preview-page.json"
```

**description:** `Show what the Preview page run recorded`

</details>

<details>
<summary>Tool call 893 · PowerShell: Check the options for reading runtime log messages · 21:38:12</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
cmd /c "vercel logs runtime --help 2>&1" | ForEach-Object { "$_" } | Select-Object -First 60
```

**description:** `Check the options for reading runtime log messages`

**timeout:** `60000`

</details>

<details>
<summary>Output of tool call 892 · 21:39:09</summary>

```text
total 2208
drwxr-xr-x 1 PRATHAM 197121       0 Dec 30 21:37 .
drwxr-xr-x 1 PRATHAM 197121       0 Dec 30 21:37 ..
-rw-r--r-- 1 PRATHAM 197121  380113 Dec 30 21:37 A-not-found.png
-rw-r--r-- 1 PRATHAM 197121  338562 Dec 30 21:37 B-repeats.png
-rw-r--r-- 1 PRATHAM 197121 1487518 Dec 30 21:37 C-limit.png
-rw-r--r-- 1 PRATHAM 197121    5151 Dec 30 21:32 local-api.json
-rw-r--r-- 1 PRATHAM 197121   10027 Dec 30 21:33 local-page.json
-rw-r--r-- 1 PRATHAM 197121    5730 Dec 30 21:36 preview-api.json
-rw-r--r-- 1 PRATHAM 197121   10435 Dec 30 21:37 preview-page.json

top-level keys: [ 'notes', 'sent', 'replies', 'realLookups', 'blocked' ]
notes = list of 42 with name, ok
sent = list of 7 with mode, identifiers, at
replies = list of 2 with status, id, ms, bytes, private, results
realLookups = 26
blocked = list of 0
```

</details>

<details>
<summary>Output of tool call 893 (error) · 21:39:15</summary>

```text
Exit code 255
now 2026-12-30 21:39:13

▲ vercel logs runtime [options]
Display runtime log entries

vercel logs is equivalent to vercel logs runtime.
Defaults: linked project, all environments, latest 100 entries, last 30m.
Display full messages and stack traces from newest to oldest.
Use --since 1h for the last hour; --until 1h ends one hour ago.
Without --since, the window is the 30m before --until (or now). Start must be
before end.
Time bounds use [since, until): start is inclusive and end is exclusive.
--query 'requestId:"<request-id>"' uses the same window; set --since and --until
as needed.
Query context and Next page commands are printed on stderr.
--json prints typed lines ending with a summary; --non-interactive implies
--json.
With --records-only, stdout contains only records. Read the summary and warnings
from stderr.
--next keeps the original target, filter, and window, and uses the team in the
cursor.
Paging is best-effort: records sharing a timestamp at a page boundary can repeat
or be skipped.
The producer column shows service when present, otherwise source.
Each request caps at 256 log lines / 1 MiB at runtime (independent of hasMore).
--all queries every project in the team (--scope, the linked project's team, or
your default team).
Each row then shows its project. JSON records include projectId by default; add
it to --fields to distinguish projects.
Team-owned projects only.

Options:
  -a, --all                        Query across all projects in the team
  --deployment <DEPLOYMENT>        Filter to a deployment ID or URL
  -e, --environment <ENVIRONMENT>  Filter by environment, including custom
                                   environments
  --fields <FIELDS>                Select JSON output fields (comma-separated,
                                   repeatable; requires --json)
  --json                           Output JSON Lines (typed records and summary;
                                   combine with --fields or --records-only)
  -n, --limit <NUMBER>             Limit returned entries (default: 100, max:
                                   10000)
  --next <CURSOR>                  Continue a previous query from its summary's
                                   next value
  -p, --project <NAME_OR_ID>       Select a project (default: linked project)
  -q, --query <EXPRESSION>         Filter runtime entries with KQL-inspired
                                   syntax (escape colons in free text:
                                   module\:\:fn or module fn)
  --records-only                   Print unwrapped JSON records on stdout and
                                   summary on stderr (requires --json)
  -s, --since <TIME>               Start time (inclusive): ISO 8601, relative,
                                   or now (default: 30m before the end)
  -u, --until <TIME>               End time (exclusive): ISO 8601, relative, or
                                   now (default: now)

Common --query fields:
  projectId      string; example: projectId:prj_xxxxx
  level          string; example: level:error
  source         string; example: source:function
  environment    string; example: environment:production
  deploymentId   string; example: deploymentId:dpl_xxxxx
```

</details>

<details>
<summary>Tool call 894 · Bash: List each answer and reason in the two real replies · 21:39:19</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; node -e '
const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));
console.log("real requests and replies, from the Preview page:");
for(const s of j.sent) console.log("  ",s.mode,"|",s.identifiers.length,"number(s) |",s.at);
j.replies.forEach((r,i)=>{console.log("\nreply",i+1,":",r.status,r.id,r.ms,"ms",r.bytes,"bytes, private:",JSON.stringify(r.private)); r.results.forEach((x,n)=>console.log("  ",String(n+1).padStart(2),x.identifier,x.outcome,x.reason??"",x.record?`${x.record.status}, ${x.record.year}`:""));});
' "$S/preview/results/preview-page.json"
```

**description:** `List each answer and reason in the two real replies`

</details>

<details>
<summary>Tool call 895 · PowerShell: Save the Preview's runtime messages, invocations and requests to temporary files · 21:39:23</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
New-Item -ItemType Directory -Force ..\preview\logs | Out-Null
cmd /c "vercel logs runtime --scope first-byte3 --project cin-checker --since 1h --limit 1000 --json --records-only > ..\preview\logs\runtime.jsonl 2> ..\preview\logs\runtime.err"
"runtime: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\runtime.jsonl).Length + " bytes"
cmd /c "vercel logs function-invocations --scope first-byte3 --project cin-checker --since 30m --limit 1000 --json --records-only > ..\preview\logs\invocations.jsonl 2> ..\preview\logs\invocations.err"
"function-invocations: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\invocations.jsonl).Length + " bytes"
cmd /c "vercel logs requests --scope first-byte3 --project cin-checker --since 30m --limit 1000 --json --records-only > ..\preview\logs\requests.jsonl 2> ..\preview\logs\requests.err"
"requests: exit $LASTEXITCODE, " + (Get-Item ..\preview\logs\requests.jsonl).Length + " bytes"
```

**description:** `Save the Preview's runtime messages, invocations and requests to temporary files`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 894 · 21:39:25</summary>

```text
real requests and replies, from the Preview page:
   real | 1 number(s) | 1798646828027
   real | 25 number(s) | 1798646832332
   fail | 2 number(s) | undefined
   rate_limited | 2 number(s) | undefined
   record_too_large | 2 number(s) | undefined
   504 | 2 number(s) | undefined
   hold | 2 number(s) | undefined

reply 1 : 200 bom1::bom1::z5d92-1798646826211-f436a2d9fd26 1529 ms 247 bytes, private: false
    1 L17110MH1973PLC019786 found  Active, 1973

reply 2 : 200 bom1::bom1::8pt8s-1798646830515-f9a85c23e571 1553 ms 3114 bytes, private: false
    1 L17110MH1973PLC019786 found  Active, 1973
    2 AAA-0565 found  Active, 2010
    3 U99999MH2020PTC999999 not_found  
    4 ZZZ-9999 not_found  
    5 L27106CT1999PLC013756 not_found  
    6 U14107ML2006PTC008239 found  Strike Off, 2008
    7 U99999DL9999PLC905030 found  Inactive for e-filing, null
    8 U74999DL2099PTC123456 not_found  
    9 AAA-0072 found  Strike Off, 2009
   10 U99999MH2020PTC999950 not_found  
   11 U99999MH2020PTC999951 unavailable rate_limited 
   12 U99999MH2020PTC999952 unavailable rate_limited 
   13 U99999MH2020PTC999953 unavailable rate_limited 
   14 U99999MH2020PTC999954 unavailable rate_limited 
   15 U99999MH2020PTC999955 unavailable rate_limited 
   16 U99999MH2020PTC999956 unavailable rate_limited 
   17 U99999MH2020PTC999957 unavailable rate_limited 
   18 U99999MH2020PTC999958 unavailable rate_limited 
   19 U99999MH2020PTC999959 unavailable rate_limited 
   20 U99999MH2020PTC999960 unavailable rate_limited 
   21 U99999MH2020PTC999961 unavailable rate_limited 
   22 U99999MH2020PTC999962 unavailable rate_limited 
   23 U99999MH2020PTC999963 unavailable rate_limited 
   24 U99999MH2020PTC999964 unavailable rate_limited 
   25 U99999MH2020PTC999965 unavailable rate_limited
```

</details>

<details>
<summary>Output of tool call 895 · 21:39:39</summary>

```text
now 2026-12-30 21:39:28
runtime: exit 0, 601 bytes
function-invocations: exit 0, 13847 bytes
requests: exit 0, 30625 bytes
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

**Progress note · 21:39:58**

data.gov.in stopped accepting requests after 10 of the 25, and the app then followed the requirements. I'm comparing that against the Vercel logs next, checking them for secrets without printing any.



<details>
<summary>Tool call 896 · Bash: Read the saved logs, search them for secrets and show their structure · 21:40:05</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/preview/read-logs.mjs" <<'EOF'
// Reads the saved Vercel logs. Never prints a secret: it only says whether one is there.
import fs from "node:fs"; import path from "node:path";
const here = import.meta.dirname, env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8");
const key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)?.[1]?.trim();
if (!key || key.length < 20) throw new Error("could not read the key to search for");
const forms = [key, encodeURIComponent(key), Buffer.from(key).toString("base64").replace(/=+$/, ""), key.slice(0, 16), key.slice(-16)];
const suspects = { "the API key, whole or in part": (t) => forms.some((f) => t.includes(f)), "a login token (JWT)": (t) => /eyJ[\w-]{10,}\.[\w-]{10,}/.test(t),
  "an api-key parameter": (t) => /api[-_]?key\s*["']?\s*[=:]/i.test(t), "the register's address": (t) => /api\.data\.gov\.in/i.test(t),
  "a bearer or cookie value": (t) => /bearer\s+\S{8,}|_vercel_jwt|set-cookie/i.test(t), "a submitted CIN or LLPIN": (t) => /\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b|\b[A-Z]{3}-\d{4}\b/.test(t) };
const hide = (t) => { for (const f of forms) t = t.split(f).join("[KEY]"); return t.replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]"); };
for (const name of ["runtime", "invocations", "requests"]) {
  const text = fs.readFileSync(path.join(here, "logs", `${name}.jsonl`), "utf8"), err = fs.readFileSync(path.join(here, "logs", `${name}.err`), "utf8");
  const rows = text.split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
  console.log(`\n=== ${name}: ${rows.length} record(s); fields: ${[...new Set(rows.flatMap(Object.keys))].join(", ")}`);
  for (const [what, test] of Object.entries(suspects)) console.log(`   ${test(text + err) ? "FOUND  " : "absent "} ${what}`);
  if (name === "runtime") rows.forEach((r) => console.log("  ", hide(JSON.stringify(r))));
  else console.log("   first record:", hide(JSON.stringify(rows[0])));
}
EOF
node "$S/preview/read-logs.mjs"
```

**description:** `Read the saved logs, search them for secrets and show their structure`

</details>

<details>
<summary>Tool call 897 · Bash: Find what the documents and code say about data.gov.in's own limit · 21:40:07</summary>

**command:**

```bash
cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; echo "=== what the documents say about the register's limit"; grep -rnEi "429|rate.?limit|too many|blocked|per second|per minute|60 lookups|90 " docs/*.md README.md | cut -c1-420; echo; echo "=== where the code turns 429 into rate_limited"; grep -nE "429|rate_limited|stopped|AT_ONCE|at once|RETRY|WAIT|LIMIT" src/register.js
```

**description:** `Find what the documents and code say about data.gov.in's own limit`

</details>

<details>
<summary>Output of tool call 896 · 21:40:07</summary>

```text
=== runtime: 1 record(s); fields: timestamp, projectId, requestId, branch, deploymentId, domain, environment, requestPath, requestMethod, source, service, isSystemLog, region, runtime, level, message, stream, traceId, spanId, attributes, truncated
   absent  the API key, whole or in part
   absent  a login token (JWT)
   absent  an api-key parameter
   absent  the register's address
   absent  a bearer or cookie value
   absent  a submitted CIN or LLPIN
   {"timestamp":"2026-12-30T16:07:11.910Z","projectId":"prj_PmlqN8oRrRuREPYQL6XY0R2Q4U0X","requestId":"8pt8s-1798646830515-f9a85c23e571","branch":"hosting-test","deploymentId":"dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh","domain":"cin-checker-git-hosting-test-first-byte3.vercel.app","environment":"preview","requestPath":"/api/lookup","requestMethod":"POST","source":"function","service":"","isSystemLog":false,"region":"bom1","runtime":"nodejs24.x","level":"error","message":"Register lookup: 15 of 25 unavailable (rate_limited: 15)","stream":"stderr","traceId":"","spanId":"","attributes":{},"truncated":false}

=== invocations: 17 record(s); fields: timestamp, projectId, requestId, invocationId, deploymentId, environment, requestHostname, requestPath, requestMethod, httpStatus, route, pathType, runtime, functionRegion, functionStartType, edgeNetworkRegion, errorCode, clientUserAgent, workflowRunId, workflowStepId, functionDurationMs, ttfbMs, billedDurationMs, functionCpuTimeMs, peakMemoryMb, provisionedMemoryMb, coldStartDurationMs
   absent  the API key, whole or in part
   absent  a login token (JWT)
   absent  an api-key parameter
   absent  the register's address
   absent  a bearer or cookie value
   absent  a submitted CIN or LLPIN
   first record: {"timestamp":"2026-12-30T16:07:10.515Z","projectId":"prj_PmlqN8oRrRuREPYQL6XY0R2Q4U0X","requestId":"8pt8s-1798646830515-f9a85c23e571","invocationId":"hvc_bom1_0a684391_cd408031d9e048a8a5fbeb80f1f93052","deploymentId":"dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh","environment":"preview","requestHostname":"cin-checker-git-hosting-test-first-byte3.vercel.app","requestPath":"/api/lookup","requestMethod":"POST","httpStatus":200,"route":"/api/lookup","pathType":"streaming_func","runtime":"nodejs24.x","functionRegion":"bom1","functionStartType":"hot","edgeNetworkRegion":"bom1","errorCode":"","clientUserAgent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/159.0.0.0 Safari/537.36","workflowRunId":"","workflowStepId":"","functionDurationMs":1388,"ttfbMs":"1385","billedDurationMs":"1387","functionCpuTimeMs":81,"peakMemoryMb":219,"provisionedMemoryMb":2048,"coldStartDurationMs":-1}

=== requests: 53 record(s); fields: timestamp, projectId, requestId, deploymentId, environment, requestHostname, requestPath, requestMethod, httpStatus, route, pathType, cacheResult, edgeNetworkRegion, service, clientIpCountry, clientUserAgent, wafAction
   absent  the API key, whole or in part
   absent  a login token (JWT)
   absent  an api-key parameter
   absent  the register's address
   absent  a bearer or cookie value
   absent  a submitted CIN or LLPIN
   first record: {"timestamp":"2026-12-30T16:07:16.573Z","projectId":"prj_PmlqN8oRrRuREPYQL6XY0R2Q4U0X","requestId":"qc6wt-1798646836573-df2be9e6cc5e","deploymentId":"dpl_vUXcthjAVzQeR1bq8ZFsBrXzRBRh","environment":"preview","requestHostname":"cin-checker-git-hosting-test-first-byte3.vercel.app","requestPath":"/js/codes.js","requestMethod":"GET","httpStatus":304,"route":"/js/codes.js","pathType":"static","cacheResult":"HIT","edgeNetworkRegion":"bom1","service":"","clientIpCountry":"IN","clientUserAgent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/159.0.0.0 Safari/537.36","wafAction":"allow"}
```

</details>

<details>
<summary>Output of tool call 897 · 21:40:08</summary>

```text
=== what the documents say about the register's limit
docs/architecture.md:196:| `unavailable` | The lookup failed, so we don't know. Or the record is too large, so we refuse it | `rate_limited`, `record_too_large` or `error` | `null` |
docs/architecture.md:215:The page explains two reasons to the visitor: `rate_limited`, because waiting helps, and `record_too_large`, because it does not. Any other reason, such as `timeout` or `http_403`, becomes `error`. The log has the exact reason as a count, without the identifier or the key.
docs/architecture.md:269:| The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
docs/architecture.md:278:**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are no
docs/architecture.md:294:- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
docs/architecture.md:339:| H11 | [Vercel: WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) | Read 30 Dec 2026 |
docs/requirements.md:212:- It blocked us once after about 90 lookups. With one retry each, 25 identifiers need at most 50 requests, which stays below that single observation [R 11.9].
docs/requirements.md:345:| API-5 | MUST | Retry at most **once**, after waiting about 1 second, and only for the temporary failures listed below. Never retry a rate-limit response | [D] |
docs/requirements.md:346:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
docs/requirements.md:358:| HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
docs/requirements.md:383:- **ST-5 (MUST) [D]** The backend reports "rate limited" and "record too large" (SEC-9) separately from other failures, and the page explains each of them. For a record that is too large, never suggest trying again in a few minutes, because waiting does not make it smaller. Never turn any failure into "not found".
docs/requirements.md:490:| Register unavailable: rate limited | The format is valid, but registration information could not be retrieved right now, because the register is receiving too many requests. Try again in a few minutes. |
docs/requirements.md:567:| REL-1 | MUST | Validation and all decoded details work fully when the API is down, slow, blocked or not set up | [A] for the core, [D] |
docs/requirements.md:576:**No promise of capacity.** The API blocked us once after about 90 lookups. That is one observation, not a documented limit. A different run of 60 lookups in 69 seconds was not blocked. All visitors share one key, so several people using the application together could cause a block.
docs/requirements.md:693:| T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
docs/requirements.md:707:| T90 | The same text is checked again after some lookups failed | Only the failed ones are looked up again |
docs/requirements.md:822:| 15 | API-5 | Wait about 1 second before the one retry | Temporary failures only, never rate limits |
docs/requirements.md:877:| ST-5 | Only "rate limited" was reported separately from other failures | "Record too large" is too, and its message does not suggest waiting |
docs/requirements.md:887:| Register unavailable: rate limited | "…but the register is receiving too many requests right now." | "…but registration information could not be retrieved right now, because the register is receiving too many requests." |
docs/research.md:167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
docs/research.md:242:| Rate limits | Unknown, so look up valid identifiers only, remove duplicates, run a few at a time and cap the batch size |
docs/research.md:276:2. What are the rate limits?
docs/research.md:406:### 10.7 Are there documented rate limits?
docs/research.md:408:**No official documentation was found.** The API's error responses carry no rate-limit headers (**VERIFIED**). Everything else is UNVERIFIED:
docs/research.md:410:- Two projects handle HTTP 429, "too many requests", so some limit probably exists [S14][S22].
docs/research.md:414:The application should therefore look up only a few identifiers at once, and treat HTTP 429 as "register temporarily unavailable".
docs/research.md:448:| 5 | Read `updated_date` and the response headers | Data date and rate limits |
docs/research.md:482:| 8 | Rate limits | None documented, but **a limit exists** | Limit VERIFIED; threshold unknown |
docs/research.md:557:### 11.9 Test 8: rate limits
docs/research.md:562:| **Response headers** | `x-ratelimit-limit: -1` and `x-ratelimit-remaining: 0` on successful responses. These don't describe the limit we hit | VERIFIED |
docs/research.md:563:| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
docs/research.md:565:| **Second measurement** | 60 lookups in 69 seconds did **not** trigger it | VERIFIED |
docs/research.md:567:- **Limitation:** the threshold is unknown and is not a simple fixed number per minute. We stopped rather than keep testing a public service.
docs/research.md:607:| Limit each submission to about 25 identifiers | Keeps well below the level where we were blocked. The number is our judgement |
docs/research.md:609:| Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
docs/research.md:617:| All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
README.md:77:**When the register is unavailable,** the format results stay on the page and are not affected. The backend waits up to 8 seconds for each answer, tries once more after a temporary failure, and stops after 30 seconds. If data.gov.in says it is receiving too many requests, the backend stops asking. Press **Check** again later to retry only the numbers that failed.
README.md:86:- All visitors share one API key, so heavy use can make lookups unavailable for a while. **Repeated requests are not limited yet:** no rate limit has been set up on the hosting service.

=== where the code turns 429 into rate_limited
10:export const LIMITS = {
22:const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
32:export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
39:  // Three workers therefore mean never more than three requests at once.
59:  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
67:  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
84:    if (response.status === 429) {
86:      return unavailable("rate_limited");
```

</details>

### Claude · 30 December 2026, 21:40:10 IST

The logs back this up and contain no secrets. Now I'll match every invocation to a request I sent, and read what our research recorded about the register's limit.

<details>
<summary>Tool call 898 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\research.md · 21:40:11</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\research.md`

**offset:** `400`

**limit:** `225`

</details>

<details>
<summary>Output of tool call 898 · 21:40:11</summary>

```text
400	| Valid key, record absent | Probably HTTP 200 with an empty `records` list | **ASSUMPTION** |
401	
402	The mirror returns HTTP 404 for an absent record. That is the mirror's own design and says nothing about the official API.
403	
404	If the assumption holds, the application must check for an **empty list**, not an error code. It must also keep "not found" separate from "lookup failed".
405	
406	### 10.7 Are there documented rate limits?
407	
408	**No official documentation was found.** The API's error responses carry no rate-limit headers (**VERIFIED**). Everything else is UNVERIFIED:
409	
410	- Two projects handle HTTP 429, "too many requests", so some limit probably exists [S14][S22].
411	- The public sample key is reportedly limited to 10 records per request [S14].
412	- Maximum records per request are reported as 1,000 [S22][S24] or 10,000 [S23]. This doesn't affect single lookups.
413	
414	The application should therefore look up only a few identifiers at once, and treat HTTP 429 as "register temporarily unavailable".
415	
416	### 10.8 New risk: the API may block foreign servers
417	
418	The mirror's code says that servers in the US "hit TCP blocks/timeouts" when calling `api.data.gov.in`, so it sends its requests through a server in Mumbai [S22]. **UNVERIFIED** by us, but specific and recent.
419	
420	Many hosting services use US servers by default. The app could work on a laptop in India and then fail once deployed. Our backend should run in an **Indian region**, and this should be tested before building on it. This is a requirement for choosing a host, not a technology choice.
421	
422	### 10.9 data.gov.in compared with the MCA CDM portal
423	
424	| | data.gov.in | MCA CDM portal (`mcacdm.nic.in`) |
425	|---|---|---|
426	| Owner | Government open data platform, using MCA data | MCA itself |
427	| Single-record lookup | Yes, reported | No, export only |
428	| API | **Yes** | None found |
429	| Access | API key | Captcha for each export; no login seen on the page |
430	| Filters | By field, exact match | State and industry only |
431	| LLPs | In the same dataset | Separate export |
432	| Foreign companies | In the same dataset | Separate export |
433	| Data date | Reported as 13 October 2026 | None shown on the page |
434	| Useful for our app | **Yes** | As a manual cross-check and for field definitions |
435	
436	The CDM portal may hold newer data, but we could not confirm that. The captcha is there to stop automated use, so the application must not try to bypass it.
437	
438	### 10.10 Conclusion
439	
440	**The recommended approach in section 7 still stands, on one condition:** the authenticated tests below must pass first.
441	
442	| # | Test with a valid key | What it settles |
443	|---|---|---|
444	| 1 | Look up `L17110MH1973PLC019786` | Single lookup and real field names |
445	| 2 | Look up `U68100DL2026PTC469223` (3 August 2026) | **The November 2023 question** |
446	| 3 | Look up `AAA-0001` and `ADA-3588` (21 July 2026) | LLP coverage, old and new |
447	| 4 | Look up `U99999MH2020PTC999999` | Response for an absent record |
448	| 5 | Read `updated_date` and the response headers | Data date and rate limits |
449	| 6 | Repeat test 1 from the hosting provider | Foreign server blocking |
450	
451	**If test 2 finds nothing**, the official API may be an older copy than the mirror suggests. We would then need to show the data date clearly and reconsider the data source before building.
452	
453	### 10.11 Additional sources
454	
455	| Ref | Source | Type | Date |
456	|---|---|---|---|
457	| S21 | [MCA CDM: Metadata for Master Data and Financials](https://mcacdm.nic.in/docs/metadata.pdf) | **Official** | 24 Jul 2025 |
458	| S22 | Mirror source code: [relay](https://github.com/shrinivas-sn/india-company-master-api/blob/HEAD/api/data-gov.js), [import script](https://github.com/shrinivas-sn/india-company-master-api/blob/HEAD/backend/scripts/ingest.js) | Developer project | n/a |
459	| S23 | [CapitalScope: data sources](https://capitalscope.farbeenterprise.com/sources) | Secondary | n/a |
460	| S24 | [Apify: publicrows](https://apify.com/publicrows/mca-company-master) | Provider | n/a |
461	| S25 | [MCA: Data Sharing and Dissemination Framework](https://mcacdm.nic.in/docs/Data_Sharing_and_Dissemination_Framework.pdf) | **Official, draft for review** | Nov 2026 |
462	| S26 | [MCA: Data Framework, dataset details and access classification](https://mcacdm.nic.in/docs/Data_Framework_Datasets_ocr-20261120.pdf) | **Official** | 17 Nov 2026 |
463	| S27 | [MCA CDM: Company Master Details](https://mcacdm.nic.in/company-master-details) | **Official** | n/a |
464	
465	---
466	
467	## 11. API Feasibility Test Results — 29 December 2026
468	
469	These are results from the **official** data.gov.in API, using our own key. **Where this section and an earlier one disagree, this section is correct.** No keys appear here. All tests ran from one computer in India, not from a hosting provider.
470	
471	### 11.1 Results at a glance
472	
473	| # | Test | Result | Status |
474	|---|---|---|---|
475	| 1 | Connectivity | Works | VERIFIED |
476	| 2 | Records after 3 November 2023 | **Yes. Newest is 5 August 2026** | VERIFIED |
477	| 3 | Field names | 16 fields, exactly as documented | VERIFIED |
478	| 4 | Single CIN lookup | Works, one exact record | VERIFIED |
479	| 5 | Single LLPIN lookup | Works through the `CIN` field | VERIFIED |
480	| 6 | Absent identifier | HTTP 200 with an empty list | VERIFIED |
481	| 7 | Separate LLP resource | None found | VERIFIED for dataset titles |
482	| 8 | Rate limits | None documented, but **a limit exists** | Limit VERIFIED; threshold unknown |
483	
484	Two problems were also found: **requests sometimes hang** (11.10), and **companies from Chhattisgarh are missing** (11.11).
485	
486	### 11.2 Test 1: connectivity
487	
488	- **Test:** one record requested from dataset `4dbe5667-7b6b-41d7-82af-211562424d9a`.
489	- **Result:** HTTP 200 in 1.2 seconds.
490	- **Evidence:** `"status": "ok"`, `"total": 3738721`, title "Registrars of Companies (RoC)-wise Company Master Data", organisation "Ministry of Corporate Affairs".
491	- **Status:** VERIFIED.
492	
493	### 11.3 Test 2: data freshness
494	
495	- **Test:** sorted records by registration date, newest first, and counted records on selected dates.
496	- **Result:** the data continues well past November 2023. **The newest genuine registration date is 5 August 2026.**
497	- **Status:** VERIFIED.
498	
499	| Registration date | Records |
500	|---|---|
501	| 3 November 2023 | 855 |
502	| 6 November 2023 | 1,081 |
503	| 2 June 2025 | 1,310 |
504	| 1 June 2026 | 1,820 |
505	| 3 August 2026 | 1,350 |
506	| **5 August 2026** | **413** |
507	| 6–20 August, and four later dates to 12 October 2026 | 0 |
508	
509	- **Catalog date versus record date:** the API gives `updated_date` as 13 October 2026. That is when the dataset was published. Its records stop about ten weeks earlier.
510	- **The November 2023 note:** it does not describe what the API returns. It does not appear in the API's own description of the dataset. Its origin is unknown.
511	- **Limitation:** two records sort above the genuine dates because their dates are impossible (years 9076 and 5600).
512	
513	### 11.4 Test 3: response fields
514	
515	- **Test:** compared the field list returned by the API with section 10.5.
516	- **Result:** all 16 names match exactly: `CIN`, `CompanyName`, `CompanyROCcode`, `CompanyCategory`, `CompanySubCategory`, `CompanyClass`, `AuthorizedCapital`, `PaidupCapital`, `CompanyRegistrationdate_date`, `Registered_Office_Address`, `Listingstatus`, `CompanyStatus`, `CompanyStateCode`, `CompanyIndian/Foreign Company`, `nic_code`, `CompanyIndustrialClassification`.
517	- **Status:** VERIFIED.
518	- **Details that matter for the application:**
519	  - Every value is text, including dates (`2025-08-26`) and amounts (`500000.00`).
520	  - Fields that don't apply to LLPs are **empty text** (`""`), not missing.
521	  - `CompanyStateCode` holds a lowercase state name, such as `gujarat`.
522	  - `CompanyIndian/Foreign Company` is inconsistent: `India` in one record and `91` in another. It should not be used.
523	
524	### 11.5 Test 4: individual CIN lookup
525	
526	- **Test:** `filters[CIN]=L17110MH1973PLC019786`.
527	- **Result:** exactly one record, the expected one, in 0.5 seconds.
528	- **Evidence:** `"total": 1`; RELIANCE INDUSTRIES LIMITED, Listed, `maharashtra`, 1973-05-08, class Public.
529	- **Status:** VERIFIED.
530	- **Limitation:** matching is exact. These variants of valid identifiers all returned nothing: lowercase, extra spaces, a missing last character, a missing LLPIN hyphen, and two CINs joined by a comma. The application must tidy the input first and send **one request per identifier**.
531	
532	### 11.6 Test 5: individual LLPIN lookup
533	
534	- **Test:** `filters[CIN]=AAA-0565`.
535	- **Result:** exactly one record.
536	- **Evidence:** `"total": 1`; TERRA NOVA SUPPLY SERVICES LLP, `haryana`, 2010-01-04, Active. Listing status, class, category, sub-category and capital are empty.
537	- **Also tested:** `AAA-0001` (2009) and `ADA-3588` (21 July 2026) were both found.
538	- **Status:** VERIFIED.
539	
540	### 11.7 Test 6: absent identifier
541	
542	- **Test:** `U99999MH2020PTC999999` and `ZZZ-9999`, both correctly formatted.
543	- **Result:** HTTP 200, not an error.
544	- **Evidence:** `"status": "ok"`, `"total": 0`, `"count": 0`, `"records": []`.
545	- **Status:** VERIFIED. The assumption in 10.6 was correct.
546	- **Real entities can also be absent.** A company and an LLP shown as recent on FileSure's site (`U46620TS2026PTC220864` and `ADA-9936`) returned the same empty result.
547	- **Limitation:** a misspelled filter name also returns an empty list with HTTP 200. A bug in our code could look like "company not found", so the application should be tested against a known company.
548	
549	### 11.8 Test 7: separate LLP resource
550	
551	- **Test:** searched the platform's own list of APIs at `https://api.data.gov.in/lists`. We learned of this address from an open-source client [S28], not from official documentation.
552	- **Result:** no LLP Master Data resource found.
553	- **Evidence:** none of the 154 datasets listed under the Ministry of Corporate Affairs mentions LLPs in its title. The only two titles on the platform matching "LLP" are statistics, not registers.
554	- **The company catalog:** it holds 128 datasets, and **only one is active**: the one we use. The others are old copies dated 2015 to 2021.
555	- **Status:** VERIFIED for titles. We did not open every dataset. This is not a problem, because LLPs are in the company dataset.
556	
557	### 11.9 Test 8: rate limits
558	
559	| | Finding | Status |
560	|---|---|---|
561	| **Documented** | No official limit found | n/a |
562	| **Response headers** | `x-ratelimit-limit: -1` and `x-ratelimit-remaining: 0` on successful responses. These don't describe the limit we hit | VERIFIED |
563	| **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
564	| **Recovery** | Working again when next checked, within minutes. The exact time was not measured | VERIFIED |
565	| **Second measurement** | 60 lookups in 69 seconds did **not** trigger it | VERIFIED |
566	
567	- **Limitation:** the threshold is unknown and is not a simple fixed number per minute. We stopped rather than keep testing a public service.
568	
569	### 11.10 Problem found: requests sometimes hang
570	
571	Successful lookups usually took 0.3 to 0.6 seconds. Some requests never answered:
572	
573	| Run | Lookups | Correct | Timed out |
574	|---|---|---|---|
575	| One at a time, 20-second limit | 15 | 14 | 1 |
576	| Five at a time, 20-second limit | 45 | 33 | **12** |
577	| One at a time, 10-second limit | 60 | 56 | 4 |
578	
579	- **Every answered lookup in these runs was correct.** No wrong record was returned.
580	- In two of the three five-at-a-time rounds, a whole group of five hung together.
581	- The same identifiers worked in other attempts, so the identifiers are not the cause.
582	- **Status:** VERIFIED as observed. **The cause is unknown**: it could be the API, our network, or how connections are reused.
583	
584	### 11.11 Problem found: missing Chhattisgarh companies
585	
586	- **Test:** searched by state, by registrar, and for one known company.
587	- **Result:** Chhattisgarh has 2,539 records, but sorting them shows only LLPs and foreign companies. **No Indian company was found.**
588	- **Evidence:** Godawari Power and Ispat Limited, a listed company from Raipur, has the CIN `L27106CT1999PLC013756` in its stock exchange filings [S29]. The API returns nothing for its CIN or its name.
589	- **Status:** VERIFIED for this company. The wider gap is strongly indicated.
590	- **Effect:** every Chhattisgarh company will show as "not found". This is another reason never to say "does not exist".
591	
592	### 11.12 Corrections to earlier sections
593	
594	1. **State codes (2.3):** Chhattisgarh's `CT` is used in a real listed company's CIN. Sikkim's `SK` appears in official records. Both can be added to the known list. `CG` remains unconfirmed.
595	2. **Year rule (section 5):** we proposed rejecting future years. The official register contains CINs such as `U99999DL9999PLC905030`. These are probably old placeholders, but MCA did record them. **We now recommend a warning, not an error.**
596	3. **Request size (7):** several identifiers cannot be combined in one request.
597	
598	### 11.13 Is data.gov.in suitable for the MVP?
599	
600	**Yes, with conditions.** An MVP (minimum viable product) is the smallest version that meets the assignment. The API supplies every required field for companies, and every field that applies to LLPs, at no charge so far.
601	
602	| Condition | Why |
603	|---|---|
604	| Offline validation never waits for the API | The API can hang or block us |
605	| Each lookup has a short time limit, about 8 seconds, and one retry | Some requests never answer |
606	| Look up no more than 2–3 identifiers at once | Larger groups hung more often |
607	| Limit each submission to about 25 identifiers | Keeps well below the level where we were blocked. The number is our judgement |
608	| Remember recent results for a while | Repeated lookups use up the limit |
609	| Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
610	| Show "register data up to 5 August 2026" | Newer companies are absent |
611	
612	### 11.14 Remaining risks
613	
614	| Risk | Status |
615	|---|---|
616	| **The API may block or slow our hosting provider** | **Not tested. The most important remaining risk** |
617	| All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
618	| Hanging requests | Reduced by the time limit and retry, not removed |
619	| Missing Chhattisgarh and recent companies | Cannot be fixed with this source; needs clear wording |
620	| Impossible dates in the register | Check dates before showing them |
621	
622	### 11.15 Recommended next step
623	
624	1. **Write `docs/requirements.md`:** validation rules, exact error messages, result states and limits, based on this research.
```

</details>

<details>
<summary>Tool call 899 · Bash: Match every Vercel invocation to a test request, and look for duplicates or errors · 21:40:20</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cat > "$S/preview/match-logs.mjs" <<'EOF'
import fs from "node:fs"; import path from "node:path";
const dir = path.join(import.meta.dirname), read = (n) => fs.readFileSync(path.join(dir, "logs", `${n}.jsonl`), "utf8").split(/\r?\n/).filter(Boolean).map((l) => JSON.parse(l));
const inv = read("invocations").sort((a, b) => a.timestamp.localeCompare(b.timestamp)), req = read("requests").sort((a, b) => a.timestamp.localeCompare(b.timestamp));
const api = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-api.json"), "utf8")), page = JSON.parse(fs.readFileSync(path.join(dir, "results", "preview-page.json"), "utf8"));
const list = (v) => Array.isArray(v) ? v : Object.values(v).find(Array.isArray); const tests = list(api);
const short = (id) => String(id ?? "").split("::").pop(); const mine = new Map();
for (const t of tests) mine.set(short(t.id ?? t.vercelId), t.name ?? t.test); page.replies.forEach((r, i) => mine.set(short(r.id), `page request ${i + 1} (${r.results.length} number(s))`));
const ist = (t) => new Date(Date.parse(t) + 5.5 * 3600e3).toISOString().slice(11, 23);
console.log(`requests I recorded: ${mine.size} (keys of one test: ${Object.keys(tests[0]).join(", ")})\n\n${inv.length} invocations, in order (IST):`);
for (const r of inv) console.log(`  ${ist(r.timestamp)} ${r.requestMethod.padEnd(4)} ${r.requestPath} ${r.httpStatus} | function ${String(r.functionDurationMs).padStart(5)} ms | ${r.functionStartType.padEnd(7)} cold ${r.coldStartDurationMs} | ${r.functionRegion} ${r.runtime} | ${r.peakMemoryMb} MB | error "${r.errorCode}" | ${mine.get(r.requestId) ?? "NOT ONE OF MY RECORDED REQUESTS"} | ${r.requestHostname === "cin-checker-git-hosting-test-first-byte3.vercel.app" ? "" : r.requestHostname}`);
const ids = inv.map((r) => r.requestId); console.log(`\nsame request id twice: ${ids.length - new Set(ids).size}; recorded requests without an invocation: ${[...mine].filter(([id]) => !ids.includes(id)).map(([id, n]) => `${n} [${id}]`).join("; ") || "none"}`);
const tally = {}; for (const r of req) { const k = `${r.environment} | ${r.requestMethod} ${r.requestPath} ${r.httpStatus} | firewall: ${r.wafAction} | ${/Headless/.test(r.clientUserAgent) ? "Chrome test" : /node|undici/i.test(r.clientUserAgent) ? "script" : "OTHER: " + r.clientUserAgent.slice(0, 60)}`; tally[k] = (tally[k] ?? 0) + 1; }
console.log(`\nall ${req.length} requests in the last 30 minutes (${ist(req[0].timestamp)} to ${ist(req.at(-1).timestamp)}):`); for (const [k, n] of Object.entries(tally).sort()) console.log(`  ${n} x ${k}`);
console.log("hosting-check opened:", req.filter((r) => /hosting-check/.test(r.requestPath)).length, "time(s); Production requests:", req.filter((r) => r.environment === "production").length);
EOF
node "$S/preview/match-logs.mjs"
```

**description:** `Match every Vercel invocation to a test request, and look for duplicates or errors`

</details>

<details>
<summary>Output of tool call 899 · 21:40:23</summary>

```text
requests I recorded: 16 (keys of one test: name, sentBytes, status, ms, replyBytes, id, at, lookups, reply, problems)

17 invocations, in order (IST):
  21:36:32.273 GET  /api/lookup.js 405 | function    12 ms | cold    cold 121 | bom1 nodejs24.x | 180 MB | error "" | NOT ONE OF MY RECORDED REQUESTS | 
  21:36:32.484 POST /api/lookup 400 | function    33 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C1. 26 different valid numbers | 
  21:36:32.833 POST /api/lookup 400 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C2. 51 entries | 
  21:36:33.147 POST /api/lookup 413 | function    11 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C3. 2,001 bytes | 
  21:36:33.481 POST /api/lookup 200 | function     7 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C4. exactly 2,000 bytes | 
  21:36:33.816 POST /api/lookup 200 | function     8 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C5. exactly 50 entries, all with a missing hyphen | 
  21:36:34.129 POST /api/lookup 200 | function     8 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C6. 50 entries with 7 mistakes each: size of the reply | 
  21:36:34.464 POST /api/lookup 413 | function     8 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C7. 100,000 bytes | 
  21:36:34.827 POST /api/lookup 413 | function    12 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C8. 2,001 bytes, but only about 720 characters | 
  21:36:35.147 POST /api/lookup 415 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C9. not sent as JSON | 
  21:36:35.467 POST /api/lookup 400 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C10. broken JSON | 
  21:36:35.776 POST /api/lookup 400 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C11. an empty list | 
  21:36:36.091 GET  /api/lookup 405 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 180 MB | error "" | C12. GET instead of POST | 
  21:36:36.396 POST /api/lookup 200 | function     6 ms | hot     cold -1 | bom1 nodejs24.x | 193 MB | error "" | C13. five different bad entries | 
  21:36:36.700 POST /api/lookup 200 | function   768 ms | hot     cold -1 | bom1 nodejs24.x | 194 MB | error "" | B2. AAA-0565 three times, written differently | 
  21:37:06.211 POST /api/lookup 200 | function  1431 ms | hot     cold -1 | bom1 nodejs24.x | 219 MB | error "" | page request 1 (1 number(s)) | 
  21:37:10.515 POST /api/lookup 200 | function  1388 ms | hot     cold -1 | bom1 nodejs24.x | 219 MB | error "" | page request 2 (25 number(s)) | 

same request id twice: 0; recorded requests without an invocation: none

all 53 requests in the last 30 minutes (21:36:30.785 to 21:37:16.573):
  1 x preview | GET / 200 | firewall: allow | Chrome test
  1 x preview | GET / 200 | firewall: allow | script
  2 x preview | GET / 304 | firewall: allow | Chrome test
  1 x preview | GET /.env 404 | firewall: allow | script
  1 x preview | GET /api/lookup 405 | firewall: allow | script
  1 x preview | GET /api/lookup.js 405 | firewall: allow | script
  1 x preview | GET /js/app.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/app.js 200 | firewall: allow | script
  2 x preview | GET /js/app.js 304 | firewall: allow | Chrome test
  1 x preview | GET /js/codes.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/codes.js 200 | firewall: allow | script
  2 x preview | GET /js/codes.js 304 | firewall: allow | Chrome test
  1 x preview | GET /js/identifiers.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/identifiers.js 200 | firewall: allow | script
  2 x preview | GET /js/identifiers.js 304 | firewall: allow | Chrome test
  1 x preview | GET /js/list.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/list.js 200 | firewall: allow | script
  2 x preview | GET /js/list.js 304 | firewall: allow | Chrome test
  1 x preview | GET /js/lookup.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/lookup.js 200 | firewall: allow | script
  2 x preview | GET /js/lookup.js 304 | firewall: allow | Chrome test
  1 x preview | GET /js/results.js 200 | firewall: allow | Chrome test
  1 x preview | GET /js/results.js 200 | firewall: allow | script
  2 x preview | GET /js/results.js 304 | firewall: allow | Chrome test
  1 x preview | GET /package.json 404 | firewall: allow | script
  1 x preview | GET /src/register.js 404 | firewall: allow | script
  1 x preview | GET /styles.css 200 | firewall: allow | Chrome test
  1 x preview | GET /styles.css 200 | firewall: allow | script
  2 x preview | GET /styles.css 304 | firewall: allow | Chrome test
  1 x preview | GET /vercel.json 404 | firewall: allow | script
  2 x preview | POST /api/lookup 200 | firewall: allow | Chrome test
  5 x preview | POST /api/lookup 200 | firewall: allow | script
  4 x preview | POST /api/lookup 400 | firewall: allow | script
  3 x preview | POST /api/lookup 413 | firewall: allow | script
  1 x preview | POST /api/lookup 415 | firewall: allow | script
hosting-check opened: 0 time(s); Production requests: 0
```

</details>

**Progress note · 21:40:47**

The logs check out: 17 invocations, all mine, with no duplicates or errors. To recommend a real fix for the rate limit, I still need the exact code path, the screenshots from the live run, and whether 25 numbers have ever succeeded at once on your machine.



<details>
<summary>Tool call 900 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js · 21:40:47</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\src\register.js`

</details>

<details>
<summary>Output of tool call 900 · 21:40:48</summary>

```text
1	// Looks up companies and LLPs in the data.gov.in register. Backend only, because it uses the API key.
2	// The key is part of every request address. So never log or return an address or an error's
3	// own text: we use only our own short reasons, such as "timeout" (SEC-3).
4	// IDs such as API-5 refer to docs/requirements.md.
5	
6	import { setTimeout as wait } from "node:timers/promises";
7	
8	const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
9	
10	export const LIMITS = {
11	  atOnce: 3, // API-3
12	  attemptMs: 8_000, // API-4
13	  retryDelayMs: 1_000, // API-5
14	  totalMs: 30_000, // API-7
15	};
16	
17	// The most that the details of one company or LLP may take in our reply (SEC-9). Those of Reliance take
18	// 153 bytes. A larger record is refused whole: it is never cut, and no part of it is shown.
19	const MAX_RECORD_BYTES = 600;
20	
21	// Problems that may pass by themselves. Being rate limited is not one of them (API-5).
22	const WORTH_RETRYING = new Set(["timeout", "connection_failed", "http_500", "http_502", "http_503", "http_504"]);
23	
24	// Old names and spellings found in the register (OUT-6).
25	const MODERN_STATE_NAMES = { orissa: "Odisha", chattisgarh: "Chhattisgarh", pondicherry: "Puducherry" };
26	const OLDEST_EXPECTED_DATE = "1850-01-01"; // OUT-5
27	
28	// Looks up a list of different, valid, normalized identifiers. Gives one result for each,
29	// in the same order: { identifier, outcome, reason, record }.
30	// outcome is "found", "not_found" or "unavailable". It never throws because a lookup failed.
31	// today is a date such as "2026-12-30".
32	export async function lookUpAll(identifiers, { apiKey, today = todayInIndia(), limits = LIMITS }) {
33	  // Shared by every lookup in this submission.
34	  const run = { apiKey, today, limits, endsAt: Date.now() + limits.totalMs, rateLimited: false };
35	  const results = [];
36	  let next = 0;
37	
38	  // Each worker takes the next identifier as soon as it has finished one.
39	  // Three workers therefore mean never more than three requests at once.
40	  async function work() {
41	    while (next < identifiers.length) {
42	      const position = next++;
43	      const identifier = identifiers[position];
44	      results[position] = { identifier, ...(await lookUpOne(identifier, run)) };
45	    }
46	  }
47	  await Promise.all(Array.from({ length: limits.atOnce }, work));
48	  return results;
49	}
50	
51	// The date in India at a given moment. India is 5½ hours ahead of UTC all year (CIN-17).
52	export function todayInIndia(now = new Date()) {
53	  return new Date(now.getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
54	}
55	
56	async function lookUpOne(identifier, run) {
57	  const result = await tryOnce(identifier, run);
58	  const hasTimeToRetry = Date.now() + run.limits.retryDelayMs < run.endsAt;
59	  if (!WORTH_RETRYING.has(result.reason) || !hasTimeToRetry) return result;
60	
61	  await wait(run.limits.retryDelayMs);
62	  return tryOnce(identifier, run);
63	}
64	
65	async function tryOnce(identifier, run) {
66	  if (!run.apiKey) return unavailable("key_missing");
67	  if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
68	  const timeLeft = run.endsAt - Date.now();
69	  if (timeLeft <= 0) return unavailable("out_of_time");
70	
71	  const address = new URL(REGISTER_ADDRESS);
72	  address.search = new URLSearchParams({
73	    "api-key": run.apiKey,
74	    format: "json",
75	    "filters[CIN]": identifier, // the register keeps LLPINs in this field too
76	    limit: "2", // one is normal, and two would show that something is wrong
77	  });
78	
79	  try {
80	    const response = await fetch(address, {
81	      signal: AbortSignal.timeout(Math.min(run.limits.attemptMs, timeLeft)),
82	      redirect: "error", // following a redirect could send the key to another site
83	    });
84	    if (response.status === 429) {
85	      run.rateLimited = true;
86	      return unavailable("rate_limited");
87	    }
88	    if (!response.ok) return unavailable(`http_${response.status}`);
89	    return readReply(await response.json(), identifier, run.today);
90	  } catch (error) {
91	    if (error?.name === "TimeoutError") return unavailable("timeout");
92	    if (error instanceof SyntaxError) return unavailable("unreadable_reply");
93	    return unavailable("connection_failed");
94	  }
95	}
96	
97	function readReply(reply, identifier, today) {
98	  if (reply?.status !== "ok" || !Array.isArray(reply.records)) return unavailable("unexpected_reply");
99	  if (reply.records.length === 0) return { outcome: "not_found", reason: null, record: null };
100	
101	  const [found] = reply.records;
102	  if (reply.records.length > 1 || found?.CIN !== identifier) return unavailable("unexpected_reply"); // API-8
103	
104	  const record = readRecord(found, today);
105	  if (Buffer.byteLength(JSON.stringify(record)) > MAX_RECORD_BYTES) return unavailable("record_too_large");
106	  return { outcome: "found", reason: null, record };
107	}
108	
109	// Keeps only what the page shows. The registered address, for example, is left out (SEC-7).
110	// A detail that is blank or cannot be right becomes null.
111	function readRecord(found, today) {
112	  const listing = readText(found.Listingstatus);
113	  const givenDate = found.CompanyRegistrationdate_date;
114	  const date = readText(givenDate);
115	  const dateIsUsable = date !== null && isUsableDate(date, today);
116	  return {
117	    name: readText(found.CompanyName),
118	    status: readText(found.CompanyStatus),
119	    listing: ["Listed", "Unlisted"].includes(listing) ? listing : null,
120	    state: readState(found.CompanyStateCode),
121	    year: dateIsUsable ? Number(date.slice(0, 4)) : null,
122	    dateIsWrong: !isBlank(givenDate) && !dateIsUsable, // not the same as blank, so the page can say which (OUT-5)
123	    companyClass: readText(found.CompanyClass), // such as "Private". Blank for LLPs
124	  };
125	}
126	
127	function readText(value) {
128	  return typeof value === "string" && !isBlank(value) ? value.trim() : null;
129	}
130	
131	function isBlank(value) {
132	  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
133	}
134	
135	// The register writes states in lowercase, such as "tamil nadu".
136	function readState(value) {
137	  const name = readText(value)?.toLowerCase();
138	  if (!name) return null;
139	  if (Object.hasOwn(MODERN_STATE_NAMES, name)) return MODERN_STATE_NAMES[name];
140	  return name.replace(/[a-z]+/g, (word) => (word === "and" ? word : word[0].toUpperCase() + word.slice(1)));
141	}
142	
143	// Dates look like "1973-05-08". Some cannot be right, such as those in years 5600 and 1111 (OUT-5).
144	function isUsableDate(date, today) {
145	  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
146	
147	  const parsed = new Date(`${date}T00:00:00Z`);
148	  const isReal = !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date); // not 30 February
149	  // Dates written like this can be compared as text, because the largest part comes first.
150	  return isReal && date >= OLDEST_EXPECTED_DATE && date <= today;
151	}
152	
153	function unavailable(reason) {
154	  return { outcome: "unavailable", reason, record: null };
155	}
156	
```

</details>

<details>
<summary>Tool call 901 · Bash: Search this conversation's record for earlier real runs with 25 numbers · 21:40:54</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history.mjs" <<'EOF'
// Searches this conversation's own record for earlier real runs. Prints short pieces only, with secrets hidden.
import fs from "node:fs"; import readline from "node:readline";
const env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"), key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const hide = (t) => t.split(key).join("[KEY]").replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]");
const want = /(rate_limited|429|real lookups?|of 25|25 of|25 numbers|25 real|all 25)/i, skip = /MADE-UP|pretend|fake|mock/i;
const lines = readline.createInterface({ input: fs.createReadStream(process.argv[2], "utf8") }); let shown = 0;
for await (const line of lines) {
  let e; try { e = JSON.parse(line); } catch { continue; }
  const c = e.message?.content; if (!Array.isArray(c)) continue;
  for (const p of c) { if (p.type !== "tool_result") continue;
    const text = typeof p.content === "string" ? p.content : (p.content ?? []).map((x) => x.text ?? "").join("\n");
    if (!/unavailable|not_found|not found/i.test(text) || !/\b\d+ ms\b|seconds|in \d/.test(text)) continue;
    for (const l of text.split("\n")) if (want.test(l) && !skip.test(l) && l.length < 260 && !/^\s*\d+[\t→]|✔|^docs\/|^\s*[-+]/.test(l)) { console.log(`${e.timestamp?.slice(5, 19)} | ${hide(l.trim())}`); if (++shown > 70) process.exit(); } }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history.mjs" "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"
```

**description:** `Search this conversation's record for earlier real runs with 25 numbers`

**timeout:** `110000`

</details>

<details>
<summary>Tool call 902 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\B-repeats.png · 21:40:55</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\B-repeats.png`

</details>

<details>
<summary>Tool call 903 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\A-not-found.png · 21:40:55</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\A-not-found.png`

</details>

<details>
<summary>Output of tool call 901 · 21:41:02</summary>

```text
12-29T10:56:02 | The assignment asks for "a list" and gives no maximum, so validation has no such limit. **The limit of 25 is ours, and applies only to lookups:**
12-29T10:56:02 | | API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark the remaining ones "Register unavailable" | [D] |
12-29T10:56:02 | | HTTP 429 (too many requests) | **No** | Register unavailable |
12-29T10:56:02 | | **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
12-29T10:56:07 | | T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
12-29T10:56:07 | | T33 | HTTP 429 on the third lookup | No retry and no new lookups. Remaining ones "unavailable". Earlier results kept |
12-29T10:56:17 | 255:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark the remaining ones "Register unavailable" | [D] |
12-29T10:56:17 | 265:| HTTP 429 (too many requests) | **No** | Register unavailable |
12-29T10:56:17 | 522:| T33 | HTTP 429 on the third lookup | No retry and no new lookups. Remaining ones "unavailable". Earlier results kept |
12-29T10:56:17 | | `not_checked` | Past the limit of 25 |
12-29T10:56:17 | | The API blocks us (HTTP 429) | No retry and no new lookups. Finished results are kept | `register.js` |
12-29T13:27:29 | | REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
12-29T13:27:29 | | T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
undefined | | REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
undefined | | T56 | 10 invalid entries, then 25 valid ones | All 25 valid ones are looked up |
12-29T17:16:04 | | `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
12-29T17:16:04 | | `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
12-29T17:16:04 | | `not_checked` | Past the limit of 25 |
12-29T17:16:04 | | The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
12-29T17:16:04 | | 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
12-29T17:16:04 | | Real lookups | A few, run by hand |
undefined | | `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
undefined | | `rate_limited` | The register refused because of too many requests, or this lookup was skipped after that happened |
undefined | | `not_checked` | Past the limit of 25 |
undefined | | The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "rate limited". Finished results are kept | `register.js` |
undefined | | 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance |
undefined | | Real lookups | A few, run by hand |
12-30T05:37:32 | | API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
12-30T05:37:32 | | HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
12-30T05:37:32 | | **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
12-30T05:37:32 | | **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
12-30T05:37:32 | | Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
12-30T05:37:32 | | All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
12-30T05:37:32 | | T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
undefined | | API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
undefined | | HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
undefined | | **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
undefined | | **Observed** | After about 90 lookups over several minutes, the API began returning **HTTP 429** (too many requests). It blocked all 36 of the remaining first attempts in that run | VERIFIED |
undefined | | Treat HTTP 429 and timeouts as "register unavailable" | They do not mean "not found" |
undefined | | All users share one key and one limit | Several reviewers at once could trigger HTTP 429 |
undefined | | T33 | HTTP 429 on the third lookup | No retry and no new lookups. The third and remaining ones are "unavailable", with the rate limit as the reason, never "not found". Earlier results kept |
12-30T06:40:13 | | REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
12-30T06:52:51 | if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
12-30T06:52:51 | if (response.status === 429) {
12-30T06:52:51 | return unavailable("rate_limited");
12-30T06:52:51 | tests/register.test.js:191:  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
undefined | if (run.rateLimited) return unavailable("rate_limited"); // one refusal stops the rest (API-6)
undefined | if (response.status === 429) {
undefined | return unavailable("rate_limited");
undefined | tests/register.test.js:191:  test("T33: a 429 is never retried, stops the rest, and keeps earlier results", async () => {
12-30T07:31:42 | | T42 | Look up the first 25 of a longer request | Refuse the request | Our page never sends more than 25, and refusing is simpler and safer |
12-30T07:32:49 | 4. Valid, unique identifiers are selected for lookup, with a maximum of 25 identifiers per request.
12-30T07:43:37 | | API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
12-30T07:43:37 | | HTTP 429 (too many requests) | **No** | Register unavailable, reason: rate limited |
12-30T07:43:37 | | **Valid format, register not checked** | The limit of 25 lookups was reached | Decoded CIN details, plus "Register not checked — lookup limit reached" |
12-30T07:43:37 | const reason = result.reason === "rate_limited" ? "because the register is receiving too many requests" : "right now";
12-30T07:43:37 | assert.equal(body.results[0].reason, "rate_limited");
12-30T07:43:37 | const rateLimited = { outcome: "unavailable", reason: "rate_limited", record: null };
12-30T08:02:13 | | `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
12-30T08:02:13 | | The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
12-30T09:27:59 | 345:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
12-30T09:27:59 | 545:| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
undefined | 345:| API-6 | MUST | After an HTTP 429, start no more lookups or retries for that submission. Mark that one and the remaining ones "Register unavailable", with "rate limited" as the reason | [D] |
undefined | 545:| REL-5 | MUST | The backend runs in an Indian region, and a real lookup from the host succeeds before the lookup feature is relied on | [R 10.8, 11.15] |
12-30T09:31:03 | | `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
12-30T09:31:03 | | `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
12-30T09:31:03 | | The API blocks us (HTTP 429) | No retry and no new lookups. The rest are "unavailable", with the rate limit as the reason. Finished results are kept | `register.js` |
12-30T09:31:03 | | 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
12-30T09:31:03 | | Real lookups | A few, run by hand |
undefined | | `list.js` | Lines, line numbers, duplicates, the 50,000-character limit and the limit of 25 | CIN and LLPIN rules. It calls `checkIdentifier()` for those |
undefined | | `unavailable` | The lookup failed, so we don't know | `rate_limited` or `error` | `null` |
```

</details>

<details>
<summary>Output of tool call 903 · 21:41:02</summary>

*[Image: image/png, 371 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Output of tool call 902 · 21:41:02</summary>

*[Image: image/png, 331 KB. The picture itself is not in this file.]*

</details>

### Claude · 30 December 2026, 21:41:06 IST

The screenshots for A and B look right. My search was too broad, so I'll narrow it to my own earlier reports about real runs, and view the screenshot of the 25-number run.

<details>
<summary>Tool call 904 · Bash: Find my earlier statements about real lookups, with secrets hidden · 21:41:11</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history2.mjs" <<'EOF'
import fs from "node:fs"; import readline from "node:readline";
const env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"), key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const hide = (t) => t.split(key).join("[KEY]").replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]");
const lines = readline.createInterface({ input: fs.createReadStream(process.argv[2], "utf8") }); const seen = new Set(); let shown = 0, n = 0;
for await (const line of lines) {
  n++; let e; try { e = JSON.parse(line); } catch { continue; }
  if (e.type !== "assistant" || !e.timestamp || e.timestamp < "2026-12-30T04") continue;
  for (const p of e.message?.content ?? []) { if (p.type !== "text") continue;
    for (const l of p.text.split("\n")) if (/real/i.test(l) && /(lookup|register|data\.gov)/i.test(l) && /\d/.test(l) && !seen.has(l)) { seen.add(l); console.log(`${n} ${e.timestamp.slice(5, 16)} | ${hide(l.trim()).slice(0, 420)}`); if (++shown > 45) process.exit(); } }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history2.mjs" "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"
```

**description:** `Find my earlier statements about real lookups, with secrets hidden`

**timeout:** `110000`

</details>

<details>
<summary>Tool call 905 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-limit.png · 21:41:12</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-limit.png`

</details>

<details>
<summary>Output of tool call 904 · 21:41:15</summary>

```text
4019 12-30T07:35 | - **Approved:** "Do not show a register date that is not real, is in the future, or is before 1850. Show the year decoded from the CIN, with its warning if it has one (CIN-18), and explain: "The register's date is not usable, so this year comes from the CIN""
5823 12-30T10:46 | - **Chrome:** 28 time-limit checks with real waiting all passed, as did 156 repeated page checks. One older script passed 53 of 54; it still expects the page never to mention the register.
7062 12-30T11:59 | - **Reply size:** I rechecked every part of the calculation. 63,271 random requests to the real backend code, with a pretend register, never exceeded it. The largest reply I found had 28,855 bytes.
```

</details>

<details>
<summary>Output of tool call 905 · 21:41:15</summary>

*[Image: image/png, 349 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Automatic message from Claude Code · 21:41:15</summary>

```text
[Image: original 1280x10277, displayed at 321x2576. Multiply coordinates by 3.99 to map to original image.]
```

</details>

### Claude · 30 December 2026, 21:41:21 IST

The screenshot confirms that lines 11 to 25 show the rate-limit message. I'll zoom in to check the exact wording, and look in my record for real runs through this same backend on your computer.

<details>
<summary>Tool call 906 · PowerShell: Cut three readable parts out of the long screenshot · 21:41:24</summary>

**command:**

```powershell
Add-Type -AssemblyName System.Drawing
$dir = 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results'
$src = [System.Drawing.Image]::FromFile("$dir\C-limit.png")
function Save-Part($y, $h, $name) { $bmp = New-Object System.Drawing.Bitmap 1000, $h; $g = [System.Drawing.Graphics]::FromImage($bmp); $g.DrawImage($src, (New-Object System.Drawing.Rectangle 0,0,1000,$h), (New-Object System.Drawing.Rectangle 140,$y,1000,$h), [System.Drawing.GraphicsUnit]::Pixel); $bmp.Save("$dir\$name"); $g.Dispose(); $bmp.Dispose() }
Save-Part 640 330 'C-part1.png'
Save-Part 3650 560 'C-part2.png'
Save-Part 7580 560 'C-part3.png'
$src.Dispose(); "saved"
```

**description:** `Cut three readable parts out of the long screenshot`

</details>

<details>
<summary>Output of tool call 906 · 21:41:27</summary>

```text
saved
```

</details>

<details>
<summary>Tool call 907 · Bash: List earlier commands that made real lookups, with short result lines and secrets hidden · 21:41:31</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history3.mjs" <<'EOF'
// Finds earlier commands that made REAL lookups through this backend, and the short summary lines of their output.
import fs from "node:fs"; import readline from "node:readline";
const env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"), key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const hide = (t) => t.split(key).join("[KEY]").replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]");
const lines = readline.createInterface({ input: fs.createReadStream(process.argv[2], "utf8") }); const calls = new Map(); let shown = 0;
for await (const line of lines) {
  let e; try { e = JSON.parse(line); } catch { continue; }
  for (const p of Array.isArray(e.message?.content) ? e.message.content : []) {
    if (p.type === "tool_use") calls.set(p.id, { at: e.timestamp, d: p.input?.description ?? "", c: JSON.stringify(p.input ?? {}) });
    if (p.type !== "tool_result") continue; const call = calls.get(p.tool_use_id); if (!call || call.at < "2026-12-30T05") continue;
    const real = /\breal (lookup|data|register|request|run)|live lookup|data\.gov\.in/i.test(call.d) || /env-file|\.env\b/.test(call.c) && /lookup|register/.test(call.c);
    if (!real || !/lookUpAll|api\/lookup|localhost:3\d{3}/.test(call.c)) continue;
    const text = typeof p.content === "string" ? p.content : (p.content ?? []).map((x) => x.text ?? "").join("\n");
    console.log(`\n${call.at.slice(5, 16)} | ${call.d}`); for (const l of text.split("\n").filter((l) => /found|unavailable|\bms\b|seconds|lookup/i.test(l)).slice(0, 14)) console.log("    ", hide(l.trim()).slice(0, 230));
    if (++shown > 12) process.exit();
  }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history3.mjs" "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"
```

**description:** `List earlier commands that made real lookups, with short result lines and secrets hidden`

**timeout:** `110000`

</details>

<details>
<summary>Output of tool call 907 (error) · 21:41:34</summary>

```text
Exit code 1
file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history3.mjs:14
    console.log(`\n${call.at.slice(5, 16)} | ${call.d}`); for (const l of text.split("\n").filter((l) => /found|unavailable|\bms\b|seconds|lookup/i.test(l)).slice(0, 14)) console.log("    ", hide(l.trim()).slice(0, 230));
                             ^

TypeError: Cannot read properties of undefined (reading 'slice')
    at file:///C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history3.mjs:14:30
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)

Node.js v24.16.0
```

</details>

<details>
<summary>Tool call 908 · Bash: List earlier commands that made real lookups, with short result lines and secrets hidden · 21:41:38</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview" && node -e '
const fs=require("fs");let t=fs.readFileSync("find-history3.mjs","utf8");
t=t.replace("if (!call || call.at < \"2026-12-30T05\") continue;","if (!call || !call.at || call.at < \"2026-12-30T05\") continue;");fs.writeFileSync("find-history3.mjs",t);' && node find-history3.mjs "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl"
```

**description:** `List earlier commands that made real lookups, with short result lines and secrets hidden`

**timeout:** `110000`

</details>

<details>
<summary>Tool call 909 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part2.png · 21:41:39</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part2.png`

</details>

<details>
<summary>Tool call 910 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part3.png · 21:41:39</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part3.png`

</details>

<details>
<summary>Tool call 911 · Read: C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part1.png · 21:41:40</summary>

**file_path:** `C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\preview\results\C-part1.png`

</details>

<details>
<summary>Output of tool call 908 · 21:41:42</summary>

```text
12-30T05:37 | Find existing lookup code and read the approved lookup requirements
     == any lookup code on main?
     main:public/js/list.js:9:const MAX_LOOKUPS = 25; // different valid identifiers, not lines
     main:public/js/list.js:14:// Always returns { error, entries, identifiersToLookUp } (LIST-13).
     main:public/js/list.js:37:  return { error: { code, message }, entries: [], identifiersToLookUp: [] };
     main:public/js/list.js:51:  const identifiersToLookUp = [];
     main:public/js/list.js:58:    let lookup = "none"; // invalid entries are never looked up
     main:public/js/list.js:60:      lookup = first.lookup; // a duplicate shares the first one's lookup (LIST-8)
     main:public/js/list.js:62:      lookup = identifiersToLookUp.length < MAX_LOOKUPS ? "needed" : "limit_reached";
     main:public/js/list.js:63:      if (lookup === "needed") identifiersToLookUp.push(result.normalized);
     main:public/js/list.js:66:    const entry = { line, sameAsLine: first ? first.line : null, lookup, ...result };
     main:public/js/list.js:70:  return { error: null, entries, identifiersToLookUp };
     main:tests/list.test.js:23:const linesWith = (entries, lookup) => entries.filter((entry) => entry.lookup === lookup).map((entry) => entry.line);
     main:tests/list.test.js:26:const withoutListDetails = ({ line, sameAsLine, lookup, ...result }) => result;
     main:tests/list.test.js:36:          lookup: "needed",

12-30T06:42 | Write the register and backend code, share the limit of 25 and add the lookup to the local server
     ok api/lookup.js
     "api/lookup.js": { "maxDuration": 40 }

12-30T06:45 | Write the new tests, update the server tests and run the whole suite

12-30T06:59 | Check the facts that the documentation will state
     167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
     584:### 11.11 Problem found: missing Chhattisgarh companies
     590:- **Effect:** every Chhattisgarh company will show as "not found". This is another reason never to say "does not exist".
     // The backend function behind POST /api/lookup. Vercel runs it when the page sends a request.
     //          outcome: "found", "not_found" or "unavailable"
     //          reason:  null, or for "unavailable": "rate_limited" or "error"
     //          record:  null, or for "found": { name, status, listing, state, year }
     import { MAX_LOOKUPS } from "../public/js/list.js";
     import { lookUpAll } from "../src/register.js";
     if (identifiers === null) return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
     const results = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY, currentYear });
     return different.length >= 1 && different.length <= MAX_LOOKUPS ? different : null;
     // Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
     const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);

12-30T07:00 | Update the README and architecture document, and confirm the firewall source that I cite
     lookup.js
     // Delete it after the hosting test. The real function will be api/lookup.js.
     return reply(404, { error: "Not found" });
     const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");
     -const MAX_LOOKUPS = 25; // different valid identifiers, not lines
     +export const MAX_LOOKUPS = 25; // different valid identifiers, not lines. Shared with the backend
     +import { POST as lookUp } from "../api/lookup.js";
     +async function sendLookup(request, response) {
     +  const reply = await lookUp(new Request("http://localhost/api/lookup", {
     +  if (request.url === "/api/lookup") {
     +      await sendLookup(request, response);
     +      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private

12-30T07:02 | Update the requirements and the project status to match what was built
     34:| Register not checked | We did not try the lookup, because the submission had more than 25 different eligible identifiers. This is not a failure a
     66:| Possible answers | Valid format, Invalid format | Found, Not found, Register unavailable, Register not checked |
     556:| REL-9 | MUST | The page stops waiting for the backend after 35 seconds. A reply to an older check is ignored | [D] |
     837:### 16.4 Changes made while building the lookup
     - **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
     - **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
     - `public/js/lookup.js` sends up to 25 valid numbers to our backend. It never throws: a failure becomes `unavailable`.
     - `api/lookup.js` checks the request again and returns the results. `src/register.js` talks to data.gov.in: 3 at once, 8 seconds each, one retry, 30 seconds in total, and it stops when rate limited.
     - Outcomes are `found`, `not_found` and `unavailable`. They never change whether a number is valid.
     - **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get app

12-30T07:02 | Run the final review: branches, unchanged files, secrets, logging, clean copy and full tests
     ?? api/lookup.js
     ?? public/js/lookup.js
     ?? tests/lookup-api.test.js
     ?? tests/lookup.test.js
     public/js/app.js:103:  startLookup(identifiersToLookUp).catch((error) => console.error(`CIN Checker: ${error?.message}`));
     api/lookup.js:28:  const results = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY, currentYear });
     api/lookup.js:56:  console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
     scripts/dev-server.js:68:      console.error(`Lookup failed: ${error?.name}`); // the message could contain something private

12-30T07:02 | Repeat the browser checks on the final code, try bad requests and confirm production is unchanged
     api/lookup.js -> 404

12-30T07:34 | Check the remaining claims, Git, production and deployments without changing anything
     T29: {"state":"found","name":"BAD DATE LIMITED","lines":["Status in the register: Active"]} {"label":"Year of incorporation","value":"9999","source":"Decoded from CIN","note":null} | record keeps class? false
     == README: lookup with no key (no request is sent)
     {"results":[{"identifier":"AAA-0565","outcome":"unavailable","reason":"error","record":null}]}
     Register lookup: 1 of 1 unavailable (key_missing: 1)
     ?? api/lookup.js
     ?? public/js/lookup.js
     ?? tests/lookup-api.test.js
     ?? tests/lookup.test.js
     404  js/lookup.js
     404  api/lookup

12-30T07:46 | Correct the backend for per-entry answers, company class and dates, then see which tests object
     import { MAX_LOOKUPS } from "../public/js/list.js";
     import { lookUpAll } from "../src/register.js";
     if (entries.length === 0 || identifiers.length > MAX_LOOKUPS) {
     return refuse(400, `Send between 1 and ${MAX_LOOKUPS} valid CINs or LLPINs.`);
     const lookups = await lookUpAll(identifiers, { apiKey: process.env.DATA_GOV_IN_API_KEY });
     logProblems(lookups);
     return reply(200, { results: [...lookups.map(hideTechnicalReason), ...rejected] });
     // Logs how many lookups failed and why, such as "timeout: 2". Never the identifiers or the key.
     const reasons = results.filter(({ outcome }) => outcome === "unavailable").map(({ reason }) => reason);
     console.error(`Register lookup: ${reasons.length} of ${results.length} unavailable (${counts.join(", ")})`);
     if (result.outcome !== "unavailable" || result.reason === "rate_limited") return result;
     ✖ a record is found (142.1276ms)

12-30T08:02 | Repeat the browser checks, try hostile requests, scan for secrets and confirm the Git state
     ok   200 lookups:2 mixed -> {"results":[{"identifier":"L17110MH1973PLC019786","outcome":"found","reason":null,"record":{"name":"RELIANCE I
     ok   400 lookups:0 26 valid -> {"error":"Send between 1 and 25 valid CINs or LLPINs."}
     ok   400 lookups:0 prototype tricks -> {"error":"Send between 1 and 25 valid CINs or LLPINs."}
     ok   200 lookups:0 nested -> {"results":[{"identifier":[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[
     ok   200 lookups:0 filter injection -> {"results":[{"identifier":"L17110MH1973PLC019786&api-key=x","outcome":"invalid","reason":null,"record":null,"e
     ok   413 lookups:0 too large -> {"error":"This request is too large."}
     ok   415 lookups:0 form -> {"error":"Send the request as JSON."}
     ok   405 lookups:0 GET -> Method not allowed
     ok   200 lookups:0 many tiny entries -> {"results":[{"identifier":1,"outcome":"invalid","reason":null,"record":null,"errors":[{"code":"NOT_TEXT","mess
     1 Register lookup: 1 of 1 unavailable (http_403: 1)
     1 Register lookup: 1 of 5 unavailable (http_403: 1)
     4 Register lookup: 1 of 7 unavailable (http_403: 1)
     1 Register lookup: 2 of 2 unavailable (connection_failed: 2)
     1 Register lookup: 20 of 20 unavailable (rate_limited: 20)

12-30T08:11 | Show the real reply structures, compare every message with the approved wording and confirm nothing changed
     {"identifier":"L17110MH1973PLC019786","outcome":"found","reason":null,"record":{"name":"A COMPANY","status":"Active","listing":"Listed","state":"Maharashtra","year":1973,"dateIsWrong":false,"companyClass":"Public"}}
     {"identifier":"ZZZ-9999","outcome":"not_found","reason":null,"record":null}
     {"identifier":"U74999DL2020PTC000001","outcome":"unavailable","reason":"error","record":null}
     'Register lookup: 1 of 3 unavailable (connection_failed: 1)',
     'Register lookup: 1 of 1 unavailable (http_403: 1)'
     {"label":"Year of incorporation","value":"Not available","source":null,"note":"The register's date is not usable."} ["We found this record, but some details are missing from the register."]
     {"label":"Year of incorporation","value":"Not available","source":null,"note":"The register does not give this."} ["We found this record, but some details are missing from the register."]
     SAME Not found
     DIFFERENT Register unavailable
     DIFFERENT Register unavailable: rate limited

12-30T08:20 | Check the original date test, how the dropped inputs behave now, and the largest replies possible today
     105-      fakeRegister((identifier) => found(identifier, { CompanyRegistrationdate_date: date }));
     106-      assert.equal((await lookUpOne(CIN)).record.year, null, String(date));
     112-    fakeRegister((identifier) => found(identifier, blank));
     113-    const { outcome, record } = await lookUpOne(CIN);
     114-    assert.equal(outcome, "found");
     CIN_CHARACTERS: A CIN has only letters and digits. Found "-" at position 1, "-" at position 4, "-" at position 5, and 8 more.
     CIN_LISTING: Position 1 must be L (listed) or U (unlisted). Found "-".
     CIN_INDUSTRY: Positions 2–6 (industry code) must be 5 digits. Found "OI--1". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?
     CIN_STATE: Positions 7–8 (state code) must be 2 letters. Found "-O".
     CIN_YEAR: Positions 9–12 (year) must be 4 digits. Found "I--1". Did you mean the number 1 instead of the letter I?
     CIN_TYPE: Positions 13–15 (company type) must be 3 letters. Found "-1O".
     CIN_NUMBER: Positions 16–21 (registration number) must be 6 digits. Found "I----O". Did you mean the number 0 instead of the letter O? Did you mean the number 1 instead of the letter I?
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 911 · 21:41:42</summary>

*[Image: image/png, 34 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Output of tool call 909 · 21:41:42</summary>

*[Image: image/png, 59 KB. The picture itself is not in this file.]*

</details>

<details>
<summary>Output of tool call 910 · 21:41:42</summary>

*[Image: image/png, 58 KB. The picture itself is not in this file.]*

</details>

### Claude · 30 December 2026, 21:41:47 IST

The wording on the page is the approved wording. One last check of my record: did any earlier real run through this backend use many numbers at once?

<details>
<summary>Tool call 912 · Bash: List earlier real lookup runs and their short results, with secrets hidden · 21:41:53</summary>

**command:**

```bash
cat > "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history4.mjs" <<'EOF'
import fs from "node:fs"; import readline from "node:readline";
const env = fs.readFileSync("C:/Users/PRATHAM/OneDrive/Desktop/cin_checker/.env", "utf8"), key = env.match(/^DATA_GOV_IN_API_KEY\s*=\s*["']?([^"'\r\n]+)/m)[1].trim();
const hide = (t) => t.split(key).join("[KEY]").replace(/eyJ[\w-]{10,}\.[\w.-]+/g, "[TOKEN]");
const lines = readline.createInterface({ input: fs.createReadStream(process.argv[2], "utf8") }); const calls = new Map();
for await (const line of lines) {
  let e; try { e = JSON.parse(line); } catch { continue; }
  for (const p of Array.isArray(e.message?.content) ? e.message.content : []) {
    if (p.type === "tool_use") calls.set(p.id, { at: e.timestamp ?? "", d: p.input?.description ?? "", c: JSON.stringify(p.input ?? {}) });
    if (p.type !== "tool_result") continue; const call = calls.get(p.tool_use_id); if (!call || call.at < "2026-12-30T05" || call.at > "2026-12-30T16:05") continue;
    if (!/\breal\b|live/i.test(call.d) || !/look|register|number|data/i.test(call.d)) continue;
    const text = typeof p.content === "string" ? p.content : (p.content ?? []).map((x) => x.text ?? "").join("\n");
    console.log(`\n${call.at.slice(5, 16)} UTC | ${call.d}`); for (const l of text.split("\n").filter((l) => /RELIANCE|TERRA|found|unavailable|\d ms|\ds\b|seconds/i.test(l)).slice(0, 8)) console.log("    ", hide(l.trim()).slice(0, 200));
  }
}
EOF
node "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/find-history4.mjs" "C:/Users/PRATHAM/.claude/projects/c--Users-PRATHAM-OneDrive-Desktop-cin-checker/3c759f69-3eb9-4efb-8191-9ae5bbc523eb.jsonl" | head -120
```

**description:** `List earlier real lookup runs and their short results, with secrets hidden`

**timeout:** `110000`

</details>

<details>
<summary>Tool call 913 · Grep: hosting-check|hosting check|hosting test|early connection · 21:41:55</summary>

**pattern:** `hosting-check|hosting check|hosting test|early connection`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`

**output_mode:** `content`

**-i:** `true`

**glob:** `{README.md,CLAUDE.md,vercel.json,package.json,docs/*.md,tests/*.js,scripts/*.js,api/*.js,src/*.js,public/**/*}`

</details>

<details>
<summary>Tool call 914 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js · 21:41:55</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\api\hosting-check.js`

</details>

<details>
<summary>Tool call 915 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\vercel.json · 21:41:55</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\vercel.json`

</details>

<details>
<summary>Output of tool call 912 · 21:42:05</summary>

```text
12-30T07:58 UTC | Run T25 to T29 and T53 once with real data, checking that the key appears nowhere
     Register: 3 found, 3 not found.
     PAGE  Line 5 | U99999DL9999PLC905030 | ✓Valid format | Name | COVENTRY GIT-O-MATEE (HARYANA) LTD. | Status | Inactive for e-filing | From register: name, status | We found this record, but some detail
     200 1076 ms {"results":[{"identifier":"U99999MH2020PTC999999","outcome":"not_found","reason":null,"record":null},{"identifier":"ZZZ-9999","outcome":"not_found","reason":null,"record":null},{"identifie

12-30T08:53 UTC | Run all six scenarios in real Chrome with real clicks, counting requests and lookups
     FAIL A's late answer has arrived and changed nothing at all on the page  -> [{"shown":true,"entries":["OWNER OF U74999DL2020PTC000002"],"button":"Check","register":"Register: 1 found.","heading":"Resu
     Register lookup: 1 of 1 unavailable (http_403: 1)
     Register lookup: 1 of 1 unavailable (http_403: 1)

12-30T11:02 UTC | Look in the research notes for saved facts about real names
     167:| Rate limit | No official figure found. The public sample key is reportedly limited to 10 records and often blocked for overuse | UNVERIFIED [S14] |
     174:**Main limitation: it is not live.** The newest registration in our sample is 3 August 2026. A real CIN on FileSure's site, incorporated in August 2026, was not found. **"Not found" must never be 

12-30T11:03 UTC | Look for real register names already fetched earlier in this session
     30 TERRA NOVA SUPPLY SERVICES LLP
     27 RELIANCE INDUSTRIES LIMITED

12-30T16:04 UTC | Test the committed backend against a pretend register that fails in eight ways, in real time
     ok   503 once, 1 number(s): 200 after 1.32 s, {"found":1}; the register was asked 2 time(s), at most 1 at once
     ok   429 at the third, 10 number(s): 200 after 0.23 s, {"found":2,"rate_limited":8}; the register was asked 5 time(s), at most 3 at once
     Register lookup: 1 of 1 unavailable (http_503: 1)
     Register lookup: 2 of 2 unavailable (connection_failed: 2)
     Register lookup: 1 of 1 unavailable (connection_failed: 1)
     Register lookup: 8 of 10 unavailable (rate_limited: 8)
     Register lookup: 1 of 1 unavailable (http_403: 1)
     Register lookup: 1 of 1 unavailable (unreadable_reply: 1)
```

</details>

<details>
<summary>Output of tool call 915 · 21:42:05</summary>

```text
1	{
2	  "$schema": "https://openapi.vercel.sh/vercel.json",
3	  "regions": ["bom1"],
4	  "functions": {
5	    "api/hosting-check.js": { "maxDuration": 15 },
6	    "api/lookup.js": { "maxDuration": 40 }
7	  }
8	}
9	
```

</details>

<details>
<summary>Output of tool call 914 · 21:42:05</summary>

```text
1	// TEMPORARY: checks that Vercel's Mumbai servers can reach data.gov.in.
2	// It looks up one fixed company and ignores everything a visitor sends.
3	// Delete it after the hosting test. The real function will be api/lookup.js.
4	
5	import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
6	
7	const TEST_CIN = "L17110MH1973PLC019786"; // Reliance Industries Limited
8	const REGISTER_ADDRESS = "https://api.data.gov.in/resource/4dbe5667-7b6b-41d7-82af-211562424d9a";
9	const TIME_LIMIT_MS = 8000;
10	
11	// Vercel calls this for GET requests to /api/hosting-check.
12	export async function GET() {
13	  // Work only on a preview, which needs a Vercel login. Anywhere else, pretend not to exist.
14	  if (process.env.VERCEL_ENV !== "preview") {
15	    return reply(404, { error: "Not found" });
16	  }
17	
18	  const formatValid = checkIdentifier(TEST_CIN, currentYearInIndia()).valid;
19	  const startedAt = Date.now();
20	  const result = formatValid ? await lookUp(TEST_CIN) : noCompany("unavailable", "invalid_test_cin");
21	
22	  // Only our own fixed reason is logged, never an error message or an address.
23	  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);
24	
25	  return reply(200, {
26	    region: process.env.VERCEL_REGION ?? "unknown",
27	    cin: TEST_CIN,
28	    formatValid,
29	    outcome: result.outcome,
30	    reason: result.reason,
31	    companyName: result.companyName,
32	    companyStatus: result.companyStatus,
33	    durationMs: Date.now() - startedAt,
34	  });
35	}
36	
37	async function lookUp(cin) {
38	  const apiKey = process.env.DATA_GOV_IN_API_KEY;
39	  if (!apiKey) return noCompany("unavailable", "key_missing");
40	
41	  // This address contains the key, so it must never be logged or returned.
42	  const address = new URL(REGISTER_ADDRESS);
43	  address.search = new URLSearchParams({ "api-key": apiKey, format: "json", "filters[CIN]": cin, limit: "1" });
44	
45	  try {
46	    const response = await fetch(address, {
47	      signal: AbortSignal.timeout(TIME_LIMIT_MS),
48	      redirect: "error", // never follow a redirect, which could send the key to another site
49	    });
50	    if (response.status === 429) return noCompany("rate_limited", "too_many_requests");
51	    if (!response.ok) return noCompany("unavailable", `http_${response.status}`);
52	    return readRecord(await response.json(), cin);
53	  } catch (error) {
54	    // The error's message could contain the address, so we use only its type.
55	    if (error?.name === "TimeoutError") return noCompany("unavailable", "timeout");
56	    if (error instanceof SyntaxError) return noCompany("unavailable", "unreadable_reply");
57	    return noCompany("unavailable", "connection_failed");
58	  }
59	}
60	
61	function readRecord(body, cin) {
62	  if (body?.status !== "ok" || !Array.isArray(body.records)) return noCompany("unavailable", "unexpected_reply");
63	  if (body.records.length === 0) return noCompany("not_found", null);
64	
65	  const record = body.records[0];
66	  if (record?.CIN !== cin) return noCompany("unavailable", "different_company");
67	  return {
68	    outcome: "found",
69	    reason: null,
70	    companyName: String(record.CompanyName ?? ""),
71	    companyStatus: String(record.CompanyStatus ?? ""),
72	  };
73	}
74	
75	// The result when there is no company to show: what happened, then why.
76	function noCompany(outcome, reason) {
77	  return { outcome, reason, companyName: null, companyStatus: null };
78	}
79	
80	function reply(status, body) {
81	  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
82	}
83	
```

</details>

<details>
<summary>Output of tool call 913 · 21:42:05</summary>

```text
CLAUDE.md:43:- **Build order:** core page, then an early hosting test with one real lookup, then register integration, then final deployment.
CLAUDE.md:54:- **Hosting test:** done on 30 December 2026. Vercel's Mumbai servers can reach data.gov.in. `api/hosting-check.js` is temporary: report before removing it.
README.md:148:│   └── hosting-check.js    Temporary connection test, to be removed
README.md:172:| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |
api\hosting-check.js:3:// Delete it after the hosting test. The real function will be api/lookup.js.
api\hosting-check.js:11:// Vercel calls this for GET requests to /api/hosting-check.
api\hosting-check.js:23:  if (result.reason !== null) console.error(`Hosting check: ${result.outcome} (${result.reason})`);
docs\architecture.md:67:│   └── hosting-check.js    Temporary: the early hosting test. To be removed
docs\architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
docs\architecture.md:307:| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
docs\requirements.md:778:2. **Early hosting test:** put the core page online as soon as it works, and test one API lookup from there.
vercel.json:5:    "api/hosting-check.js": { "maxDuration": 15 },
```

</details>

**Progress note · 21:42:54**

This run is the first real test of the backend at 25 numbers, up from the previous largest of 6. I'm now checking whether anything depends on the temporary endpoint, then running the final state checks.



<details>
<summary>Tool call 916 · Bash: Run all tests on a throwaway copy without the temporary endpoint · 21:42:57</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "$S" && rm -rf preview/without-check && cp -r pre/copy-commit preview/without-check && cd preview/without-check && rm api/hosting-check.js && node -e '
const fs=require("fs");const j=JSON.parse(fs.readFileSync("vercel.json","utf8"));delete j.functions["api/hosting-check.js"];fs.writeFileSync("vercel.json",JSON.stringify(j,null,2)+"\n");console.log("vercel.json without the entry:",JSON.stringify(j.functions));' && env -u DATA_GOV_IN_API_KEY timeout 110 npm test > ../test-without-check.txt 2>&1; echo "all tests on a copy WITHOUT the temporary endpoint: exit $?"; grep -E "^ℹ (tests|pass|fail|skipped)" ../test-without-check.txt; echo "=== tests that mention it or read vercel.json"; grep -rnE "hosting|vercel\.json" "$S/pre/copy-commit/tests" | cut -c1-200
```

**description:** `Run all tests on a throwaway copy without the temporary endpoint`

**timeout:** `125000`

</details>

<details>
<summary>Tool call 917 · Bash: Check two facts for the report in Vercel's public documentation · 21:42:59</summary>

**command:**

```bash
cd "C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/preview/docs" 2>/dev/null && ls; for u in https://vercel.com/docs/errors/error-list.md https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting.md; do f="$(basename $u)"; curl -sL --max-time 30 -o "$f" -w "%{http_code} %{size_download} bytes $u\n" "$u"; done; echo "=== a functions entry without a file"; grep -nEi -A8 "unmatched function pattern" error-list.md | head -30; echo "=== rate limiting on the free plan"; grep -nEi "hobby|fixed window|counting key|per project|10 ?s|minimum|included" rate-limiting.md | cut -c1-260 | head -30
```

**description:** `Check two facts for the report in Vercel's public documentation`

**timeout:** `90000`

</details>

<details>
<summary>Output of tool call 916 · 21:43:12</summary>

```text
vercel.json without the entry: {"api/lookup.js":{"maxDuration":40}}
all tests on a copy WITHOUT the temporary endpoint: exit 0
ℹ tests 410
ℹ pass 409
ℹ fail 0
ℹ skipped 1
=== tests that mention it or read vercel.json
C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad/pre/copy-commit/tests/lookup.test.js:76:  const vercel = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

<details>
<summary>Output of tool call 917 · 21:43:16</summary>

```text
cli_env.md
cli_firewall.md
cli_logs.md
deployment-protection_methods-to-bypass-deployment-protection.md
deployment-protection_methods-to-bypass-deployment-protection_trusted-sources.md
logs_runtime.md
oidc.md
oidc_access.md
oidc_reference.md
vercel-firewall_vercel-waf_rate-limiting.md
200 27359 bytes https://vercel.com/docs/errors/error-list.md
200 8560 bytes https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting.md
=== a functions entry without a file
216:## Unmatched function pattern
217-
218-The [functions](/docs/project-configuration/vercel-json#functions) property uses a glob pattern for each key. This pattern must match Vercel Function source files within the `api` directory.
219-
220-If you are using Next.js, Vercel functions source files can be created in the following:
221-
222-- `pages/api` directory
223-- `src/pages/api` directory
224-- `pages` directory when the module exports [getServerSideProps](https://nextjs.org/docs/pages/building-your-application/data-fetching/get-server-side-props)
=== rate limiting on the free plan
53:   4. Select Fixed Window (all plans) or Token Bucket (Enterprise) for the limiting strategy
88:A request counts toward the limit only when its response matches all of the rule's response conditions. If the rule has more than one condition group joined by **OR**, the response conditions apply no matter which group the request matched. Response conditi
94:| Resource               | Hobby                                 | Pro                                   | Enterprise                                           |
96:| Included counting keys | IP, JA4 Digest                        | IP, JA4 Digest                        | IP, JA4 Digest, User Agent and arbitrary Header keys |
97:| Counting algorithm     | Fixed window                          | Fixed window                          | Fixed window, Token bucket                           |
98:| Counting window        | Minimum: **10s**, Maximum: **10mins** | Minimum: **10s**, Maximum: **10mins** | Minimum: **10s**, Maximum: **1hr**                   |
99:| Number of rules        | 1 per project                         | 40 per project                        | 250 per project                                      |
100:| Included requests      | 1,000,000 Allowed requests            | Usage-based                           | Custom                                               |
102:Hobby projects can have one WAF Rate Limiting rule within their total of 3 [custom firewall rules](/docs/vercel-firewall/vercel-waf/custom-rules).
104:On the Pro plan, rate limiting rules in [Priority projects](/docs/vercel-firewall/priority-projects#rate-limiting-counting-keys) can also use the User Agent and Header counting keys. The Token bucket counting algorithm requires the Enterprise plan. Rate li
110:| Resource | Price | Included (Pro) |
Shell cwd was reset to c:\Users\PRATHAM\OneDrive\Desktop\cin_checker
```

</details>

### Claude · 30 December 2026, 21:43:18 IST

Nothing depends on the temporary endpoint. Now the final state checks: the project's files, Git, GitHub, Vercel's settings and Production, and that nothing is left running.

<details>
<summary>Tool call 918 · Bash: Compare files, Git, GitHub and Production with the state before the tests · 21:43:25</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; export GIT_OPTIONAL_LOCKS=0
echo "=== project files compared with the start of this round (21:25)"; sha256sum -c "$S/preview/before.sha" 2>&1 | grep -vc ': OK$' | sed 's/^/   changed or missing: /'; sha256sum -c "$S/preview/before.sha" 2>/dev/null | grep -c ': OK$' | sed 's/^/   unchanged: /'
echo "=== private files (.env, Git index, branches)"; sha256sum -c "$S/preview/private-before.sha" 2>/dev/null | grep -v ': OK$' | sed 's/^/   CHANGED /'; sha256sum -c "$S/preview/private-before.sha" 2>/dev/null | grep -c ': OK$' | sed 's/^/   unchanged: /'
echo "=== git"; echo "branch: $(git branch --show-current)"; echo "commit: $(git log -1 --format='%H %s')"; git status --short --branch; echo "staged: $(git diff --cached --name-only | wc -l), changed tracked files: $(git diff --name-only | wc -l), stashes: $(git stash list | wc -l)"
echo "main: $(git rev-parse --short main), origin/main: $(git rev-parse --short origin/main), origin/hosting-test: $(git rev-parse --short origin/hosting-test)"
echo "=== GitHub"; git ls-remote origin | cut -c1-7,41-
echo "=== Production compared with main"; for f in index.html styles.css js/app.js js/codes.js js/identifiers.js js/list.js js/results.js; do p=$f; [ "$f" = index.html ] && p=""; a=$(curl -s --max-time 20 "https://cin-checker-inky.vercel.app/$p" | sha256sum | cut -c1-16); b=$(git show "main:public/$f" | sha256sum | cut -c1-16); [ "$a" = "$b" ] && echo "   same    $f" || echo "   DIFFERS $f"; done
for p in js/lookup.js api/lookup api/hosting-check; do echo "   $(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "https://cin-checker-inky.vercel.app/$p")  $p on Production"; done
echo "=== leftovers"; ls -d .vercel 2>/dev/null || echo "   no .vercel folder in the project"; ls -A "$S/vercel-setup" | wc -l | sed 's/^/   files in the folder I ran Vercel from: /'; ls -d "$S"/preview/chrome* "$S"/preview/profile* 2>/dev/null || echo "   no Chrome profile left"
```

**description:** `Compare files, Git, GitHub and Production with the state before the tests`

**timeout:** `120000`

</details>

<details>
<summary>Tool call 919 · PowerShell: Check that Vercel's settings are unchanged and nothing is still running · 21:43:29</summary>

**command:**

```powershell
Set-Location 'C:\Users\PRATHAM\AppData\Local\Temp\claude\s\056077284491\scratchpad\vercel-setup'
"now " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
"=== firewall"
cmd /c "vercel firewall status --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Select-Object -First 40
"=== environment variable names (never values)"
cmd /c "vercel env ls --scope first-byte3 --project cin-checker 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'DATA_GOV|No Environment|name|Error' }
"=== deployments"
cmd /c "vercel ls cin-checker --scope first-byte3 2>&1" | ForEach-Object { "$_" } | Where-Object { $_ -match 'https|Error' } | Select-Object -First 8
"=== still running"
"servers on 3998/3999/3000: " + @(Get-NetTCPConnection -LocalPort 3998,3999,3000 -State Listen -ErrorAction SilentlyContinue).Count
"headless Chrome: " + @(Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object { $_.CommandLine -match '--headless' }).Count
"VERCEL_OIDC_TOKEN set in this shell: " + [bool]$env:VERCEL_OIDC_TOKEN
```

**description:** `Check that Vercel's settings are unchanged and nothing is still running`

**timeout:** `120000`

</details>

<details>
<summary>Output of tool call 918 · 21:44:03</summary>

```text
=== project files compared with the start of this round (21:25)
   changed or missing: 0
   unchanged: 35
=== private files (.env, Git index, branches)
   unchanged: 19
=== git
branch: hosting-test
commit: f24b29163462b50b400d77f97cba36be8d4bfdc0 feat: add register lookup
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
staged: 0, changed tracked files: 0, stashes: 0
main: be87d0a, origin/main: be87d0a, origin/hosting-test: f24b291
=== GitHub
be87d0a	HEAD
f24b291	refs/heads/hosting-test
be87d0a	refs/heads/main
=== Production compared with main
   same    index.html
   same    styles.css
   same    js/app.js
   same    js/codes.js
   same    js/identifiers.js
   same    js/list.js
   same    js/results.js
   404  js/lookup.js on Production
   404  api/lookup on Production
   404  api/hosting-check on Production
=== leftovers
   no .vercel folder in the project
   files in the folder I ran Vercel from: 0
   no Chrome profile left
```

</details>

<details>
<summary>Output of tool call 919 (error) · 21:44:17</summary>

```text
Exit code 255
now 2026-12-30 21:44:07
=== firewall


  Firewall        Enabled
  Bypass          Requires Pro or Enterprise
  Mitigations     Active
  Attack Mode     Off
  IP Blocks       0
  Rules           0 active, 0 inactive (0 total)
  Bot Protection  Off
  AI Bots         Allow
  OWASP           Off

=== environment variable names (never values)
 name                       value     type      environments    created    
 DATA_GOV_IN_API_KEY        Hidden    Secret    Preview         10h ago    
=== deployments
  3h      first-byte3/cin-checker     https://cin-checker-23vbqqqn1-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  10h     first-byte3/cin-checker     https://cin-checker-icargegid-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  10h     first-byte3/cin-checker     https://cin-checker-6xhfsji3z-first-byte3.vercel.app     ● Ready     Preview                  4s           pratham26-sr     
  11h     first-byte3/cin-checker     https://cin-checker-6dteh1dk1-first-byte3.vercel.app     ● Ready     Production (Current)     2s           pratham26-sr     
  11h     first-byte3/cin-checker     https://cin-checker-qcr8wwh6i-first-byte3.vercel.app     ● Ready     Production               2s           pratham26-sr     
https://cin-checker-23vbqqqn1-first-byte3.vercel.app
https://cin-checker-icargegid-first-byte3.vercel.app
https://cin-checker-6xhfsji3z-first-byte3.vercel.app
=== still running
servers on 3998/3999/3000: 0
headless Chrome: 0
VERCEL_OIDC_TOKEN set in this shell: False
```

</details>

### Claude · 30 December 2026, 21:44:52 IST

All unchanged. I'll confirm two details I plan to cite: which sentences in the documents are now out of date, and that `/api/lookup.js` really ran our function.

<details>
<summary>Tool call 920 · Grep: not run on Vercel|not been deployed or tested|not yet run|needs a Preview test|Preview test|has not run · 21:44:54</summary>

**pattern:** `not run on Vercel|not been deployed or tested|not yet run|needs a Preview test|Preview test|has not run`

**path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker`

**output_mode:** `content`

**glob:** `{README.md,CLAUDE.md,docs/*.md}`

</details>

<details>
<summary>Output of tool call 920 · 21:44:54</summary>

```text
CLAUDE.md:55:- **Register lookup:** built on the `hosting-test` branch only, and not in production. It works on the developer's computer with real data. It has not run on Vercel yet.
CLAUDE.md:67:- **Not done yet:** Safari, Firefox, real phones and screen readers are untested. Before the lookup goes to production, it needs a Preview test, a Vercel firewall rate-limit rule and the API key in the Production settings. Get approval before each.
README.md:53:> **Status on 30 December 2026:** built, and tested on a developer's computer with real data. It has not run on Vercel yet, and it is not on the live site.
README.md:172:| Preview | A private address for each other branch | The key is set. An early connection test from Mumbai worked, but the lookup itself has not been deployed or tested there |
docs\architecture.md:299:**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
```

</details>

<details>
<summary>Tool call 921 · Bash: Check the route of the odd address and total the invocations by status · 21:44:58</summary>

**command:**

```bash
S="C:/Users/PRATHAM/AppData/Local/Temp/claude/s/056077284491/scratchpad"; node -e '
const fs=require("fs");const rows=fs.readFileSync(process.argv[1],"utf8").split(/\r?\n/).filter(Boolean).map(JSON.parse);
const r=rows.find(x=>x.requestPath==="/api/lookup.js");console.log("GET /api/lookup.js:",JSON.stringify({status:r.httpStatus,route:r.route,pathType:r.pathType,functionMs:r.functionDurationMs,runtime:r.runtime}));
const s={};for(const x of rows)s[x.httpStatus]=(s[x.httpStatus]??0)+1;console.log("invocations by status:",s,"total",rows.length);
const quick=rows.filter(x=>x.functionDurationMs<100).map(x=>x.functionDurationMs);console.log("without a lookup:",quick.length,"invocations,",Math.min(...quick),"to",Math.max(...quick),"ms; with lookups:",rows.filter(x=>x.functionDurationMs>=100).map(x=>x.functionDurationMs).join(", "),"ms");
' "$S/preview/logs/invocations.jsonl"; cd "c:/Users/PRATHAM/OneDrive/Desktop/cin_checker"; sed -n '10,16p' api/lookup.js; grep -nE "export (async )?function|status: 405|405" api/lookup.js
```

**description:** `Check the route of the odd address and total the invocations by status`

</details>

<details>
<summary>Output of tool call 921 · 21:45:01</summary>

```text
GET /api/lookup.js: {"status":405,"route":"/api/lookup","pathType":"streaming_func","functionMs":12,"runtime":"nodejs24.x"}
invocations by status: { '200': 7, '400': 4, '405': 2, '413': 3, '415': 1 } total 17
without a lookup: 14 invocations, 6 to 33 ms; with lookups: 1388, 1431, 768 ms
//
// An entry that is not valid is never looked up, and does not stop the others (IN-14). Its result
// has the outcome "invalid" or "not_supported", and two more details:
//          position: its place in the request, counting from 1
//          errors:   exactly what is wrong, as [{ code, message }, ...]

import { checkIdentifier, currentYearInIndia } from "../public/js/identifiers.js";
30:export async function POST(request) {
```

</details>

<details>
<summary>Tool call 922 · Read: c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md · 21:45:04</summary>

**file_path:** `c:\Users\PRATHAM\OneDrive\Desktop\cin_checker\docs\architecture.md`

**offset:** `274`

**limit:** `40`

</details>

<details>
<summary>Output of tool call 922 · 21:45:04</summary>

```text
274	| Our backend is down, slow or never answers | The page keeps its decoded results, stops waiting after 35 seconds and shows "unavailable". A late answer is still shown | `app.js`, `public/js/lookup.js` |
275	| Someone skips our page | Validated again. Never more than 25 lookups, 50 entries or 2,000 bytes per request, and never more than 30,000 bytes in a reply | `api/lookup.js` |
276	| Someone pastes code | Shown as plain text, never run | `app.js` |
277	
278	**Remaining risk:** the limits above apply to one request. Someone could still send many requests on purpose and use up the shared API limit. Counting requests in our own code would need storage, which is too much for the MVP. Vercel's firewall can do it instead, and the free plan includes one rate-limit rule for each project [H11]. **That rule is not set up yet,** so repeated requests are not limited. It is recommended before the lookup goes to production. The core page works either way.
279	
280	## 7. Hosting
281	
282	Checked in each provider's own documentation on 29 December 2026:
283	
284	| Host | Free backend code? | Runs in India? | Verdict |
285	|---|---|---|---|
286	| **Vercel** | Yes, up to 300 seconds per request [H1] | **Yes.** Mumbai is available, and the free plan can choose any single region [H2][H3] | **Recommended** |
287	| Cloudflare Workers | Yes | Can only suggest a location, not fix one [H4] | Backup option |
288	| Netlify | Yes | No. Choosing a region needs a paid plan, and Mumbai is not listed [H5] | Not suitable |
289	| Render | Yes, but sleeps after 15 minutes and takes about a minute to wake [H6] | No. Singapore is the nearest [H7] | Not suitable |
290	| GitHub Pages | No. It only serves files [H8] | n/a | Last resort, for offline features only |
291	
292	**Things to watch on Vercel:**
293	
294	- **The default region is in the USA** [H3], where the API may be blocked. We must set Mumbai (`bom1`).
295	- **Some links require a login by default.** New projects protect every address except the production domain [H9]. We must submit the production address and test it in a private window.
296	- **Changing the API key needs a new deployment** to take effect [H10].
297	- **Commercial use:** we have not confirmed whether the free plan allows it. The assignment names Vercel as acceptable, but FileSure would need to check this before using it as a real product.
298	
299	**Early hosting test, 30 December 2026:** a temporary function on a private Preview address made five real lookups from Mumbai. Four succeeded in 348 to 519 milliseconds, and one timed out after 8 seconds. This shows that data.gov.in accepts requests from there, that the shared rules file is included in the function, and that the retry is worth having. `api/lookup.js` itself has not run on Vercel yet.
300	
301	## 8. Build steps
302	
303	| Step | Result | Check before continuing | Status on 30 December 2026 |
304	|---|---|---|---|
305	| 1 | Validation and decoding, with automated tests | Tests T10–T22 pass | Done |
306	| 2 | The page, on a laptop and a phone | It works with no backend | Done, and online. Not yet tried on a real phone |
307	| 3 | **Early hosting test:** page online, plus one real lookup from Mumbai | `L17110MH1973PLC019786` returns Reliance | Done |
308	| 4 | Full register integration | Tests T23–T38 pass | Built. Tested on the developer's computer only |
309	| 5 | Final deployment, design polish and remaining tests | Everything in section 14 of the requirements | Not started |
310	
311	**The API key is entered directly in Vercel's settings.** It is set for Preview only, so lookups cannot work in production until it is added there too.
312	
313	## 9. Testing
```

</details>

### Claude · 30 December 2026, 21:45:59 IST

The Preview passed every scenario I could test there except one: with 25 numbers, only 10 got a register answer. data.gov.in refused the other 15 as "too many requests" (HTTP 429). Our code handled the refusal as the requirements say, but visitors with longer lists will notice it.

Nothing changed in the project, Git, Vercel's settings or Production.

## Results
"Real" means the request reached the deployed backend.

| Scenario | Method | Expected | Observed | Status |
|---|---|---|---|---|
| **A.** Company, LLP and Chhattisgarh company not in the register | Preview, real | "Not in the register copy", with no claim that it doesn't exist; decoded details stay | As expected for all three | PASS |
| **B.** Same CIN three times on the page | Preview, real | Three results, one lookup | One request, even after three quick clicks | PASS |
| **B.** Same LLPIN three times, sent directly to the backend | Preview, real | One shared result | One result | PASS |
| **C.** 30 different numbers pasted | Preview, real | First 25 sent, other 5 "lookup limit reached" | As expected | PASS |
| **C.** All 25 looked up | Preview, real | 25 is low enough to avoid a block ([requirements.md:212](docs/requirements.md#L212)) | 10 answered, 15 refused | **FAIL** |
| **C.** Exactly 50 entries; exactly 2,000 bytes | Preview, real, no lookups | Accepted | 200 for both | PASS |
| **C.** 26 valid numbers, 51 entries, 2,001 bytes, 100,000 bytes | Preview, real, no lookups | 400, 400, 413, 413 | As expected | PASS |
| **C.** Not JSON, broken JSON, empty list, GET | Preview, real, no lookups | 415, 400, 400, 405 | As expected | PASS |
| **D.** data.gov.in refuses more requests | Preview, real, unplanned | Stop, keep earlier answers, explain | As expected | PASS |
| **D.** Timeouts, server errors and lost connections at data.gov.in | Preview | One retry, then "unavailable"; stop after 30 seconds | No safe way to cause these there | NOT TESTED |
| **D.** The same failures | Local, pretend register | Same as above | All 8 failure cases correct; 25 hanging lookups stopped at 30.0 seconds | PASS (local only) |
| **D.** Page gets an error, no reply or a late reply | Preview page, replies simulated in the browser | Approved messages; format results stay | As expected; it stopped waiting after 34.9 seconds | PASS (simulated) |
| **E.** Duplicate requests | Preview, real | None | 16 test requests, 16 function runs | PASS |
| **E.** Limit on requests per visitor | Read the settings | A firewall rule before Production | No rule exists | NOT TESTED |

The automated tests also pass locally: 409 passed and 1 skipped, as before.

## The failed test
- **What happened:** the backend sent roughly 12 requests in 1.4 seconds before it was refused. I worked that out from the code, because the logs don't count them.
- **What visitors see:** all format results stay correct. Lines 11 to 25 say the register is receiving too many requests and to try again in a few minutes.
- **Why it's new:** the largest earlier real run I can find through this backend had 6 numbers. In our research, 60 lookups in 69 seconds were not refused.
- **Still unknown:** whether data.gov.in counts speed, our key or the server's address, and how long a refusal lasts. I didn't repeat the test.

## Logs and secrets
- **Function runs:** 17, all in Mumbai with no crashes. They are my 16 requests plus one check of `/api/lookup.js`.
- **Statuses:** 200 (7), 400 (4), 405 (2), 413 (3) and 415 (1), all as planned.
- **Duration:** 6–33 ms without a lookup, and 0.8–1.4 seconds with lookups.
- **Messages:** only one, `Register lookup: 15 of 25 unavailable (rate_limited: 15)`.
- **Secrets:** no API key, login token or submitted number appears in these logs. I can't see the dashboard's Network details from the command line.

## Who enforces which limit
- **Our code:** 2,000 bytes, 50 entries and 25 different numbers per request; 3 lookups at once; 30 seconds in total; stopping when refused.
- **`vercel.json`:** 40 seconds per run, and the Mumbai region.
- **Nobody yet:** how many requests one visitor can send. This needs a Vercel firewall rule, and the free plan allows one.

The rule should cover every address that starts with `/api/lookup`, because `/api/lookup.js` also reaches the function.

## Temporary endpoint
- **Why it exists:** [api/hosting-check.js](api/hosting-check.js) was made to prove that Mumbai can reach data.gov.in.
- **Still needed?** No, `/api/lookup` has now shown that itself.
- **Remove before Production?** Yes, together with its entry in [vercel.json](vercel.json), because Vercel reports an error for an entry without a file.
- **What depends on it:** no tests; the full suite passes on a copy without it. It is mentioned in [README.md:148](README.md#L148), [README.md:172](README.md#L172), [CLAUDE.md:54](CLAUDE.md#L54) and [architecture.md:67](docs/architecture.md#L67).

## Before Production
**Blockers for the lookup:**
1. Add the firewall rule.
2. Add the API key to the Production settings, then redeploy.
3. Remove the temporary endpoint.

**Recommended fixes:**
1. **Slow the lookups to about 2 per second.** A list of 25 would take about 13 seconds instead of 1.5, and format results would still appear at once. I expect this to help but can't promise it, so it needs one more Preview run. Several visitors at once could still be refused.
2. **Update the documents.** [README.md:53](README.md#L53), [README.md:172](README.md#L172), [CLAUDE.md:55](CLAUDE.md#L55), [architecture.md:299](docs/architecture.md#L299) and [architecture.md:308](docs/architecture.md#L308) still say the lookup hasn't run on Vercel.

## Git
Branch `hosting-test`, commit `f24b291`. Nothing is staged or modified, and `main` is still `be87d0a`.

```
## hosting-test
?? ai-chats/claude-code/
?? scripts/export_claude_chats.py
```

## Your decision
Shall I prepare the slower lookups as a small, uncommitted change for you to review? I recommend it, because anyone who pastes more than about 10 valid numbers may hit this limit. If time gets short, the current version is still safe to use, because it tells visitors what happened.
