# Helper 14: Check Claude Code export docs

| | |
|---|---|
| Tool | Claude Code helper agent (`web-fetch`), model `claude-haiku-5-5` |
| Time | 29 December 2026, 18:28:15 IST to 29 December 2026, 18:28:32 IST |
| Contains | 4 tool calls |
| Agent ID | `agent-a4e9d988cf0507a4b` |

[All conversations](../README.md)

Claude started this helper during the main session to read web pages. The task below was written by Claude, not by the user.

---

## Task from Claude · 29 December 2026, 18:28:15 IST

Read these official Claude Code documentation pages: https://code.claude.com/docs/en/commands , https://code.claude.com/docs/en/vs-code , and https://code.claude.com/docs/en/sessions (if one fails, try the others). Answer, quoting the exact wording: (1) What does the /export command do, what file format does it produce, and does it accept a filename? (2) Is /export available in the VS Code extension, or only in the terminal CLI? (3) Can a conversation started in the VS Code extension be resumed in the terminal CLI, and with what command? (4) Do the docs say what happens to an export after the conversation has been compacted? Say clearly if any of these is not documented.

<details>
<summary>Tool call 1 · WebFetch: https://code.claude.com/docs/en/commands · 18:28:16</summary>

**url:** `https://code.claude.com/docs/en/commands`

**prompt:**

```text
Find everything about the /export command: what it does, the file format it produces, whether it accepts a filename argument, and the exact wording used. Also note whether /export is listed as available in the VS Code extension or only the terminal CLI. Quote exact wording.
```

</details>

<details>
<summary>Tool call 2 · WebFetch: https://code.claude.com/docs/en/vs-code · 18:28:17</summary>

**url:** `https://code.claude.com/docs/en/vs-code`

**prompt:**

```text
Find any mention of /export, slash commands availability in the VS Code extension, and how to resume a conversation started in the VS Code extension in the terminal CLI (exact command and wording). Quote exact wording.
```

</details>

<details>
<summary>Output of tool call 2 · 18:28:17</summary>

```text
Fetched https://code.claude.com/docs/en/vs-code (HTTP 200 OK, text/markdown, 24616 characters).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Use Claude Code in VS Code

> Install the Claude Code extension for VS Code or Cursor, sign in, and have your first conversation with Claude in a chat panel beside your files.

The Claude Code extension adds a chat panel to VS Code, next to the files you're working on. Claude can read, create, and edit files in your project and run commands, whether you're writing code, documentation, or notes. You can review its plans and edits in the editor.

The extension is the recommended way to use Claude Code in VS Code, and you can also install it in Cursor and other editors built on VS Code.

The other VS Code extension pages cover these topics:

* [Use the VS Code extension](https://code.claude.com/docs/en/vs-code-guide.md)
  * [Parts of the VS Code extension](https://code.claude.com/docs/en/vs-code-guide.md#other-ways-to-open-claude-code)
  * [Chat with Claude](https://code.claude.com/docs/en/vs-code-guide.md#use-the-chat-panel)
  * [Attach files, switch models, and run commands](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box)
  * [Add context to a prompt](https://code.claude.com/docs/en/vs-code-guide.md#add-context-to-a-prompt)
  * [Keep your selection and open file out of your messages](https://code.claude.com/docs/en/vs-code-guide.md#keep-your-selection-and-open-file-out-of-your-messages)
  * [Let Claude read your terminal commands and open tabs](https://code.claude.com/docs/en/vs-code-guide.md#let-claude-read-your-terminal-commands-and-open-tabs)
  * [Have Claude ask first, or turn off terminal and tab access](https://code.claude.com/docs/en/vs-code-guide.md#control-access-to-your-terminal-and-tabs)
  * [Queue a message while Claude works](https://code.claude.com/docs/en/vs-code-guide.md#queue-a-message-while-claude-works)
  * [Change the model and effort level](https://code.claude.com/docs/en/vs-code-guide.md#change-the-model-and-effort-level)
  * [Work with Claude's responses](https://code.claude.com/docs/en/vs-code-guide.md#work-with-responses)
  * [View diagrams in responses](https://code.claude.com/docs/en/vs-code-guide.md#mermaid-diagrams-in-responses)
  * [Check context usage and the prompt cache](https://code.claude.com/docs/en/vs-code-guide.md#prompt-box-indicators)
  * [Control and review edits](https://code.claude.com/docs/en/vs-code-guide.md#review-and-undo-edits)
  * [Switch permission modes](https://code.claude.com/docs/en/vs-code-guide.md#switch-permission-modes)
  * [Review a plan before Claude starts](https://code.claude.com/docs/en/vs-code-guide.md#review-a-plan)
  * [Review a proposed edit](https://code.claude.com/docs/en/vs-code-guide.md#review-a-proposed-edit)
  * [Review changes after Claude edits](https://code.claude.com/docs/en/vs-code-guide.md#review-a-sessions-changes)
  * [Rewind with checkpoints](https://code.claude.com/docs/en/vs-code-guide.md#rewind-with-checkpoints)
  * [Commit changes and open a pull request](https://code.claude.com/docs/en/vs-code-guide.md#commit-changes-and-open-a-pull-request)
  * [Edit Jupyter notebooks](https://code.claude.com/docs/en/vs-code-guide.md#work-with-jupyter-notebooks)
  * [Manage sessions and background tasks](https://code.claude.com/docs/en/vs-code-guide.md#manage-sessions)
  * [Resume past conversations](https://code.claude.com/docs/en/vs-code-guide.md#resume-past-conversations)
  * [Find a missing session](https://code.claude.com/docs/en/vs-code-guide.md#find-a-missing-session)
  * [Resume cloud sessions from claude.ai](https://code.claude.com/docs/en/vs-code-guide.md#resume-cloud-sessions-from-claude-ai)
  * [Run multiple conversations](https://code.claude.com/docs/en/vs-code-guide.md#run-multiple-conversations)
  * [Check on subagents and background tasks](https://code.claude.com/docs/en/vs-code-guide.md#monitor-background-processes)
  * [Move a running command or subagent to the background](https://code.claude.com/docs/en/vs-code-guide.md#move-a-running-command-or-subagent-to-the-background)
  * [Rename, archive, or delete a session](https://code.claude.com/docs/en/vs-code-guide.md#archive-or-restore-a-session)
  * [Organize sessions into groups](https://code.claude.com/docs/en/vs-code-guide.md#organize-sessions-into-groups)
  * [Filter the sessions list](https://code.claude.com/docs/en/vs-code-guide.md#filter-the-sessions-list)
  * [Continue conversations after a reload](https://code.claude.com/docs/en/vs-code-guide.md#continue-conversations-after-a-reload)
  * [Connect MCP servers, plugins, and Chrome](https://code.claude.com/docs/en/vs-code-guide.md#connect-mcp-servers-plugins-and-chrome)
  * [Connect to external tools with MCP](https://code.claude.com/docs/en/vs-code-guide.md#connect-to-external-tools-with-mcp)
  * [Manage plugins](https://code.claude.com/docs/en/vs-code-guide.md#manage-plugins)
  * [Automate browser tasks with Chrome](https://code.claude.com/docs/en/vs-code-guide.md#automate-browser-tasks-with-chrome)
* [VS Code extension settings and shortcuts](https://code.claude.com/docs/en/vs-code-settings.md)
  * [Change common settings](https://code.claude.com/docs/en/vs-code-settings.md#change-common-settings)
  * [Turn the New Look setting on or off](https://code.claude.com/docs/en/vs-code-settings.md#turn-the-new-look-on-or-off)
  * [Controls that depend on the New Look setting](https://code.claude.com/docs/en/vs-code-settings.md#differences-with-new-look-off)
  * [Choose where the chat panel opens](https://code.claude.com/docs/en/vs-code-settings.md#choose-where-claude-lives)
  * [Change the chat panel's font](https://code.claude.com/docs/en/vs-code-settings.md#change-the-font)
  * [Keep selections in excluded or gitignored files out of your messages](https://code.claude.com/docs/en/vs-code-settings.md#selected-text-from-excluded-or-ignored-files)
  * [Use or turn off suggested prompts](https://code.claude.com/docs/en/vs-code-settings.md#use-or-turn-off-suggested-prompts)
  * [VS Code extension settings](https://code.claude.com/docs/en/vs-code-settings.md#extension-settings)
  * [Permission and context settings](https://code.claude.com/docs/en/vs-code-settings.md#permission-and-context-settings)
  * [Appearance settings](https://code.claude.com/docs/en/vs-code-settings.md#appearance-settings)
  * [Keyboard and session settings](https://code.claude.com/docs/en/vs-code-settings.md#keyboard-and-session-settings)
  * [Startup settings](https://code.claude.com/docs/en/vs-code-settings.md#startup-settings)
  * [Use the prompt box's command menu](https://code.claude.com/docs/en/vs-code-settings.md#command-menu)
  * [VS Code commands and shortcuts](https://code.claude.com/docs/en/vs-code-settings.md#vs-code-commands-and-shortcuts)
  * [Commands to open and navigate Claude Code](https://code.claude.com/docs/en/vs-code-settings.md#commands-to-open-and-navigate-claude-code)
  * [Commands for prompts and edits](https://code.claude.com/docs/en/vs-code-settings.md#commands-for-prompts-and-edits)
  * [Commands for sessions, logs, and sign-out](https://code.claude.com/docs/en/vs-code-settings.md#commands-for-sessions-logs-and-sign-out)
  * [Use a screen reader](https://code.claude.com/docs/en/vs-code-settings.md#use-a-screen-reader)
  * [Move through a conversation with a screen reader](https://code.claude.com/docs/en/vs-code-settings.md#move-through-a-conversation-with-a-screen-reader)
  * [Use the keyboard to change where an approval is saved](https://code.claude.com/docs/en/vs-code-settings.md#change-where-a-permission-approval-is-saved)
  * [Connect the Claude Code CLI, scripts, and links to VS Code](https://code.claude.com/docs/en/vs-code-settings.md#use-the-cli-and-launch-links)
  * [VS Code extension vs. Claude Code CLI](https://code.claude.com/docs/en/vs-code-settings.md#vs-code-extension-vs-claude-code-cli)
  * [Run the Claude Code CLI with VS Code](https://code.claude.com/docs/en/vs-code-settings.md#run-cli-in-vs-code)
  * [Continue a chat panel conversation in the CLI](https://code.claude.com/docs/en/vs-code-settings.md#continue-a-conversation-in-the-cli)
  * [Switch to terminal mode](https://code.claude.com/docs/en/vs-code-settings.md#switch-to-terminal-mode)
  * [How the Claude Code CLI connects to VS Code](https://code.claude.com/docs/en/vs-code-settings.md#the-built-in-ide-mcp-server)
  * [Editor context the CLI sends](https://code.claude.com/docs/en/vs-code-settings.md#editor-context-the-cli-sends)
  * [Connection security for the IDE MCP server](https://code.claude.com/docs/en/vs-code-settings.md#ide-server-connection-security)
  * [Tools on the IDE MCP server](https://code.claude.com/docs/en/vs-code-settings.md#ide-server-tools)
  * [Match the VS Code diagnostics tools in hooks and permission rules](https://code.claude.com/docs/en/vs-code-settings.md#cover-diagnostics-in-hooks-and-permission-rules)
  * [Confirm Jupyter notebook cell runs](https://code.claude.com/docs/en/vs-code-settings.md#confirm-notebook-cell-runs)
  * [Open a Claude Code tab from other tools](https://code.claude.com/docs/en/vs-code-settings.md#launch-a-vs-code-tab-from-other-tools)
  * [Share a plugin install link](https://code.claude.com/docs/en/vs-code-settings.md#share-a-plugin-install-link)
  * [Disable or uninstall the VS Code extension](https://code.claude.com/docs/en/vs-code-settings.md#uninstall-the-extension)
* [Troubleshoot the VS Code extension](https://code.claude.com/docs/en/vs-code-troubleshooting.md)
  * [Look up an error message](https://code.claude.com/docs/en/vs-code-troubleshooting.md#fix-common-issues)
  * [A button or command is missing](https://code.claude.com/docs/en/vs-code-troubleshooting.md#a-button-or-command-is-missing)
  * [Fix install, startup, and sign-in problems](https://code.claude.com/docs/en/vs-code-troubleshooting.md#fix-startup-and-sign-in-problems)
  * [You can't install the VS Code extension](https://code.claude.com/docs/en/vs-code-troubleshooting.md#extension-wont-install)
  * [Claude icon not visible](https://code.claude.com/docs/en/vs-code-troubleshooting.md#spark-icon-not-visible)
  * [The chat panel is blank or couldn't load](https://code.claude.com/docs/en/vs-code-troubleshooting.md#the-chat-panel-is-blank-or-couldn%E2%80%99t-load)
  * [The chat panel asks you to sign in](https://code.claude.com/docs/en/vs-code-troubleshooting.md#the-panel-asks-you-to-sign-in)
  * [Claude doesn't respond](https://code.claude.com/docs/en/vs-code-troubleshooting.md#claude-code-never-responds)
  * [Fix session problems](https://code.claude.com/docs/en/vs-code-troubleshooting.md#fix-session-problems)
  * [A conversation is still open somewhere else](https://code.claude.com/docs/en/vs-code-troubleshooting.md#the-conversation-is-still-open-somewhere-else)
  * [A resumed conversation is blank at first](https://code.claude.com/docs/en/vs-code-troubleshooting.md#a-resumed-conversation-is-blank-at-first)
  * [A conversation freezes or was not reopened](https://code.claude.com/docs/en/vs-code-troubleshooting.md#a-conversation-was-not-reopened)
  * [Plan mode is off after you resume](https://code.claude.com/docs/en/vs-code-troubleshooting.md#plan-mode-is-off-after-you-resume)
  * [Run in background is missing under a subagent](https://code.claude.com/docs/en/vs-code-troubleshooting.md#the-run-in-background-action-is-missing-under-a-subagent)
  * [Claude can't see your terminal commands or open tabs](https://code.claude.com/docs/en/vs-code-troubleshooting.md#troubleshoot-access-to-your-terminal-and-tabs)
  * [Fix keyboard shortcuts](https://code.claude.com/docs/en/vs-code-troubleshooting.md#fix-keyboard-shortcuts)
  * [Cmd+Esc does nothing on macOS](https://code.claude.com/docs/en/vs-code-troubleshooting.md#cmd-esc-does-nothing-on-macos)
  * [Ctrl+J adds a new line in the prompt box](https://code.claude.com/docs/en/vs-code-troubleshooting.md#ctrl-j-adds-a-new-line-in-the-prompt-box)
  * [Dictation or the Cloud tab fails behind a TLS-inspecting proxy](https://code.claude.com/docs/en/vs-code-troubleshooting.md#dictation-or-the-web-tab-fails-behind-a-tls-inspecting-proxy)
  * [Math in a response shows as code instead of an equation](https://code.claude.com/docs/en/vs-code-troubleshooting.md#a-formula-shows-as-raw-latex)
  * [VS Code extension returns after an uninstall](https://code.claude.com/docs/en/vs-code-troubleshooting.md#an-uninstalled-extension-comes-back)
  * [Remove data after you uninstall the VS Code extension](https://code.claude.com/docs/en/vs-code-troubleshooting.md#remove-leftover-data)
  * [Report a problem](https://code.claude.com/docs/en/vs-code-troubleshooting.md#report-a-problem)
  * [Feedback is turned off](https://code.claude.com/docs/en/vs-code-troubleshooting.md#feedback-is-turned-off)

## Install the VS Code extension

To install the Claude Code extension for VS Code, select your editor, then click **Install** on the page that opens:

> [card] [Install for VS Code](vscode:extension/anthropic.claude-code)

> [card] [Install for Cursor](cursor:extension/anthropic.claude-code)

You can also search for "Claude Code" in your editor's Extensions view, or get it from [Open VSX](https://open-vsx.org/extension/Anthropic/claude-code) for other editors built on VS Code.

> [!NOTE]
>
> Extension marketplaces are third-party software, which Anthropic doesn't endorse, maintain, or audit. Anthropic submits extensions for publication to the Visual Studio Marketplace and Open VSX Registry.

After you install the extension, [open Claude Code and sign in](#get-started).

### Prerequisites

To use the VS Code extension, you need the following:

* VS Code 1.94.0 or later
* A [paid Claude plan](https://claude.com/pricing) (Pro, Max, Ultra, Team, or Enterprise), or a [Claude Console](https://platform.claude.com/) account if you pay for API usage

If your organization provides Claude through Amazon Bedrock, Google Cloud, Microsoft Foundry, or its own gateway, see [Sign in and check usage](#sign-in-and-check-usage).

## Start your first conversation

The VS Code extension includes its own copy of Claude Code for the chat panel, so all that's left is to sign in.

> [!TIP]
>
> For a guided tour inside VS Code, open the Command Palette with `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux) and run **Claude Code: Open Walkthrough**.

With a project open in VS Code, follow these steps to ask Claude a question and have it make an edit:

**1. Open the chat panel**

Open any file, then click the Claude icon, an orange starburst, at the top right of the editor. If it's missing, see [Claude icon not visible](https://code.claude.com/docs/en/vs-code-troubleshooting.md#spark-icon-not-visible).

![Top of the VS Code editor with a file open and the Claude icon outlined at the top right](https://mintcdn.com/claude-code/ixJJjRL6jU0loJl0/images/vs-code-editor-icon.png?fit=max\&auto=format\&n=ixJJjRL6jU0loJl0\&q=85\&s=d06871283abe8fab813f7a5774b25be6)

**2. Sign in**

If the chat panel shows a sign-in screen, click **Claude.ai subscription** for a paid Claude plan, or [**Anthropic Console**](#sign-in-with-an-anthropic-account) if you pay for API usage. Finish signing in from your browser.

**3. Ask a question**

Type a question in the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box) at the bottom of the chat panel and press `Enter`. By default, Claude sees which file you have open and the text you select, and it can search and read the rest of your project to answer.

**4. Ask for an edit**

Ask Claude to fix any typos in the open file. By default on v2.1.283 or later, conversations start in [auto mode](https://code.claude.com/docs/en/permission-modes.md#which-mode-a-session-starts-in), so Claude makes the edit without asking. To approve each edit first, [switch to Manual mode](https://code.claude.com/docs/en/vs-code-guide.md#switch-permission-modes).

This screenshot shows a conversation in the chat panel, beside an open file:

![VS Code editor with the chat panel open on the right side, showing a conversation with Claude](https://mintcdn.com/claude-code/hNjiHY9k1nEaBylM/images/vs-code-extension-interface.jpg?fit=max\&auto=format\&n=hNjiHY9k1nEaBylM\&q=85\&s=e9b6a7518c4c29f0bb86a233cc358ca8)

> [!NOTE]
>
> The screenshots show the default design for first-time installs in desktop VS Code as of v2.1.339. If your chat panel looks different, turn on the [**New Look** setting](https://code.claude.com/docs/en/vs-code-settings.md#turn-the-new-look-on-or-off).

## VS Code extension features

After your first conversation, these are the main things you can do with the VS Code extension:

* **[Chat with Claude](https://code.claude.com/docs/en/vs-code-guide.md#use-the-chat-panel)**: point Claude at files, switch models, and work with its responses.
* **[Control and review edits](https://code.claude.com/docs/en/vs-code-guide.md#review-and-undo-edits)**: approve each edit, review a plan first, or undo changes.
* **[Manage sessions and background tasks](https://code.claude.com/docs/en/vs-code-guide.md#manage-sessions)**: run conversations side by side and resume past ones.
* **[Connect other tools](https://code.claude.com/docs/en/vs-code-guide.md#connect-mcp-servers-plugins-and-chrome)**: add [MCP servers](https://code.claude.com/docs/en/mcp.md) and [plugins](https://code.claude.com/docs/en/plugins/overview.md), or let Claude use Chrome.
* **[Sign in and check usage](#sign-in-and-check-usage)**: switch accounts, use a provider, and see your usage.

## Sign in and check usage

You can use the VS Code extension with a claude.ai subscription, a Claude Console account, a [third-party provider](#use-third-party-providers), or your organization's [Claude apps gateway](#sign-in-to-a-claude-apps-gateway).

### Sign in with an Anthropic account

To sign in, click the button for your account on the chat panel's sign-in screen, then finish in your browser:

* **Claude.ai subscription**: use a Pro, Max, Ultra, Team, or Enterprise plan
* **Anthropic Console**: use a Claude Console account and pay for API usage. When you sign in, Claude Code creates an API key in your Console organization.
* **Anthropic Console (no API key)**: if you see this button, you can pay for API usage [without creating an API key](https://code.claude.com/docs/en/authentication.md#sign-in-without-an-api-key)

If your browser doesn't open during sign-in, sign in at the URL shown in the chat panel. Back in VS Code, paste the authorization code you receive and click **Continue**.

### Switch accounts or sign out

The VS Code extension and the [Claude Code CLI](https://code.claude.com/docs/en/vs-code-settings.md#vs-code-extension-vs-claude-code-cli) share one [saved login](https://code.claude.com/docs/en/authentication.md#credential-management). To see or change which account you're using, type `/` in the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box) and select one of these entries:

* **Status**: check which account you're signed in to
* **Switch account**: open the sign-in screen and sign in with another account
* **Sign out**: sign out of your Anthropic account. You also [lose saved MCP server logins and plugin secrets](https://code.claude.com/docs/en/troubleshoot-install.md#not-logged-in-or-token-expired).

If you use a [third-party provider](#use-third-party-providers), you won't see the **Sign out** entry. In most cases, you won't see the **Switch account** entry either.

### Use third-party providers

By default, Claude Code connects directly to Anthropic's API. If you use Claude through Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry, follow these steps to connect the VS Code extension to that provider:

**1. Turn off the sign-in screen**

Open the [**Disable Login Prompt** setting](vscode://settings/claudeCode.disableLoginPrompt), or search VS Code's settings for `claudeCode.disableLoginPrompt`, and check the box.

**2. Set up your provider**

Follow the guide for [Amazon Bedrock](https://code.claude.com/docs/en/amazon-bedrock.md), [Google Cloud's Agent Platform](https://code.claude.com/docs/en/google-vertex-ai.md), or [Microsoft Foundry](https://code.claude.com/docs/en/microsoft-foundry.md).

**3. Save your provider's environment variables**

Put the environment variables from your provider's guide in the [`env`](https://code.claude.com/docs/en/settings-reference#env) block of `~/.claude/settings.json` so the extension and the [Claude Code CLI](https://code.claude.com/docs/en/vs-code-settings.md#vs-code-extension-vs-claude-code-cli) both get them. `CLAUDE_CODE_USE_FOUNDRY` is one example.

On a third-party provider, features that need a claude.ai account aren't available, such as [plan usage bars](#check-account-and-usage), [voice dictation](https://code.claude.com/docs/en/voice-dictation.md), and [resuming cloud sessions](https://code.claude.com/docs/en/vs-code-guide.md#resume-cloud-sessions-from-claude-ai).

### Sign in to a Claude apps gateway

If your organization runs a [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway), you can sign in to it from the chat panel once the [gateway URL is set](https://code.claude.com/docs/en/claude-apps-gateway#set-the-gateway-url) on your computer. Requires Claude Code v2.1.316 or later.

**1. Open the sign-in screen**

If you see a conversation in place of the sign-in screen, type `/` in the prompt box and select **Sign in to Cloud gateway**. If you don't see that entry, select **Switch account**.

**2. Select the gateway**

On the sign-in screen, click the button labeled **Cloud gateway**.

**3. Check the gateway's identity**

Compare the gateway URL and any certificate fingerprint you're shown with what your administrator published. If either differs, click **Cancel sign-in** and tell your administrator. Otherwise, click **Sign in** for the URL and **Yes, trust this gateway** for the fingerprint.

**4. Check the code in your browser**

On the page that opens in your browser, check that the code matches the one in the chat panel. If it does, continue and sign in with your work account. If it doesn't, close the page and tell your administrator.

If the sign-in screen shows a message that ends with `managed by your organization and must be completed in the terminal.`, update the VS Code extension. If the message stays, or you'd rather not update, [install the Claude Code CLI](https://code.claude.com/docs/en/setup.md), click **Run `claude` in terminal**, and run `/login` there.

### Check account and usage

To see your plan usage or a session's cost, type `/usage` in the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box). The figures in the dialog that opens depend on how you signed in:

* **A claude.ai subscription**: you see bars for your plan limits and a [breakdown of what counts against them](https://code.claude.com/docs/en/costs.md#plan-usage-breakdown)
* **Sign-ins without plan limits, such as an API key or a third-party provider**: you see this session's cost and token usage

## Next steps

These pages cover everyday tasks, fixes, settings, and policies for the VS Code extension:

* [Use the VS Code extension](https://code.claude.com/docs/en/vs-code-guide.md): chat with Claude, review edits, manage sessions, and connect tools
* [Troubleshoot the VS Code extension](https://code.claude.com/docs/en/vs-code-troubleshooting.md): look up an error or fix a chat panel that doesn't open
* [Settings and shortcuts](https://code.claude.com/docs/en/vs-code-settings.md): move the chat panel, find a shortcut, or [use a screen reader](https://code.claude.com/docs/en/vs-code-settings.md#use-a-screen-reader)
* [VS Code extension vs. Claude Code CLI](https://code.claude.com/docs/en/vs-code-settings.md#vs-code-extension-vs-claude-code-cli): see what they share and what's CLI-only
* [Disable or uninstall the VS Code extension](https://code.claude.com/docs/en/vs-code-settings.md#uninstall-the-extension): turn it off or remove it
* [Security](https://code.claude.com/docs/en/security.md) and [data usage](https://code.claude.com/docs/en/data-usage.md): Claude Code's safeguards and data policies

</fetched-web-content>
```

</details>

<details>
<summary>Tool call 3 · WebFetch: https://code.claude.com/docs/en/sessions · 18:28:17</summary>

**url:** `https://code.claude.com/docs/en/sessions`

**prompt:**

```text
Find anything about resuming sessions across VS Code and the terminal CLI (exact commands and wording), and anything about /export or compaction and exports. Quote exact wording.
```

</details>

<details>
<summary>Output of tool call 3 · 18:28:17</summary>

````text
Fetched https://code.claude.com/docs/en/sessions (HTTP 200 OK, text/markdown, 35529 characters).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Manage sessions

> Name, resume, branch, and switch between Claude Code conversations. Covers `--continue`, `--resume`, `--from-pr`, the `/resume` picker, session naming, exporting transcripts, and where transcripts are stored.

A [session](https://code.claude.com/docs/en/glossary.md#session) is a saved conversation tied to a project directory. Claude Code stores it locally as you work, so you can resume where you left off, branch to try a different approach, or switch between tasks.

The VS Code extension [shares the CLI's conversation history](https://code.claude.com/docs/en/vs-code-settings.md#continue-a-conversation-in-the-cli), and the [desktop app](https://code.claude.com/docs/en/desktop.md#work-in-parallel-with-sessions) can [resume a CLI session](https://code.claude.com/docs/en/desktop.md#coming-from-the-cli). This page covers the CLI. For cloud sessions, see [Use Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web.md).

## Resume a session

Sessions are saved continuously to [local transcript files](#export-and-locate-session-data) as you work, so you can return to one after exiting or running `/clear`. Use these entry points:

| Command | What it does |
| :- | :- |
| `claude --continue` | Reopens the most recent session in the current directory |
| `claude --resume` | Opens the [session picker](#use-the-session-picker) |
| `claude --resume <name>` | Resumes the named session directly |
| `claude --resume <session-id>` | Resumes the [session with that ID](#resume-by-session-id-or-name) |
| `claude --resume <transcript-path>` | Resumes the session stored in the `.jsonl` [transcript file](#where-transcripts-are-stored) at that absolute path |
| `claude --from-pr <number>` | Opens the session picker filtered to sessions linked to that pull request |
| `/resume` | Switches to a different session from inside an active session |

### Resume a running background session

When the conversation you resume with `claude --resume` or `/resume` belongs to a [background session](https://code.claude.com/docs/en/agent-view.md) that is still running, Claude Code opens the running session itself. With `--bg` on the command line, the resume is a [background dispatch](https://code.claude.com/docs/en/agent-view.md#from-your-shell) instead. Before v2.1.285, Claude Code refused and told you to open the session with `claude attach <id>`, or to stop it with `claude stop <id>` first.

* **From your shell**: `claude --resume <session>` runs [`claude attach`](https://code.claude.com/docs/en/agent-view#attach-to-a-session) on that session in the same terminal instead of loading the transcript itself. A prompt you pass on the command line, as in `claude --resume <session> "check the tests too"`, goes to the session as its next turn first, and Claude Code prints `Sent your prompt to the background session (<id>); opening it…` before attaching. `claude -p --resume <session> "prompt"` typed at a terminal does the same, so `-p` doesn't keep that run non-interactive.

  Claude Code doesn't open the session when the command line has any of these:

  * Piped or redirected input or output
  * Flags that configure the session, such as `--permission-mode`, `--model`, or `--settings`
  * Flags that read the output, such as `--output-format json` or `--json-schema`
  * Flags that limit or rewind the run, such as `--max-turns` or `--max-budget-usd`

  With any of these, or when [agent view is turned off](https://code.claude.com/docs/en/agent-view.md#turn-off-agent-view), Claude Code sends nothing and exits with status 1, printing that the session is running in the background along with the `claude attach <id>` command that opens it, or telling you to find it in `claude agents` when it can't determine the ID. Add `--fork-session` to resume a copy of the conversation instead. To continue the conversation itself in a session of your own, with your flags applied, run `claude stop <id>` and then repeat the command.

  A prompt that starts with `/` or `!` isn't sent, and neither is any prompt while the session waits on your answer to a question. In both cases Claude Code doesn't open the session, and the message includes `Your prompt was not sent to it` with the reason.
* **From inside a session**: `/resume` moves your current conversation to the background and attaches this terminal to the running session, printing `Opening "<title>", running in the background (<id>)`. Press `←` on an empty prompt to return to agent view, which also lists the conversation you left. When the current conversation can't move to the background, for example because you're already attached to a background session or session persistence is off, `/resume` prints the `claude attach` command to run instead.

### What a resumed session restores

When Claude Code loads a conversation from its transcript, the resumed session restores the conversation along with the state saved in it:

* Conversation history: the messages, tool calls, and results. If the session was [compacted](https://code.claude.com/docs/en/context-window.md#what-survives-compaction), Claude continues with the last compaction's summary, the messages that compaction left unsummarized, and every message since.
* Model: with `claude --resume` or `--continue`, the session continues on the model it was using, except in the cases in [Which model a resumed session uses](https://code.claude.com/docs/en/model-config.md#which-model-a-resumed-session-uses).
* Permission mode: if you resume from a terminal with `claude --continue`, `claude --resume <session-id>`, or `claude --resume <name>` when the name matches one session, without `-p`, Claude Code restores the permission mode the session was in, except in the cases in [permission mode on resume](#permission-mode-on-resume), which also covers the session picker, `/resume`, and resuming with `claude -p`. Pass `--permission-mode` or `--dangerously-skip-permissions` to override the restored mode.
* Active goal: a [goal](https://code.claude.com/docs/en/goal.md#resume-with-an-active-goal) that was still active when the session ended carries over.
* Session-scoped scheduled tasks: restored, with [exceptions](https://code.claude.com/docs/en/scheduled-tasks.md#limitations). Background Bash and monitor tasks aren't restored.
* Background work: a [background subagent](https://code.claude.com/docs/en/sub-agents.md#run-subagents-in-foreground-or-background), background Bash command, or [workflow](https://code.claude.com/docs/en/workflows.md) that ended with the previous process shows up in the resumed transcript as a note that it didn't finish.

#### Flags to pass again when you resume

> [!NOTE]
>
> Don't repeat launch flags when you reopen a [background session](https://code.claude.com/docs/en/agent-view.md#what-persists-across-restarts) while it runs, or when you resume it by full session ID with `--bg` after it stops.

For any other `claude --continue` or `claude --resume`, pass [flags](https://code.claude.com/docs/en/cli-reference.md#cli-flags) such as these again, because Claude Code doesn't restore them:

* **MCP servers**: `--mcp-config`
* **Plugins**: `--plugin-dir`
* **Directories**: `--add-dir`, as in `claude --continue --add-dir ../shared`. Use `--add-dir` for directories you added with `/add-dir` too.
* **Extra settings**: `--settings`
* **Fallback models**: `--fallback-model`
* **Tool access**: `--tools`, `--allowedTools`, `--disallowedTools`

For `--system-prompt` and `--append-system-prompt`, see [System prompt flags in resumed conversations](https://code.claude.com/docs/en/cli-reference.md#system-prompt-flags-in-resumed-conversations).

#### Permission mode on resume

Which permission mode Claude Code starts a resumed session in depends on how you resume. The cases below apply when Claude Code loads the conversation from its transcript; when you [open a background session that is still running](#resume-a-running-background-session) instead, that session keeps the permission mode it is in.

* Terminal: `claude --continue`, `claude --resume <session-id>`, or `claude --resume <name>` when the name matches one session, without `-p`. Claude Code restores the permission mode the session was in, except in the cases in the table. Pass `--permission-mode` or `--dangerously-skip-permissions` to override the restored mode.
* Non-interactive: `claude -p --resume` or `claude -p --continue`. Claude Code starts the run in the permission mode a new `claude -p` run would start in, except that a session that ended in plan mode resumes in plan mode under the [conditions below](#resume-in-plan-mode-with-p).
* VS Code: the extension's chat panel. The table covers only a conversation that ended in plan mode; for the rest, see [resume past conversations](https://code.claude.com/docs/en/vs-code-guide.md#resume-past-conversations).
* Session picker at launch: a session you select from the [session picker](#use-the-session-picker), whether you opened it with `claude --resume` alone, `claude --from-pr`, or a name that matches more than one session. Claude Code starts the session in the permission mode it would start a new session in from the same command line, except that a session that ended in plan mode resumes in plan mode. If you pass `--permission-mode`, `--dangerously-skip-permissions`, or `--fork-session`, Claude Code doesn't restore plan mode. No other stored permission mode is restored.
* `/resume` inside a session, with or without an argument: the conversation you switch to continues in the permission mode your current session is in, except that a conversation that ended in plan mode resumes in plan mode, even if you launched Claude Code with `--permission-mode` or `--dangerously-skip-permissions`. If that conversation was already open earlier in this run of Claude Code, such as the conversation you started in or one you left with `/clear` or `/resume`, it continues in your current permission mode instead.

If plan mode doesn't come back when you resume from the command line or with `/resume`, also check for these causes:

* A [deny rule](https://code.claude.com/docs/en/permissions.md#manage-permissions) removes the [`ExitPlanMode`](https://code.claude.com/docs/en/tools-reference) tool
* The [`permissions.denyInsteadOfPrompting`](https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting) setting is on

Restoring plan mode on the non-interactive and VS Code paths requires Claude Code v2.1.246 or later. Each row names the permission mode the session ended in, which of the terminal, non-interactive, and VS Code paths you resume it by, and the permission mode Claude Code starts the resumed session in.

| Session ended in | How you resume | Permission mode after you resume |
| :- | :- | :- |
| `bypassPermissions` | Terminal | The permission mode a new session would start in. To [bypass permissions](https://code.claude.com/docs/en/permission-modes.md#skip-all-checks-with-bypasspermissions-mode) again, enable it at launch with one of its launch flags or `permissions.defaultMode: "bypassPermissions"` in [user, `--settings`, or managed settings](https://code.claude.com/docs/en/settings-reference#permissions-defaultmode) |
| `plan` | Terminal | Plan mode. With `--fork-session`, the permission mode a new session would start in |
| `plan` | Terminal, when a deny rule removes `ExitPlanMode` or `permissions.denyInsteadOfPrompting` is on | The permission mode a new session would start in |
| `auto` | Terminal | `auto`, only when your account still meets the [auto mode requirements](https://code.claude.com/docs/en/permission-modes.md#eliminate-prompts-with-auto-mode) |
| Manual | Terminal | Manual when a new session would start in auto mode from the [built-in default](https://code.claude.com/docs/en/permission-modes.md#which-mode-a-session-starts-in). When a `defaultMode` from a settings file [takes effect](https://code.claude.com/docs/en/permission-modes.md#which-mode-a-session-starts-in), Claude Code starts the resumed session in that mode instead |
| `plan` | Non-interactive, under the [conditions below](#resume-in-plan-mode-with-p) | Plan mode |
| Any mode | Non-interactive, in any other case | The permission mode a new `claude -p` run would start in |
| `plan` | VS Code | Plan mode, with [the exceptions for VS Code](https://code.claude.com/docs/en/vs-code-troubleshooting.md#plan-mode-is-off-after-you-resume) |

##### Resume in plan mode with `-p`

A `claude -p --resume` or `claude -p --continue` run resumes in plan mode only when all of these conditions hold:

* You pass [`--permission-prompt-tool`](https://code.claude.com/docs/en/cli-reference#cli-flags) and don't pass [`--permission-prompts none`](https://code.claude.com/docs/en/headless#turn-off-permission-prompts-in-unattended-runs), so that Claude Code can present the plan for approval
* [`permissions.denyInsteadOfPrompting`](https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting) isn't on
* You don't pass `--permission-mode` or `--dangerously-skip-permissions`
* You don't pass `--fork-session`
* The run isn't started through [channels](https://code.claude.com/docs/en/channels.md)
* No [deny rule](https://code.claude.com/docs/en/permissions.md#manage-permissions) removes the `ExitPlanMode` tool

### The "Resume this conversation?" dialog

If you see the "Resume this conversation?" dialog when resuming a session, its estimate is the share of your 5-hour usage limit that the saved conversation alone would use. The estimate doesn't count what you've already used.

On Pro, Max, and Ultra plans, the dialog can appear when you resume a long conversation [after a long break](https://code.claude.com/docs/en/prompt-caching.md#resuming-a-session) or on a different model. The estimated use comes when you send your first message after **Resume**, not when you select it. Choose by whether your next task still needs the saved conversation:

* **Resume**: keep working in the saved conversation.
* **Start a new conversation**: switch to work that doesn't need the saved conversation. To reopen it later, run [`/resume`](#use-the-session-picker) at the prompt. The estimate doesn't apply to your first message in the new conversation. If the option says that Claude can look up this conversation, you can still refer to earlier work in the new conversation.

> [!NOTE]
>
> If you see a different dialog with a **Resume from summary** option, select that option to use less of your limit by continuing from a saved [background summary](https://code.claude.com/docs/en/settings-reference.md#precomputecompactionenabled). If you select **Don't ask again** in that dialog, you also turn off the "Resume this conversation?" dialog.

### Where the session picker looks

Claude Code stores sessions per project directory. By default the session picker shows:

* Sessions from the current worktree, including [background sessions](https://code.claude.com/docs/en/agent-view.md), which are marked `bg` in the list
* Sessions started elsewhere that added the current directory with `/add-dir`

Use `Ctrl+W` to widen to all worktrees of the repository or `Ctrl+A` to widen to every project on this machine.

If you start an interactive session inside another one, such as in a terminal window that Claude opened, you won't see it in the picker in terminals you opened yourself. `claude --continue` skips it there too.

* **To resume the session**: run `claude --resume <session-id>` with the ID from its [transcript file](#where-transcripts-are-stored) name. If the session [wasn't saved](https://code.claude.com/docs/en/errors.md#transcript-saving-is-off-child-session-marker), you can't resume it.
* **To see your next session in the picker**: set [`CLAUDE_CODE_FORCE_SESSION_PERSISTENCE=1`](https://code.claude.com/docs/en/env-vars) when you start it. Sessions in a tmux server that Claude started already appear in the picker.

#### `/loop`, `-p`, Agent SDK, and background sessions

Sessions whose first prompt was a [`/loop`](https://code.claude.com/docs/en/scheduled-tasks#run-a-prompt-repeatedly-with-%2Floop) command don't appear in the picker, and `claude --continue` skips them too.

Claude Code leaves sessions created with [`claude -p`](https://code.claude.com/docs/en/headless) or the [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview.md) out of the session picker and out of `claude --continue`. You can still resume one by passing its session ID to `claude --resume <session-id>`. When you run [`claude -p --continue`](https://code.claude.com/docs/en/headless#continue-conversations), Claude Code includes `-p`, SDK, and `/loop` sessions.

`claude --continue` opens a [background session](https://code.claude.com/docs/en/agent-view.md) that has finished, but not one that is still running; opening finished background sessions requires Claude Code v2.1.257 or later. If your most recent conversation is one you [moved to the background](https://code.claude.com/docs/en/agent-view.md#send-the-session-to-the-background) and it is still running there, Claude Code exits with `Your most recent conversation is running in the background` and that session's ID. Attach to the session from [`claude agents`](https://code.claude.com/docs/en/agent-view#attach-to-a-session), or run `claude --resume` to pick another one.

#### Sessions in other worktrees and projects

When you select a session from another worktree of the same repository, Claude Code resumes it in place; when the session's own worktree no longer exists, Claude Code [resumes it in your current directory](https://code.claude.com/docs/en/worktrees.md#resume-a-worktree-session). When you select a session from an unrelated project, Claude Code copies a `cd` and resume command to your clipboard instead. If that project's directory no longer exists, Claude Code resumes the session in your current directory rather than copying a `cd` command that would fail.

Moving a session with [`/cd`](https://code.claude.com/docs/en/commands) relocates it to the new directory's project storage, so it appears in that directory's picker afterward.

#### Resume by session ID or name

You can run `claude --resume <session-id>` from any directory, so you can resume a session that started elsewhere or moved with [`/cd`](https://code.claude.com/docs/en/commands). Claude Code looks for the ID in this order:

1. The current project directory and its git worktrees
2. Every other project on this machine

The cross-project search resolves the ID only when exactly one other project holds a transcript with messages for it, so a hand-copied duplicate makes Claude Code report not-found rather than resume an arbitrary copy. If no stored session matches the ID, Claude Code reports `No conversation found with session ID: <session-id>`.

Resuming by name resolves across the current repository and its worktrees. Both forms look for an exact match and resume it directly even if it lives in a different worktree:

| Command | Exact match | Ambiguous name |
| :- | :- | :- |
| `claude --resume <name>` | Resumes directly | Opens the session picker with the name pre-filled as a search term |
| `/resume <name>` | Resumes directly | Reports an error; run `/resume` with no argument to open the session picker |

## Name your sessions

Give sessions descriptive names so they're findable in the session picker and resumable by name. This matters most when you're working on several tasks in parallel.

| When | How to set the name |
| :- | :- |
| At startup | `claude -n auth-refactor` |
| During a session | `/rename auth-refactor`. The name also appears on the prompt bar |
| From the session picker | Highlight a session and press `Ctrl+R` |
| On plan accept | Accepting a plan in [plan mode](https://code.claude.com/docs/en/permission-modes.md#analyze-before-you-edit-with-plan-mode) gives the session a generated title based on the plan unless you've already named it |
| From claude.ai or the Claude app | Rename a [Remote Control session](https://code.claude.com/docs/en/remote-control.md#connect-from-another-device); Claude Code applies the same name in the CLI. Requires Claude Code v2.1.221 or later |
| From the desktop app | Rename a session in the [desktop app](https://code.claude.com/docs/en/desktop.md#organize-and-find-sessions) |

Once you name a session through a CLI route or from claude.ai, return to it with `claude --resume <name>` or `/resume <name>`; a desktop-app session resumes in the [desktop app](https://code.claude.com/docs/en/desktop.md#work-in-parallel-with-sessions).

Sessions you don't name still get two labels that Claude Code assigns. Only the generated title works as a resume handle:

* Default display name: the working directory's name plus a two-character suffix, for example `my-app-3f`, given to an interactive session when it starts. You see that name in listings of running sessions, such as [`claude agents --json`](https://code.claude.com/docs/en/agent-view#list-sessions-as-json) output, until a name you set or a generated title replaces it. Before v2.1.341, the default display name stays until you name the session or accept a plan.

  In v2.1.349 or later with Remote Control on, you see an untitled session listed under the name that claude.ai and the Claude app show, such as `mac-quiet-otter`.

* Generated title: if you don't name a session, Claude Code generates a session title for it. The title is a short summary of your first prompt, written by a background request to the small/fast model, normally a Haiku-class model. A `claude -p` run you start directly from a shell or script doesn't get one.

  If you set [`CLAUDE_CODE_DISABLE_TERMINAL_TITLE`](https://code.claude.com/docs/en/env-vars#variables) to `1`, terminal and Agent SDK sessions don't get this title.

  Accepting a plan replaces the generated title with a title based on the plan. You can pass either title to `claude --resume` or `/resume`, and Claude Code resolves it the same way as a name you set.

## Use the session picker

Run `/resume` inside a session, or `claude --resume` with no arguments, to open the interactive session picker. Use these keyboard shortcuts to navigate, search, and widen the list:

| Shortcut | Action |
| :- | :- |
| `↑` / `↓` or `k` / `j` | Navigate between sessions |
| `Enter` | Resume the highlighted session |
| `Space` | Preview the session content. `Ctrl+V` also works on terminals that don't capture it as paste |
| `Ctrl+R` | Rename the highlighted session |
| `/` or any printable character other than `Space`, `j`, or `k` | Enter search mode and filter sessions. Paste a GitHub, GitHub Enterprise, GitLab, or Bitbucket pull or merge request URL to find the session that created it |
| `Ctrl+A` | Show sessions from all projects on this machine. Press again to return to the current repository |
| `Ctrl+W` | Show sessions from all worktrees of the current repository. Press again to return to the current worktree. Only shown in multi-worktree repositories |
| `Ctrl+B` | Filter to sessions from the current git branch. Press again to show all branches |
| `Ctrl+E` | [Archive or unarchive](#archive-a-session) the highlighted session, if the keyboard hints show `ctrl+e` |
| `Ctrl+S` | Show or hide [archived sessions](#archive-a-session), if the keyboard hints show `ctrl+s` |
| `Esc` | Exit the session picker or search mode |

Each session's row is labeled with the first of these that exists: the name you set, the AI-generated session title, a conversation summary, or one of your prompts.

Sessions created with `/branch` or `--fork-session` get their own session IDs and appear as separate rows.

### Archive a session

You can archive a session to hide it from the [session picker](#use-the-session-picker) if you see `ctrl+e` in the picker's keyboard hints:

* **Archive a session**: highlight it and press `Ctrl+E`.
* **Bring a session back**: press `Ctrl+S` to show archived sessions, then highlight the session and press `Ctrl+E`.

With [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) on, `claude --continue` skips a session you archive from the picker until you bring it back or send it a message. Claude Code still deletes the archived session's transcript under the [retention sweep rules](https://code.claude.com/docs/en/claude-directory.md#cleaned-up-automatically).

## Branch a session

Branching creates a copy of the conversation so far and switches you into it, leaving the original intact. Use it to try a different approach without losing the path you were on.

From inside a session, run `/branch` with an optional name:

```text theme={null}
/branch try-streaming-approach
```

If you omit the name, Claude Code names the new branch after the first prompt in the conversation.

From the command line, combine `--continue` or `--resume` with `--fork-session`:

```bash theme={null}
claude --continue --fork-session
```

The `/branch` confirmation prints two session IDs: the new branch you are now in and the original. The original is unchanged on disk and remains in the session picker; return to it with `/resume <original-name>` or by passing its ID to `/resume`.

`/branch` copies the transcript and switches the running Claude Code process to write to it. That distinction determines what the branch inherits:

| State | After `/branch` |
| :- | :- |
| Conversation history | Copied into the branch up to the point you ran `/branch` |
| "Allow for this session" permission grants | Carried over; the branch runs in the same process, so your existing grants still apply. If you fork into a separate process with `--fork-session`, the new process starts without them and you re-approve there |
| In-flight [background subagents](https://code.claude.com/docs/en/sub-agents.md#run-subagents-in-foreground-or-background) and [background Bash commands](https://code.claude.com/docs/en/interactive-mode.md#background-bash-commands) | Keep running. Their output appears in the new branch you switched into, not in the original session |
| [Remote Control](https://code.claude.com/docs/en/remote-control.md) connection | Stays connected. A phone or browser connected to the session follows you into the branch and keeps receiving new messages there |

If you resume the same session in two terminals or two `claude -p` runs at the same time, both write to one transcript. When you resume that session later, messages from one of them can be missing. To keep both conversations, add `--fork-session` to each `claude` command. For checkpoint-based rewind within a single session, see [Checkpointing](https://code.claude.com/docs/en/checkpointing.md).

## Manage context within a session

These commands control what's in the context window without leaving the session:

* **`/clear`**: start fresh with an empty context. Claude Code saves the previous session; resume it with `/resume`, or, in the same Claude Code process, from [the rewind menu's previous-session entry](https://code.claude.com/docs/en/checkpointing.md#rewind-past-a-cleared-conversation). With no argument, the new session keeps a name you set with `--name` or `/rename`, but not an AI-generated session title. To name the session you're leaving instead, pass the name, as in `/clear release-prep`; the new session then starts unnamed
* **`/compact [instructions]`**: replace history with a summary, optionally focused on what you specify
* **`/context`**: show what is currently consuming context

For how compaction interacts with CLAUDE.md, skills, and rules, see the [context window guide](https://code.claude.com/docs/en/context-window.md#what-survives-compaction). For strategies on when to clear versus compact, see [Best practices](https://code.claude.com/docs/en/best-practices.md#keep-cost-and-context-down).

## Export and locate session data

Run `/export` to open a menu that lets you copy the current conversation to your clipboard or save it as a plain-text file. Pass a filename to skip the menu and write directly to that file. On v2.1.327 or later, that file can't already exist.

### Access conversations from scripts

`/export` produces a rendered transcript for a person to read. The interfaces below produce structured data for a script to parse: a JSON result from a run, the path to a session's transcript file, or a live stream of events. Pick by what triggers the script:

* **Run Claude once and capture the result**: invoke `claude -p` with [`--output-format json` or `stream-json`](https://code.claude.com/docs/en/headless#get-structured-output) to capture the result, session ID, usage, and cost of a non-interactive run as structured JSON.
* **Ask an existing session a question**: pass a session ID to [`claude -p --resume`](https://code.claude.com/docs/en/headless#continue-conversations) to send a follow-up prompt, such as a summary request, and capture the structured response.
* **React to session events**: read the `transcript_path` field that [hooks](https://code.claude.com/docs/en/hooks.md#common-input-fields) and [status line commands](https://code.claude.com/docs/en/statusline.md#available-data) receive as input. A `SessionEnd` hook can archive the transcript when a session ends.
* **Embed Claude in a TypeScript or Python app**: use the [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview.md) to receive each message programmatically.

The example below uses the second interface. It sends a follow-up prompt to an existing session and reads the answer with `jq`:

```bash theme={null}
claude -p --resume <session-id> --output-format json "summarize what we changed" | jq -r '.result'
```

### Where transcripts are stored

By default, Claude Code stores transcripts as JSONL at `~/.claude/projects/<project>/<session-id>.jsonl`, where `<project>` is your working directory path with non-alphanumeric characters replaced by `-`. For a working directory whose converted name exceeds 200 characters, Claude Code truncates the name to 200 characters and appends a hash of the full path, so the directory name stays within filesystem limits.

Each line is a JSON object: a message, a tool use or result, a record of a request Claude Code sent the model, or a metadata entry. The entry format is internal to Claude Code and changes between versions, so scripts that parse these files directly can break on any release. To build on session data, use `/export` or the [script interfaces](#access-conversations-from-scripts) instead.

The location, retention, and write behavior are configurable:

| To | Set | Where |
| - | - | - |
| Move storage off `~/.claude` | [`CLAUDE_CONFIG_DIR`](https://code.claude.com/docs/en/env-vars) | Environment variable |
| [Name the `<project>` directory yourself](#name-the-project-directory-yourself) | [`CLAUDE_CODE_PROJECT_DIR_NAME`](https://code.claude.com/docs/en/env-vars) | Environment variable |
| Change the 30-day retention | [`cleanupPeriodDays`](https://code.claude.com/docs/en/settings-reference#cleanupperioddays) | `settings.json` |
| Set an age limit for [transcripts from Claude Desktop's Code tab](https://code.claude.com/docs/en/claude-directory.md#code-tab-transcript-retention) | [`desktopSessionCleanupPeriodDays`](https://code.claude.com/docs/en/settings-reference#desktopsessioncleanupperioddays) | User settings, managed settings, or `--settings` |
| Limit how large a `-p` or Agent SDK session's transcript file grows | [`CLAUDE_CODE_TRANSCRIPT_LOCAL_GC`](https://code.claude.com/docs/en/env-vars) | Environment variable |
| Suppress transcript writes in interactive, `-p`, and Agent SDK sessions | [`CLAUDE_CODE_SKIP_PROMPT_HISTORY`](https://code.claude.com/docs/en/env-vars) | Environment variable |
| Suppress transcript writes for one non-interactive run | [`--no-session-persistence`](https://code.claude.com/docs/en/cli-reference) | CLI flag with `claude -p` |

### Delete session data

Transcripts age out under the [retention sweep rules](https://code.claude.com/docs/en/claude-directory.md#cleaned-up-automatically). To delete a project's transcripts and related state sooner, run [`claude purge`](https://code.claude.com/docs/en/claude-directory#clear-local-data). If you delete a [background session](https://code.claude.com/docs/en/agent-view.md) with [`claude rm <id>`](https://code.claude.com/docs/en/agent-view#what-deleting-a-session-removes), its transcript stays on disk and remains available through `claude --resume`.

### Name the project directory yourself

By default, Claude Code derives the `<project>` name from the whole working directory path. To choose the name yourself, set `CLAUDE_CODE_PROJECT_DIR_NAME` alongside `CLAUDE_CONFIG_DIR`. Claude Code then stores that session's transcripts and [auto memory](https://code.claude.com/docs/en/memory.md#auto-memory) under your name. This suits a host that embeds Claude Code and gives each session its own config directory. Requires Claude Code v2.1.234 or later.

For example, this launch keeps tenant A's data under `/srv/tenant-a` and names its project directory `work`:

```bash theme={null}
CLAUDE_CONFIG_DIR=/srv/tenant-a CLAUDE_CODE_PROJECT_DIR_NAME=work claude
```

Claude Code writes the session's transcripts to `/srv/tenant-a/projects/work/` and its auto memory to `/srv/tenant-a/projects/work/memory/`, whatever the working directory is.

Three rules apply when you set it:

* **Set `CLAUDE_CONFIG_DIR` too**: the name doesn't vary with the working directory, so under the default `~/.claude` it would merge every project's transcripts and auto memory into one directory. Claude Code ignores `CLAUDE_CODE_PROJECT_DIR_NAME` when `CLAUDE_CONFIG_DIR` is unset.
* **Use 1-64 letters, digits, hyphens, or underscores**: don't use a Windows device name such as `con`. Claude Code ignores any other value and uses the derived name.
* **Set it in the shell environment that starts `claude`**: Claude Code reads it once at startup from that environment, so an `env` block in a settings file can't set it.

Set the same `CLAUDE_CODE_PROJECT_DIR_NAME` value each time you start Claude Code with that `CLAUDE_CONFIG_DIR`. If you omit it, Claude Code reads and writes the directory with the derived name again. To list the interactive sessions stored under the name you chose, press `Ctrl+A` in the [session picker](#use-the-session-picker). To resume a session stored under either name, run [`claude --resume <session-id>`](#resume-a-session).

## See also

These pages cover related session and parallelism mechanics:

* [Worktrees](https://code.claude.com/docs/en/worktrees.md): run isolated parallel sessions on separate branches
* [Checkpointing](https://code.claude.com/docs/en/checkpointing.md): rewind code and conversation to an earlier point
* [Context window](https://code.claude.com/docs/en/context-window.md): what fills context and what survives compaction
* [Non-interactive mode](https://code.claude.com/docs/en/headless.md): session behavior under `claude -p`

</fetched-web-content>
````

</details>

<details>
<summary>Output of tool call 1 · 18:28:20</summary>

```text
Fetched https://code.claude.com/docs/en/commands (HTTP 200 OK, text/markdown, 61517 characters, truncated to the first 39947, then a model-extracted summary of the rest).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# Commands

> Reference for commands available in Claude Code, including built-in commands and bundled skills.

Commands control Claude Code from inside a session. They provide a quick way to switch models, manage permissions, clear context, run a workflow, and more.

Type `/` to see the commands available to you, or type `/` followed by letters to filter. [How the command menu matches what you type](#how-the-command-menu-matches-what-you-type) covers highlighting, typos, and the few commands Claude Code hides from the menu until you type their full name.

A command is only recognized at the start of your message. Text that follows the command name becomes its arguments. At the terminal prompt, you can start one message with several [skills](https://code.claude.com/docs/en/skills.md#stack-several-skills-in-one-message): typing `/skill-a /skill-b do XYZ` loads both skills and passes the trailing text to each as arguments. Up to six skills can be chained.

If you send a command while Claude is responding, Claude Code queues it and runs it after the current turn finishes. Claude Code runs some commands immediately without interrupting the response, such as `/status`, `/tasks`, and `/usage`. In [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md), Claude Code also opens dialog commands such as `/theme` and `/help` immediately. Before v2.1.234, Claude Code queued those dialogs until the turn finished.

## Commands across a typical workflow

Most commands are useful at a specific point in a session, from setting up a project to shipping a change.

### First session in a repo

In your first session in a repository, run `/init` to generate a starter `CLAUDE.md`, then `/memory` to refine it, unless the repository already has an [`AGENTS.md`](https://code.claude.com/docs/en/memory#agents-md). Use `/mcp` to set up any servers the project needs, ask Claude to create any [subagents](https://code.claude.com/docs/en/sub-agents.md) you want, and run `/permissions` to set your approval rules.

### During a task

Before a large change in your task, run `/plan` to have Claude write a plan. `/model` and `/effort` adjust which model you're using and how much reasoning it applies. When the conversation gets long, `/context` shows what's filling the window and `/compact` summarizes it to free space. Use `/btw` for a side question that shouldn't add to the conversation history.

### Run work in parallel

Claude delegates side tasks to [subagents](https://code.claude.com/docs/en/sub-agents.md), and `/tasks` lists the current session's background work, including subagents that have finished. `/background` detaches the whole session to keep running as a [background agent](https://code.claude.com/docs/en/agent-view.md) and frees your terminal. For a large change that spans the codebase, `/batch` decomposes it into independent units and runs each in its own [worktree](https://code.claude.com/docs/en/worktrees.md). See [Run agents in parallel](https://code.claude.com/docs/en/agents.md) for how these approaches relate.

### Before you ship

Before you ship, run `/diff` to see what changed. `/code-review` checks the current diff for correctness bugs and can apply the findings with `--fix`; pass a PR number, such as `/code-review high 1234`, to review a pull request instead. `/review` is an alias. `/code-review ultra` runs a multi-agent review in the cloud. `/security-review` checks the diff for security vulnerabilities.

### Between sessions

To start fresh on a new task while keeping project memory, run `/clear`. `/resume` returns to an earlier conversation, `/branch` branches the current one to try a different direction, and `/fork` copies it into a new [background session](https://code.claude.com/docs/en/agent-view.md). `/teleport` pulls a cloud session into this terminal, and `/remote-control` lets you continue this local session from another device.

### When something is wrong

When something goes wrong in a session, `/rewind` rolls code and conversation back to a checkpoint. `/doctor` runs a setup checkup that diagnoses installation and configuration issues and can fix them, `/debug` diagnoses runtime issues, and `/feedback` reports a bug with session context attached.

## All commands

The table below lists all the commands included in Claude Code. Most are built-in commands whose behavior is coded into the CLI. Two kinds of entries are marked:

* **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills)**: a bundled skill. It works like skills you write yourself: a prompt handed to Claude.
* **[Workflow](https://code.claude.com/docs/en/workflows.md#bundled-workflows)**: a bundled [dynamic workflow](https://code.claude.com/docs/en/workflows.md) that fans work out across many subagents and runs in the background.

To add your own commands, see [skills](https://code.claude.com/docs/en/skills.md).

In the table below, `<arg>` indicates a required argument and `[arg]` indicates an optional one.

> [!NOTE]
>
> Not every command appears for every user. Availability depends on your platform, plan, and environment. For example, `/upgrade` doesn't show on Enterprise plans.

| Command | Purpose |
| :- | :- |
| `/access` | Open a read-only list of the verification programs your account is in, such as the [Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program). Requires a Claude subscription and Claude Code v2.1.334 or later |
| `/add-dir <path>` | Add a working directory for file access. Type a partial path to see matching directory suggestions; press `Tab` to accept one. Most `.claude/` configuration [isn't discovered](https://code.claude.com/docs/en/permissions.md#additional-directories-grant-file-access-not-configuration) from the added directory. You can't add most [network paths](https://code.claude.com/docs/en/errors.md#working-directory-is-a-network-path), such as `\\server\share`. After a successful add, your [`DirectoryAdded` hooks](https://code.claude.com/docs/en/hooks#directoryadded) run. If you run `/add-dir` while Claude is responding, Claude's next tool call can access the directory once you confirm the add |
| `/advisor [model\|off]` | The advisor is deprecated and turns off starting in January 2027. Enable or disable the [advisor tool](https://code.claude.com/docs/en/advisor.md), which consults a second model for guidance at key moments during a task. Accepts `fable`, `opus`, `sonnet`, or a full model ID. `fable` requires [Fable access](https://code.claude.com/docs/en/advisor.md#choose-an-advisor-model) |
| `/agents` | Print a reminder to ask Claude to create or manage [subagents](https://code.claude.com/docs/en/sub-agents.md), or to edit `.claude/agents/` or `~/.claude/agents/` directly. On v2.1.197 and earlier, opens an interactive interface for creating and managing subagent configurations |
| `/artifact-capabilities` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load the reference for the runtime capabilities a published [artifact](https://code.claude.com/docs/en/artifacts.md) can use, such as [calling your connectors](https://code.claude.com/docs/en/artifacts.md#pull-live-data-with-mcp-connectors) or [offering a file download](https://code.claude.com/docs/en/artifacts.md#offer-a-file-download), including which ones your account has. Offered in some sessions that have [artifacts](https://code.claude.com/docs/en/artifacts.md#availability) |
| `/artifact-diagramming` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load diagramming guidance for Claude to follow in [artifacts](https://code.claude.com/docs/en/artifacts.md): when a diagram helps, what to draw, and how to write inline SVG that stays legible in light and dark themes. Offered in some sessions that have [artifacts](https://code.claude.com/docs/en/artifacts.md#availability). Requires Claude Code v2.1.221 or later |
| `/artifacts` | List the [artifacts](https://code.claude.com/docs/en/artifacts.md#find-an-artifact-again) you own or that are shared with you, then attach one to the session, open it in your browser, or copy its link. Available where [artifacts](https://code.claude.com/docs/en/artifacts.md#availability) are |
| `/auto-mode-setup` | [Draft `autoMode.environment` entries](https://code.claude.com/docs/en/auto-mode-config#generate-environment-entries) from your project and recent sessions, then review the draft and save it to your user settings. On a Pro, Max, Ultra, or Team plan, requires Claude Code v2.1.228 or later, or v2.1.233 or later on native Windows. On an Enterprise plan or with a Claude Console API key, requires v2.1.283 or later. If the command is missing, see [`/auto-mode-setup` returns "Unknown command"](https://code.claude.com/docs/en/auto-mode-config#auto-mode-setup-returns-unknown-command) |
| `/autocompact [auto\|<tokens>]` | Set the auto-compact window: how full the context window gets before Claude Code compacts automatically. Pass a size such as `500k`, or `auto` to return to the window tuned for your model. Claude Code saves the value to user settings and applies it to the current session. See [Set the auto-compact window](https://code.claude.com/docs/en/model-config.md#set-the-auto-compact-window) for accepted values and what overrides it. Without an argument, opens a dialog that shows the current window. Requires Claude Code v2.1.221 or later |
| `/autofix-pr [prompt]` | Spawn a [cloud session](https://code.claude.com/docs/en/claude-code-on-the-web.md#auto-fix-pull-requests) that watches the current branch's PR and pushes fixes when CI fails or reviewers leave comments. Detects the open PR from your checked-out branch with `gh pr view`; to watch a different PR, check out its branch first. By default the cloud session is told to fix every CI failure and review comment; pass a prompt to give it different instructions, for example `/autofix-pr only fix lint and type errors`. Requires the `gh` CLI and access to [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md) |
| `/background [prompt]` | Detach the current session to run as a [background agent](https://code.claude.com/docs/en/agent-view.md) and free this terminal. Pass a prompt to send one more instruction before detaching. Monitor the session with `claude agents`. To copy the conversation into a new background session while this one keeps running, use `/fork`. While a `/ship` or `/steward` watch is on, see [Messages during a watch](https://code.claude.com/docs/en/ship-command-troubleshooting.md#messages-during-a-watch). Alias: `/bg` |
| `/batch <instruction>` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Orchestrate large-scale changes across a codebase in parallel. Researches the codebase, decomposes the work into 5 to 30 independent units, and presents a plan. Once approved, spawns one [background subagent](https://code.claude.com/docs/en/sub-agents.md#run-subagents-in-foreground-or-background) per unit in an isolated [worktree](https://code.claude.com/docs/en/worktrees.md). Each subagent implements its unit, runs tests, and opens a PR or reports what happened. Requires a git repository or a [`WorktreeCreate` hook](https://code.claude.com/docs/en/worktrees#non-git-version-control) that creates the worktrees. Outside a git repository, `/batch` requires Claude Code v2.1.281 or later. Example: `/batch migrate src/ from JavaScript to TypeScript` |
| `/big-bets [area or idea]` | Start a cloud session to find the [work that could make or save you the most money](https://code.claude.com/docs/en/claude-code-on-the-web.md#big-bets). Rolling out gradually, so check whether your `/` menu lists it. Requires Claude Code v2.1.354 or later |
| `/branch [name]` | Create a branch of the current conversation at this point, so you can try a different direction without losing the conversation as it stands. Switches you into the branch and preserves the original, which you can return to with `/resume`. To run a copy as a separate [background session](https://code.claude.com/docs/en/agent-view.md) instead of switching into it, use `/fork`; to hand a side task to a [subagent](https://code.claude.com/docs/en/sub-agents.md) that reports back into this conversation, use `/subtask` |
| `/btw [question]` | Ask a [side question](https://code.claude.com/docs/en/interactive-mode.md#side-questions-with-%2Fbtw) about the current session without adding to the conversation |
| `/buddy` | From December 15 through January 3 UTC, hatch or pick a [virtual pet](https://code.claude.com/docs/en/buddy) that sits beside the message box. Requires a Pro, Max, or Ultra plan. In the terminal, use Claude Code v2.1.347 or later and [fullscreen mode](https://code.claude.com/docs/en/fullscreen.md) |
| `/bug [report]` | Report a bug or share your conversation. You choose how much session history to include and confirm on a consent screen before anything is sent. When you're signed in to Anthropic on a first-party connection, the report goes to Anthropic; on a third-party provider, or without Anthropic credentials, Claude Code writes the report to a [local archive under `~/.claude/feedback-bundles/`](https://code.claude.com/docs/en/data-usage#telemetry-services) that you forward yourself. In the [VS Code extension](https://code.claude.com/docs/en/vs-code.md#use-the-prompt-box), `/bug` opens the extension's own feedback dialog instead; requires Claude Code v2.1.229 or later. When you run it while Claude is responding, Claude Code opens the dialog immediately. Before v2.1.232, Claude Code queued the command until the turn finished. Alias: `/share`. Before v2.1.212, `/bug` and `/share` were aliases of `/feedback` |
| `/cd <path>` | Move this session to a new working directory, keeping the conversation. Type a partial path to see matching directory suggestions; press `Tab` to accept one. For what Claude Code applies from the new directory as soon as you move, and how `/cd` differs from `/add-dir`, see [Move the session to another directory](https://code.claude.com/docs/en/permissions.md#move-the-session-to-another-directory) |
| `/changelog` | Browse and search the release notes for each version. Requires Claude Code v2.1.345 or later. Alias: `/release-notes` |
| `/chrome` | Configure [Claude in Chrome](https://code.claude.com/docs/en/chrome.md) settings |
| `/claude-api [migrate\|upgrade\|api-version\|managed-agents-onboard\|managed-agents-secure\|prompt-audit\|harness-audit\|cost-optimize\|latency-optimize\|build-eval\|hillclimb\|preserved-thinking-migration]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Load [Claude API](https://platform.claude.com/docs/en/api/overview) and [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview) reference material for your project's language. For what each subcommand does and the version it requires, see [Work on Claude API projects](https://code.claude.com/docs/en/skills.md#work-on-claude-api-projects) |
| `/claude-approvals [what to change or explain]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Edit, explain, or tune a [Claude Approvals](https://code.claude.com/docs/en/approvals.md) policy file or classifier. Requires Claude Code v2.1.331 or later and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) |
| `/claude-in-chrome [task]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Have Claude carry out a task in your browser, such as testing a page, filling a form, or reading console logs, through [Claude in Chrome](https://code.claude.com/docs/en/chrome.md). Available when Chrome integration is enabled for the session, for example with `claude --chrome`, or when Claude Code can offer to [install the extension](https://code.claude.com/docs/en/chrome.md#install-the-extension-when-claude-asks) |
| `/clear [name]` | Start a new conversation with empty context. Pass a name to label the previous conversation in the `/resume` picker. To free up context while continuing the same conversation, use `/compact` instead. Resume the previous conversation with `/resume`, or, in the same Claude Code process, restore it from [the rewind menu's previous-session entry](https://code.claude.com/docs/en/checkpointing.md#rewind-past-a-cleared-conversation). Aliases: `/reset`, `/new` |
| `/code-review [low\|medium\|high\|xhigh\|max\|ultra] [--fix] [--comment] [--include-nits] [--include-pre-existing] [--max-findings n\|all\|default] [pr#\|branch\|path]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Review the current diff, or a PR number, branch, or path you pass, for correctness bugs. Pass `--fix` to have Claude apply the findings, `--comment` to post them on the GitHub PR or GitLab merge request, or `ultra` to run a deep [cloud review](https://code.claude.com/docs/en/ultrareview.md). See [Review locally with `/code-review`](https://code.claude.com/docs/en/code-review-local) for the effort levels, the `--post` flag, version requirements, targeting, and how it relates to `/simplify`. Alias: `/review` |
| `/color [color\|default]` | Set the prompt bar color for the current session. Available colors: `red`, `blue`, `green`, `yellow`, `purple`, `orange`, `pink`, `cyan`. Use `default` to reset, or run with no argument to pick a random color. When [Remote Control](https://code.claude.com/docs/en/remote-control.md) is connected, the color syncs to claude.ai/code. Also available in non-interactive mode (`-p`) |
| `/compact [instructions]` | Free up context by summarizing the conversation so far. Optionally pass focus instructions for the summary. See [how compaction handles rules, skills, and memory files](https://code.claude.com/docs/en/context-window.md#what-survives-compaction) |
| `/config [key=value ...]` | Open the [Settings](https://code.claude.com/docs/en/settings.md) interface to adjust preferences. Pass `key=value` pairs to set a setting directly, for example `/config verbose=true`, `/config theme=dark`, or `/config model=sonnet`. That form also works in non-interactive mode (`-p`) and from the Claude mobile app via [Remote Control](https://code.claude.com/docs/en/remote-control.md). It can't turn on a setting that needs your confirmation in the panel, such as [`autoContinueAtUsageLimit`](https://code.claude.com/docs/en/interactive-mode#turn-automatic-continue-off). Run `/config --help` to list the keys it accepts. Alias: `/settings` |
| `/context [all]` | Visualize current context usage as a colored grid. Shows optimization suggestions for context-heavy tools, memory bloat, and capacity warnings. When the conversation exceeds the context window, the output includes a [warning](https://code.claude.com/docs/en/errors.md#context-exceeds-the-token-limit) showing how far over the limit you are and which command frees space. In [fullscreen mode](https://code.claude.com/docs/en/fullscreen.md), `/context` collapses the per-item breakdown to keep the grid visible. Pass `all` to expand it |
| `/copy [N]` | Copy the last assistant response to clipboard. Pass a number `N` to copy the Nth-latest response: `/copy 2` copies the second-to-last. When code blocks or blockquotes are present, shows an interactive picker to select individual blocks or the full response. Press `w` in the picker to write the selection to a file instead of the clipboard, which is useful over SSH |
| `/cost` | Alias for `/usage` |
| `/dataviz [request]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Design guidance for charts, graphs, and dashboards. Claude picks the chart form for the data, assigns color by role, validates the palette for colorblind safety and contrast with a bundled script, and applies mark, interaction, and accessibility rules. Uses a brand-neutral placeholder palette that you replace with your own |
| `/debug [description]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Enable debug logging for the current session and troubleshoot issues by reading the session debug log. Debug logging is off by default unless you started with `claude --debug`, so running `/debug` mid-session starts capturing logs from that point forward. Optionally describe the issue to focus the analysis |
| `/deep-research <question>` | **[Workflow](https://code.claude.com/docs/en/workflows.md#bundled-workflows).** Fan out web searches on a question, fetch and cross-check sources, and synthesize a cited report |
| `/design [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Draft UI mockups, screen flows, landing pages, or posters as artboards on one canvas, published as a Claude Design [artifact](https://code.claude.com/docs/en/artifacts.md#draft-a-design-canvas), for example `/design a settings screen for a mobile banking app`. You edit the artboards in a desktop browser, and your edits save automatically. You can export each artboard as PNG or PDF. Requires Claude Code v2.1.265 or later, a session where [artifacts are available](https://code.claude.com/docs/en/artifacts.md#availability), and an account where the [Design template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template); if your organization has turned that template off, `/design` doesn't draft designs. Available on the Anthropic API. On Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, and Claude Platform on AWS, artifacts aren't available, so the command is unavailable there |
| `/design consent`, `/design revoke`, `/design-login` | Removed in v2.1.349, because standalone Claude Design at claude.ai/design has closed. [`/design-sync`](https://code.claude.com/docs/en/artifacts#move-a-design-system-from-standalone-claude-design) no longer needs them. On earlier versions, run `/design-login` if `/design-sync` asks for it |
| `/design-sync [hint]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Publish your repo's React design system to claude.ai as a [Design System artifact](https://code.claude.com/docs/en/artifacts.md#sync-a-design-system-from-your-repository). Optionally name the design system, for example `/design-sync Acme DS`. Publishing an artifact requires Claude Code v2.1.329 or later and a session that [meets the requirements](https://code.claude.com/docs/en/artifacts.md#design-sync-requirements). Otherwise, the sync stops. The command is unavailable on [third-party providers](https://code.claude.com/docs/en/third-party-integrations.md) and through a [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway#availability-and-limitations) |
| `/desktop` | Continue the current session in the Claude Code Desktop app. See the [`/desktop` requirements](https://code.claude.com/docs/en/desktop#coming-from-the-cli) for supported platforms, sign-ins, and their minimum versions. Alias: `/app` |
| `/diff` | Review the changes in your working tree, including the edits Claude has made so far. See [Review changes with /diff](https://code.claude.com/docs/en/interactive-mode.md#review-changes-with-%2Fdiff) |
| `/doctor [prompt-audit [path]]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Run a setup checkup that diagnoses installation, settings, extension, and `CLAUDE.md` problems and proposes fixes that Claude applies after you confirm. For what the checkup covers, or to audit your instructions with `prompt-audit` instead, see [Check your setup with `/doctor`](https://code.claude.com/docs/en/skills#check-your-setup-with-/doctor). The `prompt-audit` subcommand requires Claude Code v2.1.283 or later. Alias: `/checkup` |
| `/effort [level\|auto\|status\|ultracode [on\|off]]` | Set the [effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level): `low` to `xhigh`, `max`, or `auto`; `status` prints it. `ultracode` or `ultracode on` turns [ultracode](https://code.claude.com/docs/en/workflows.md#let-claude-decide-with-ultracode) on for the session, and `ultracode off` turns it off; the [`ultracode`](https://code.claude.com/docs/en/settings-reference#ultracode) key persists. `max` is session-only. The `on` and `off` arguments require Claude Code v2.1.284 or later. If you run `/effort` while Claude is working, see [when the new level starts](https://code.claude.com/docs/en/model-config.md#when-a-new-effort-level-starts). Works in `-p` on v2.1.205 or later |
| `/eval-builder [question]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** [Test `/code-review`](https://code.claude.com/docs/en/eval-builder) on your repository's past bugs and tune `REVIEW.md` from the results, or [test a Claude Approvals custom classifier](https://code.claude.com/docs/en/eval-builder.md#test-a-claude-approvals-classifier). Requires a Claude subscription sign-in, Claude Code v2.1.346 or later, and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching) |
| `/exit` | Exit the CLI. In an attached [background session](https://code.claude.com/docs/en/agent-view.md#attach-to-a-session), this detaches and the session keeps running. Alias: `/quit` |
| `/export [filename]` | Export the current conversation as plain text. With a filename, writes directly to that file, and on v2.1.327 or later refuses one that already exists. Without, opens a dialog to copy to clipboard or save to a file |
| `/fast [on\|off]` | Toggle [fast mode](https://code.claude.com/docs/en/fast-mode.md) on or off, including [while Claude is working](https://code.claude.com/docs/en/fast-mode.md#toggle-fast-mode-while-claude-is-working). Availability in non-interactive mode with `-p` is limited; see [Toggle fast mode](https://code.claude.com/docs/en/fast-mode.md#toggle-fast-mode) |
| `/feedback [report]` | Send product feedback about Claude Code. Opens the same dialog as [`/bug`](#all-commands), with the same consent step, sending rules, and mid-turn behavior. For feedback drafts that Claude saved earlier, see [SendFeedback tool behavior](https://code.claude.com/docs/en/tools-reference.md#sendfeedback-tool-behavior) |
| `/fewer-permission-prompts` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Scan your transcripts for common read-only Bash and MCP tool calls, then add a prioritized allowlist to project `.claude/settings.json` to reduce permission prompts |
| `/focus` | Toggle the focus view, which shows only your last prompt, a one-line tool-call summary with edit diffstats, and the final response. In the terminal, `/focus` requires [fullscreen rendering](https://code.claude.com/docs/en/fullscreen.md) and stays in effect across sessions; set [`viewMode`](https://code.claude.com/docs/en/settings-reference#viewmode) in settings to override it. From a Remote Control client, `/focus` [lasts for the current session only](https://code.claude.com/docs/en/remote-control.md#limitations) and requires Claude Code v2.1.281 or later |
| `/fork [prompt]` | [Copy the current conversation](https://code.claude.com/docs/en/agent-view.md#copy-the-session-with-%2Ffork) into a new background session and keep working here. Pass a prompt and the copy starts working on it immediately; without one it waits in agent view for its first prompt. Except when the copy [edits in place](https://code.claude.com/docs/en/agent-view.md#how-file-edits-are-isolated), Claude Code instructs it to create a worktree of its own before making code changes; the isolation instruction requires Claude Code v2.1.221 or later. To hand a side task to a subagent whose result comes back into this conversation, use `/subtask`; to switch into a copy yourself, use `/branch`. When [agent view is turned off](https://code.claude.com/docs/en/agent-view.md#turn-off-agent-view), `/fork` starts a [forked subagent](https://code.claude.com/docs/en/sub-agents.md#fork-the-current-conversation) instead |
| `/goal [condition\|clear]` | Set a [goal](https://code.claude.com/docs/en/goal.md): Claude keeps working across turns until the condition is met or the goal [clears for another reason](https://code.claude.com/docs/en/goal.md#how-evaluation-works). With no argument, shows the current or most recently met goal. `clear`, `stop`, `off`, `reset`, `none`, or `cancel` removes an active goal early |
| `/heapdump` | Write a JavaScript heap snapshot and a memory breakdown to `~/Desktop`, or your home directory on Linux without a Desktop folder, for diagnosing high memory usage. Attach only the `-diagnostics.json` file when reporting a memory issue; the `.heapsnapshot` contains your full conversation and credentials, so don't share it. [Hidden from the command menu](#how-the-command-menu-matches-what-you-type); type it in full. See [what to do with the output](https://code.claude.com/docs/en/troubleshooting.md#high-cpu-or-memory-usage) |
| `/help` | Show help and available commands |
| `/hooks` | View [hook](https://code.claude.com/docs/en/hooks.md#the-%2Fhooks-menu) configurations |
| `/ide` | Manage IDE integrations and show status |
| `/import [codex\|gemini\|cursor] [--dry-run] [--yes]` | Bring configuration from OpenAI Codex, Google Gemini CLI, or Cursor on your machine into Claude Code, including instruction files, MCP servers, commands, subagents, and skills. In [non-interactive mode](https://code.claude.com/docs/en/headless.md) with `-p`, `/import` lists what it found and gives you the command that confirms the import. Add `--dry-run` to preview without writing anything, or `--yes` to skip the interactive picker. Not available on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry, or Claude Platform on AWS, or through a [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway#availability-and-limitations). Also unavailable when you turn off [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching). Importing from Cursor requires v2.1.265 or later |
| `/init` | Initialize project with a `CLAUDE.md` guide. Set `CLAUDE_CODE_NEW_INIT=1` for an interactive flow that also walks through skills, hooks, and personal memory files. If `/init` finds OpenAI Codex or Google Gemini CLI configuration, it offers to carry it over with `/import` |
| `/insights` | Generate an HTML report analyzing your recent sessions on this machine: which projects you work in, how you use Claude Code, where things go wrong, and features to try. Not available in [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md). See [Analyze your usage patterns](https://code.claude.com/docs/en/costs.md#analyze-your-usage-patterns) for the report location, retention, and cost |
| `/install-github-app` | Install the Claude GitHub App for a repository, with an optional step to set up [GitHub Actions](https://code.claude.com/docs/en/github-actions.md) workflows and secrets. Walks you through selecting a repo and configuring the integration. Works only with github.com repositories. When your repository's git remote is on gitlab.com or bitbucket.org, the command prints a notice and exits instead of starting setup. To run Claude Code from GitLab pipelines, see [GitLab CI/CD](https://code.claude.com/docs/en/gitlab-ci-cd.md) |
| `/install-slack-app` | Install the Claude Slack app. Opens a browser to complete the OAuth flow |
| `/keybindings` | Open your [keyboard shortcuts](https://code.claude.com/docs/en/keybindings.md) file |
| `/list-agents` | List the subagents, [agent team](https://code.claude.com/docs/en/agent-teams.md) teammates, and other Claude Code sessions Claude can message, with the name to use for each. See [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging.md). Also available as `/peers`. Teammate rows and the first line showing this session's own name require v2.1.239 or later. Available only in sessions where [cross-session messaging is enabled](https://code.claude.com/docs/en/cross-session-messaging.md#availability) |
| `/login` | Sign in to your Anthropic account |
| `/logout` | Sign out from your Anthropic account |
| `/loop [interval] [prompt]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Run a prompt repeatedly while the session stays open. Omit the interval and Claude [self-paces between iterations](https://code.claude.com/docs/en/scheduled-tasks.md#let-claude-choose-the-interval). Omit the prompt and Claude runs the [built-in maintenance prompt](https://code.claude.com/docs/en/scheduled-tasks.md#run-the-built-in-maintenance-prompt) or your [`loop.md`](https://code.claude.com/docs/en/scheduled-tasks#customize-the-default-prompt-with-loop-md). Example: `/loop 5m check if the deploy finished`. See [Run prompts on a schedule](https://code.claude.com/docs/en/scheduled-tasks.md). Alias: `/proactive` |
| `/mcp [(reconnect\|enable\|disable) (<server>\|all)]` | Manage MCP server connections and OAuth authentication. Run with no argument to open the interactive list, or pass `reconnect`, `enable`, or `disable` with a server name or `all` to change connection state without opening it. `reconnect all` [retries every server that failed or needs authentication](https://code.claude.com/docs/en/mcp.md#retry-failed-servers-yourself). In non-interactive mode (`-p`), `/mcp` with no argument prints a text summary of server status |
| `/memory` | Edit `CLAUDE.md` files, enable or disable [auto memory](https://code.claude.com/docs/en/memory.md#auto-memory), and view auto memory entries |
| `/mobile` | Show QR code to download the Claude mobile app. Aliases: `/ios`, `/android` |
| `/model [model]` | Switch the AI model and save it as your default for new sessions. For models that support it, use left/right arrows to [adjust effort level](https://code.claude.com/docs/en/model-config.md#adjust-effort-level). With no argument, opens a picker; press `s` on a row to switch for the current session only. See [when the new model starts](https://code.claude.com/docs/en/interactive-mode.md#when-claude-code-sends-what-you-queued). Before v2.1.242, it could wait. With `-p`, pass a model argument, which isn't saved as your default; requires v2.1.205 or later |
| `/motion [brief]` | **[Skill](https://code.claude.com/docs/en/skills.md#bundled-skills).** Make a new animation from your brief as a [Claude Motion](https://support.claude.com/en/articles/17454997-get-started-with-claude-motion) artifact, for example `/motion an explainer of how our deploy pipeline works`. Available in local sessions in the [Desktop app](https://code.claude.com/docs/en/desktop.md) and in Anthropic-hosted [cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web.md), not in the terminal or IDE extensions. Requires Claude Code v2.1.323 or later and a Team or Enterprise account where the [Motion template is available](https://code.claude.com/docs/en/artifacts.md#start-from-a-slides-design-or-docs-template) |
| `/notifications` | List this session's notifications, such as an expiring login or an MCP server that needs sign-in. Rolling out gradually, so check whether your `/` menu lists it. Requires Claude Code v2.1.348 or later |
| `/output-style [style]` | List [output styles](https://code.claude.com/docs/en/output-styles.md) or switch to one, for example `/output-style concise`. See [Change your output style](https://code.claude.com/docs/en/output-styles.md#change-your-output-style). Requires Claude Code v2.1.269 or later |
| `/passes` | Share a free week of Claude Code with friends. Only visible if your account is eligible |
| `/permissions` | Manage allow, ask, and deny rules for tool permissions. Opens an interactive dialog where you can view rules by scope, add or remove rules, manage working directories, and review [recent auto mode denials](https://code.claude.com/docs/en/auto-mode-config.md#review-denials). You can also view and edit [auto mode classifier rules](https://code.claude.com/docs/en/auto-mode-config.md#edit-rules-from-permissions) from the dialog's **Auto mode** tab. In the desktop app, edit your [settings files](https://code.claude.com/docs/en/auto-mode-config.md#where-the-classifier-reads-configuration) instead. Alias: `/allowed-tools` |
| `/plan [open\|description]` | Have Claude write a plan before it starts the work, in [plan mode](https://code.claude.com/docs/en/permission-modes.md#analyze-before-you-edit-with-plan-mode) or [a sidebar](https://code.claude.com/docs/en/permission-modes.md#plan-in-a-sidebar). Pass an optional description to start with that task, for example `/plan fix the auth bug`. To open the session's plan in the sidebar or your editor, run `/plan open` in a local terminal session. When `/plan open` uses your editor, Claude Code also turns on plan mode |
| `/plugin [subcommand]` | Manage Claude Code [plugins](https://code.claude.com/docs/en/plugins/overview.md). Run with no argument to open the plugin menu, or pass a subcommand such as `list`, `install`, `enable`, or `disable` to act directly. Claude Code can activate a plugin during the install; the [install summary](https://code.claude.com/docs/en/plugins/install.md#install-a-plugin) tells you whether it did or whether to run `/reload-plugins` |
| `/plugin-authoring` | Load the reference Claude works from to [write a mod](https://code.claude.com/docs/en/plugins/mods/create.md#ask-claude-for-a-mod). Claude can load it on its own when you ask for a mod. This is a skill from a [built-in plugin](https://code.claude.com/docs/en/plugins/mods/overview.md#mods-built-into-claude-code), which you can turn off in `/plugin`. Requires Claude Code v2.1.287 or later |
| `/powerup` | Discover Claude Code features through quick interactive lessons with animated demos |
| `/pr-comments [PR]` | Removed in v2.1.91. Ask Claude directly to view pull request comments instead. On earlier versions, fetches and displays comments from a GitHub pull request; automatically detects the PR for the current branch, or pass a PR URL or number. Requires the `gh` CLI |
| `/privacy-settings` | View and update your privacy settings or get a link to them on claude.ai. Only available for Pro, Max, and Ultra plan subscribers |
| `/project [id\|address\|clear] [--save]` | Set the claude.ai Project for this session's usage reports. Requires Claude Code v2.1.345 or later and [feature-flag fetching](https://code.claude.com/docs/en/env-vars.md#features-that-need-feature-flag-fetching). Available on Enterprise plans, depending on your organization's [data and compliance setup](https://support.claude.com/en/articles/18251257-track-spend-by-cost-code-with-project-tags). See [Set the claude.ai Project for a session](https://code.claude.com/docs/en/settings-reference.md#set-the-claude-ai-project-for-a-session) |
| `/radio` | Open Claude FM lo-fi radio in your browser. Prints the stream URL when no browser is available |
| `/rate-limit-options` | Show ways to keep working when a claude.ai usage limit blocks a request: wait and [continue automatically when the limit resets](https://code.claude.com/docs/en/interactive-mode.md#wait-for-a-usage-limit-to-reset), add [usage credits](https://code.claude.com/docs/en/costs.md#add-usage-credits-to-your-subscription), or upgrade your plan. Claude Code can also open this menu on its own when you hit a limit at your

[The verbatim page text stops here, 39947 of 61517 characters in; re-fetching this URL returns the same split. What follows is a model-extracted summary, for your request, of the remaining 21570 characters.]
The page you provided doesn't document `/export`. I found no entry for it, so I can't tell you its file format, whether it takes a filename argument, its exact wording, or whether it's available in the VS Code extension.

The table is also incomplete. It begins partway through an entry and covers only roughly `/reload-plugins` through `/workflows`. `/export` would fall alphabetically in the earlier part of the table, which isn't included.

To get the answer, you could:
- Check the full command reference at https://code.claude.com/docs/en/commands (the table this excerpt came from).
- Run `/help` in the Claude Code terminal to see the commands available in your version.
- Provide the missing section of the page, and I'll pull out the details you asked for.
</fetched-web-content>
```

</details>

<details>
<summary>Tool call 4 · WebFetch: https://code.claude.com/docs/en/vs-code-settings · 18:28:26</summary>

**url:** `https://code.claude.com/docs/en/vs-code-settings`

**prompt:**

```text
Quote exactly: (a) any text about the prompt box's command menu and whether /export or other slash commands are listed there; (b) the section "Continue a chat panel conversation in the CLI" (exact command and wording); (c) the "VS Code extension vs. Claude Code CLI" section wording about shared history or CLI-only features; (d) any mention of /export or of compaction and exports.
```

</details>

<details>
<summary>Output of tool call 4 · 18:28:26</summary>

````text
Fetched https://code.claude.com/docs/en/vs-code-settings (HTTP 200 OK, text/markdown, 34538 characters).
<fetched-web-content>
---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://code.claude.com/docs/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://code.claude.com/docs/llms.txt
> Use this file to discover all available pages before exploring further.

# VS Code extension settings and shortcuts

> Reference for Claude Code VS Code extension settings, commands, and shortcuts, plus using the CLI with VS Code and uninstalling.

This page covers the settings, commands, and keyboard shortcuts for the [VS Code extension](https://code.claude.com/docs/en/vs-code.md), and how to use it with the Claude Code CLI. To open the extension's settings, press `Cmd+,` (Mac) or `Ctrl+,` (Windows/Linux) in VS Code and search for "Claude Code".

Permission rules, hooks, and environment variables are [Claude Code settings](https://code.claude.com/docs/en/settings.md) that the extension shares with the CLI. Set them in `~/.claude/settings.json`, [share them with your team](https://code.claude.com/docs/en/settings.md#share-settings-with-your-team), or set them for an organization with [managed settings](https://code.claude.com/docs/en/managed-settings.md).

## Change common settings

You can change the VS Code extension's design, location, and font, and what it sends or suggests.

### Turn the New Look setting on or off

The **New Look** setting changes the design of the [chat panel](https://code.claude.com/docs/en/vs-code-guide.md#use-the-chat-panel) and the [sessions list](https://code.claude.com/docs/en/vs-code-guide.md#resume-past-conversations). It's on by default if you first installed the VS Code extension at version 2.1.339 or later in an up-to-date VS Code desktop app.

To check which design a window shows, type `/` in the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box). If you see a **Turn off new look** entry, that window has New Look on.

To turn the setting on or off, follow these steps with version 2.1.333 or later of the VS Code extension:

**1. Open the New Look setting**

Open the [**New Look** setting](vscode://settings/claudeCode.newLook), or search VS Code's settings for `claudeCode.newLook`. Then select the **User** tab.

**2. Turn the setting on or off**

Check or uncheck the box. Before v2.1.335, select **On** (`true`) or **Off** (`false`) from the setting's dropdown.

**3. Reload the window**

Run **Developer: Reload Window** from the Command Palette in each open window. The chat panel and the sessions list then show the design you chose. If you checked the box and the design doesn't change, update VS Code and the extension, then reload again.

#### Controls that depend on the New Look setting

The following table shows common tasks whose controls differ with the **New Look** setting on and off:

| Task | Setting on | Setting off |
| :- | :- | :- |
| Open past conversations from a conversation's editor tab | **Session history** button | **Session history** button, or the [sessions list](https://code.claude.com/docs/en/vs-code-guide.md#resume-past-conversations) if the button is missing |
| Compact the conversation from the [context indicator](https://code.claude.com/docs/en/vs-code-guide.md#prompt-box-indicators) | Click the indicator, then click **Compact** | Click the indicator |
| Add a session to a [group](https://code.claude.com/docs/en/vs-code-guide.md#organize-sessions-into-groups) from the session's right-click menu | **Move to Group...** | **Add to group** or **New group from session** |
| Configure a plugin from its row in [`/plugins`](https://code.claude.com/docs/en/plugins/install#manage-plugins-in-vs-code) | **More actions > Configure options** | Gear icon |
| Uninstall a plugin from its row in `/plugins` | **More actions > Uninstall** | Trash icon |

### Choose where the chat panel opens

To choose where the chat panel opens, run one of these commands from the Command Palette:

* **Claude Code: Open in Side Bar**: keep it visible while you work
* **Claude Code: Open in New Tab**: open a new conversation as a tab beside your files

Claude Code then opens in that place by default.

When a conversation's tab opens in a new editor group, the VS Code extension locks that group, so files you open go to another group. To stop the extension from locking new groups, turn off the [`lockEditorGroups` setting](#appearance-settings). Groups that are already locked stay locked until you unlock them.

### Change the chat panel's font

To change the chat panel's font, search VS Code's settings for `chat font`. The chat font settings also style VS Code's built-in chat.

The following table shows what each font setting changes:

| Setting | Applies to |
| - | - |
| [`chat.fontSize`](vscode://settings/chat.fontSize) | Size of the conversation text and the prompt box, in pixels. Code blocks and tool output scale with it. Requires VS Code 1.104 or later |
| [`chat.fontFamily`](vscode://settings/chat.fontFamily) | Font of the conversation text and the prompt box. Requires VS Code 1.104 or later |
| [`chat.editor.fontSize`](vscode://settings/chat.editor.fontSize) | Size of diffs, in pixels. With the [**New Look** setting](#turn-the-new-look-on-or-off) on, a size you set here also applies to code blocks and tool output. Requires Claude Code v2.1.300 or later |
| [`chat.editor.fontFamily`](vscode://settings/chat.editor.fontFamily) | Font of code blocks and tool output |

### Keep selections in excluded or gitignored files out of your messages

By default, the VS Code extension adds the text you select to your message in the chat panel. For these files, it adds at most the file's path, not the selected text:

* Files inside your workspace that match your `files.exclude` or `search.exclude` settings
* Files git ignores, as long as VS Code's `search.useIgnoreFiles` setting and the extension's [`respectGitIgnore` setting](#extension-settings) are both on, which is the default

This filter covers the chat panel only. When you run the [Claude Code CLI](#run-cli-in-vs-code) in VS Code's integrated terminal, Claude can receive text you select in these files. To keep a file's contents from Claude there, add a [`Read` deny rule](https://code.claude.com/docs/en/permissions#read-and-edit).

### Use or turn off suggested prompts

After Claude replies, the chat panel can show a suggested next prompt as gray italic text in the empty prompt box. Each suggestion uses a [short background request](https://code.claude.com/docs/en/interactive-mode.md#prompt-suggestions) that counts toward your plan's usage limits or API costs.

To use a suggestion, press `Tab`, then send it. To turn suggestions off for new and reopened sessions, uncheck the [`promptSuggestions` setting](#appearance-settings). The setting requires Claude Code v2.1.326 or later.

## VS Code extension settings

To change a Claude Code extension setting, search VS Code's settings for its full name. Each full name starts with `claudeCode.`, as in `claudeCode.useTerminal`. The **Minimum version** columns on this page refer to the extension's version.

### Permission and context settings

These settings control when Claude asks for approval and how it works with your editor's files:

| Setting | Default | Description | Minimum version |
| :- | :- | :- | :- |
| `initialPermissionMode` | - | The [permission mode new conversations start in](https://code.claude.com/docs/en/permission-modes.md#switch-permission-modes): `default`, `plan`, `acceptEdits`, or `bypassPermissions`, which needs `allowDangerouslySkipPermissions` on. The `default` value and its alias `manual` select **Manual** mode | - |
| `allowDangerouslySkipPermissions` | `false` | Adds Bypass permissions to the mode selector. Use it only in sandboxes with no internet access. | - |
| `attachOpenFile` | `true` | Add the path of the file that is open in the editor to your messages. When off, the path is added only along with text you select | v2.1.271 |
| `attachSelection` | `true` | Add the text you select in the editor to your messages and show it in the prompt box. When off, you can still [add a selection as an @-mention](https://code.claude.com/docs/en/vs-code-guide.md#add-context-to-a-prompt) | v2.1.300 |
| `respectGitIgnore` | `true` | Exclude files that match `.gitignore` patterns from @-mention suggestions for workspace-relative paths and from [selection context in the chat panel](#selected-text-from-excluded-or-ignored-files) | - |
| `autosave` | `true` | Auto-save files before the Read, Edit, and Write tools run | - |
| `showFixActions` | `true` | Show **Fix with Claude Code** on editor errors, warnings, and failed tests. Selecting it puts a fix request in the prompt box | v2.1.331 |

On v2.1.225 or later, VS Code reads `initialPermissionMode` from your user settings and ignores workspace values. In a WSL, SSH, or dev container window, set it in VS Code's remote settings.

### Appearance settings

These settings control where Claude opens and what the chat panel shows:

| Setting | Default | Description | Minimum version |
| :- | :- | :- | :- |
| `newLook` | [Varies by install](#turn-the-new-look-on-or-off) | Switch the design of the chat panel and the sessions list. Requires a window reload | v2.1.333 |
| `useTerminal` | `false` | Launch Claude in terminal mode instead of the chat panel | - |
| `preferredLocation` | `panel` | Where Claude opens: `sidebar` or `panel` (editor tab) | - |
| `lockEditorGroups` | `true` | [Lock the editor groups Claude starts for its tabs](#choose-where-claude-lives), so files you open while a Claude tab is focused go to another group | v2.1.274 |
| `openSessionsInActiveGroup` | `false` | When no editor group has Claude tabs, use the active group for tabs you open from the sessions list | v2.1.335 |
| `focusView` | `false` | Hide tool calls, tool results, and thinking behind expandable rows. On v2.1.225 or later, Claude's latest to-do list stays visible | v2.1.221 |
| `scrollToBottomOnSend` | `true` | Scroll the conversation to the bottom when you send a message. When off, the conversation stays where you left it | v2.1.275 |
| `pinPrompt` | `true` | Keep your message pinned at the top while you scroll through Claude's reply | v2.1.330 |
| `showMessageTimestamps` | `true` | Show when each message was sent. With the [**New Look** setting](#turn-the-new-look-on-or-off) on, most timestamps appear on hover | v2.1.284 |
| `promptSuggestions` | `true` | Show a [suggested next prompt](#use-or-turn-off-suggested-prompts) in the prompt box after Claude replies | v2.1.326 |
| `contextUsageThreshold` | `50` | Show the context indicator when context usage exceeds this percentage | v2.1.330 |
| `spinnerVerbs` | `{"mode": "append", "verbs": []}` | Set the verbs the conversation spinner rotates through while a turn runs, with the same `mode` and `verbs` fields as the CLI's [`spinnerVerbs`](https://code.claude.com/docs/en/settings-reference#spinnerverbs). | - |
| `hideOnboarding` | `false` | Hide the onboarding checklist (graduation cap icon) | - |

### Keyboard and session settings

These settings control keyboard shortcuts, notifications, and what happens to idle or interrupted sessions:

| Setting | Default | Description | Minimum version |
| :- | :- | :- | :- |
| `useCtrlEnterToSend` | `false` | Use Ctrl/Cmd+Enter instead of Enter to send prompts | - |
| `escapeStopsClaude` | `true` | Stop Claude mid-turn with `Esc`. When off, click **Stop** instead. `Esc` still closes menus and declines permission requests and questions | v2.1.330 |
| `enableNewConversationShortcut` | `false` | Enable Cmd/Ctrl+N to start a new conversation | - |
| `enableReopenClosedSessionShortcut` | `true` | Use Cmd/Ctrl+Shift+T to [reopen the most recently closed Claude session tab](#vs-code-commands-and-shortcuts). | - |
| `archiveInactiveSessions` | `14` | [Archive a session automatically](https://code.claude.com/docs/en/vs-code-guide.md#archive-or-restore-a-session) after this many days without activity: `1`, `2`, `7`, or `14`. Set `0` to turn it off | v2.1.265 |
| `continueAfterReload` | `true` | After a window reload, Claude [continues the step that was interrupted](https://code.claude.com/docs/en/vs-code-guide.md#continue-conversations-after-a-reload) in the restored session | v2.1.274 |
| `systemNotifications` | `false` | Get a notification from your operating system when Claude finishes or needs your answer while you're in another window. Requires the [**New Look** setting](#turn-the-new-look-on-or-off) to be on | v2.1.354 |

### Startup settings

These settings control how the VS Code extension starts Claude Code:

| Setting | Default | Description |
| :- | :- | :- |
| `environmentVariables` | `[]` | Set environment variables for chat panel sessions, as a list of objects with `name` and `value` fields |
| `usePythonEnvironment` | `true` | Activate the workspace's Python environment when running Claude. Requires the Python extension. |
| `disableLoginPrompt` | `false` | Skip authentication prompts (for third-party provider setups) |
| `claudeProcessWrapper` | - | Executable used to launch the Claude process. The bundled binary path is passed as the first argument when present. Set this to a separately installed `claude` binary if the extension build doesn't include one for your platform. |

If you set the [`CLAUDE_CONFIG_DIR`](https://code.claude.com/docs/en/env-vars) variable in the `environmentVariables` setting, use an absolute path. The extension doesn't expand `~` and ignores a relative value.

#### Run your own Claude Code binary

To run your own `claude` binary in the chat panel when the VS Code extension bundles one, set `claudeProcessWrapper` to a binary from Claude Code v2.1.339 or later. Setting it also changes other behavior. For example, conversations can start in a different [permission mode](https://code.claude.com/docs/en/permission-modes.md#switch-permission-modes), and [terminal and tab access](https://code.claude.com/docs/en/vs-code-troubleshooting.md#troubleshoot-access-to-your-terminal-and-tabs) is unavailable.

An earlier binary reads the bundled binary path as a prompt and can fail with `unknown option` errors. To use an earlier binary on macOS or Linux, set `claudeProcessWrapper` to an executable shell script that drops its first argument and passes the rest to that binary.

## Use the prompt box's command menu

To run a command or change how Claude Code is set up, type `/` in the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box) and select an entry from the command menu. Entries with a terminal icon open in VS Code's integrated terminal.

This table lists some of the entries that let you customize Claude Code, with the VS Code extension version each requires:

| Entry | What you can do | Minimum version |
| :- | :- | :- |
| **Slash commands** | Browse, filter, and run commands such as `/usage` or [`/remote-control`](https://code.claude.com/docs/en/remote-control) | v2.1.257 |
| `/skills` | Change a [skill's visibility](https://code.claude.com/docs/en/skills.md#override-skill-visibility-from-settings) | v2.1.280 |
| **Instructions** | Open or create the [CLAUDE.md files](https://code.claude.com/docs/en/memory.md#claude-md-files) Claude reads | v2.1.274 |
| **Memory** | Turn [auto memory](https://code.claude.com/docs/en/memory.md#auto-memory) on or off. While it's on, read, edit, or delete saved memories | v2.1.274, or v2.1.275 to read, edit, or delete |
| **Output styles** | Pick an [output style](https://code.claude.com/docs/en/output-styles.md) or build a custom one | v2.1.257, or v2.1.261 to build |
| **Permissions** | View the session's Allow, Ask, and Deny [permission rules](https://code.claude.com/docs/en/permissions.md). Add or remove rules in your user, project, or local settings. You can't edit rules from other sources, such as managed settings or approvals made for this session only | v2.1.269 |
| **Hooks** | View the session's [hooks](https://code.claude.com/docs/en/hooks.md) by event. Add, edit, or remove hooks saved in your user, project, and local settings files. You can't edit hooks from other sources, such as managed settings or plugins | v2.1.269 |
| **Sandbox** | See whether Claude's Bash commands run [sandboxed](https://code.claude.com/docs/en/sandboxing.md), switch the sandbox mode, and add [excluded commands](https://code.claude.com/docs/en/settings-reference.md#sandbox-excludedcommands) | v2.1.280 |
| **Enable Remote Control for all sessions** | [Connect sessions to Remote Control automatically](https://code.claude.com/docs/en/remote-control.md#enable-remote-control-for-all-sessions). The change also applies to sessions already open in VS Code, and turning it off disconnects them | v2.1.203, or v2.1.261 for sessions in your other VS Code windows |

## VS Code commands and shortcuts

These tables list common commands, their keyboard shortcuts, and the VS Code extension version each requires. To run most commands by name, open the Command Palette with `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux), then type "Claude Code". If a shortcut requires Claude to be focused, run the **Focus Input** command from the editor to move focus to the [prompt box](https://code.claude.com/docs/en/vs-code-guide.md#use-the-prompt-box) before you press the shortcut.

### Commands to open and navigate Claude Code

These commands open Claude Code, move your focus, or change the view:

| Command | Shortcut | Description | Minimum version |
| :- | :- | :- | :- |
| Focus Input | `Cmd+Esc` (Mac) / `Alt+Y` (Windows) / `Ctrl+Esc` (Linux) | Toggle focus between editor and Claude | - |
| Open in New Tab | `Cmd+Shift+Esc` (Mac) / `Shift+Alt+Y` (Windows) / `Ctrl+Shift+Esc` (Linux) | Open a new conversation as an editor tab | - |
| Open in New Window | - | Open a new conversation in a separate window | - |
| Open in Side Bar | - | Open Claude in the sidebar. To prefill a new conversation on Claude Code v2.1.330 or later, bind a key to `claude-vscode.sidebar.open` with `"args": { "prompt": "Review this file" }` | - |
| Open in Terminal | - | Open Claude in [terminal mode](#switch-to-terminal-mode) | - |
| Focus Last Message | - | Move keyboard focus to the chat panel's newest message or a waiting permission prompt | v2.1.268 |
| Go to Previous Prompt, Go to Next Prompt | `Cmd+Option+Up`, `Cmd+Option+Down` (Mac) / `Ctrl+Alt+Up`, `Ctrl+Alt+Down` (Windows/Linux) | Scroll the conversation to your previous or next prompt. The shortcuts require Claude to be focused. Requires Claude Code v2.1.339 or later with the [**New Look** setting](#turn-the-new-look-on-or-off) on | v2.1.339 |
| Toggle Focus View | `Ctrl+Option+F` (Mac) / `Ctrl+Alt+F` (Windows/Linux) | Hide or show tool activity in the conversation. The shortcut requires a visible chat panel | v2.1.221 |

On Windows, `Alt+Y` and `Shift+Alt+Y` require extension version 2.1.335 or later. If your VS Code window on Windows is connected to WSL, an SSH host, or a dev container, use `Alt+Y` and `Shift+Alt+Y` there too.

### Commands for prompts and edits

These commands add to your prompt or act on Claude's edits:

| Command | Shortcut | Description | Minimum version |
| :- | :- | :- | :- |
| Insert @-Mention Reference | `Option+K` (Mac) / `Alt+K` (Windows/Linux) | Insert a reference to the current file and selection (requires editor to be focused) | - |
| Add Cell to Chat | - | Add a notebook cell, its text output or error, and an @-mention of the notebook to the prompt box | v2.1.331 |
| Resolve Merge Conflicts | - | Put a conflict-resolution request in the prompt box. Click this command's button in a conflicted file's **Editor Toolbar** or on Source Control's **Merge Changes** | v2.1.331 |
| `claude-vscode.toggleDictation` | `Cmd+D` (Mac) / `Ctrl+D` (Windows/Linux) | Start or stop [voice dictation](https://code.claude.com/docs/en/voice-dictation.md). The shortcut requires Claude to be focused. This command isn't in the Command Palette | - |
| Accept Change at Cursor | - | Accept the change at the cursor while [reviewing a proposed edit](https://code.claude.com/docs/en/vs-code-guide.md#review-a-proposed-edit) one change at a time | v2.1.275 |
| Reject Change at Cursor | - | Revert the change at the cursor while reviewing a proposed edit one change at a time | v2.1.275 |
| Review Session Changes | - | Open a read-only diff tab of the files Claude edited in this session. The tab omits some files, such as those changed only by shell commands. Not available in [terminal mode](#switch-to-terminal-mode). Requires Claude Code v2.1.334 or later | v2.1.334 |

### Commands for sessions, logs, and sign-out

These commands manage your sessions and the VS Code extension:

| Command | Shortcut | Description | Minimum version |
| :- | :- | :- | :- |
| New Session | `Cmd+N` (Mac) / `Ctrl+N` (Windows/Linux) | Start a new conversation. Requires Claude to be focused and `enableNewConversationShortcut` set to `true` | - |
| Reopen Closed Session | `Cmd+Shift+T` (Mac) / `Ctrl+Shift+T` (Windows/Linux) | Reopen the Claude session tab you last closed. If the last tab you closed was a file, the shortcut reopens that file | - |
| Next Session, Previous Session | - | Switch to the session below or above the current session in [Session history](https://code.claude.com/docs/en/vs-code-guide.md#resume-past-conversations). Requires Claude Code v2.1.339 or later with the [**New Look** setting](#turn-the-new-look-on-or-off) on | v2.1.339 |
| Rename Session Tab | - | Rename the session in the active Claude tab | v2.1.257 |
| Add Session Tab to Group | - | Add the session in the active Claude tab to a [session group](https://code.claude.com/docs/en/vs-code-guide.md#organize-sessions-into-groups) you pick or create | v2.1.257 |
| Mark Session as Unread | - | Mark the session in the active Claude tab as unread in the sessions list | v2.1.257 |
| Show Logs | - | View extension debug logs | - |
| Logout | - | Sign out of your Anthropic account | - |

## Use a screen reader

The chat panel works with screen readers without any setup, on VS Code extension version 2.1.236 or later. For the terminal interface, turn on the Claude Code CLI's separate [screen reader mode](https://code.claude.com/docs/en/accessibility.md).

Your screen reader announces these events in the chat panel:

* **Replies**: each reply once it's complete, with code blocks summarized as a line count
* **Requests**: permission prompts, questions from Claude, and plans ready for your review
* **Status changes**: for example, when Claude starts working, is ready for input, or queues your message
* **Errors and consent prompts**: errors in the conversation, the [usage-credits consent prompt](https://code.claude.com/docs/en/model-config.md#fable-and-usage-credits), and the [flagged-request prompt](https://code.claude.com/docs/en/model-config.md#ask-before-switching)

### Move through a conversation with a screen reader

You can move through the conversation in these ways:

* **Jump between turns**: use heading navigation. Each prompt and its reply has a hidden heading labeled with the prompt that started it.
* **Read at your own pace**: press `Tab` until focus reaches the conversation.
* **Go to the newest message or a waiting permission prompt**: run **Claude Code: Focus Last Message** from the Command Palette.

### Use the keyboard to change where an approval is saved

Some permission prompt options save your approval, and the option's label says where, such as "all projects" or "this session". To change that from the keyboard, focus the option and press the `Left` or `Right` arrow key. Requires Claude Code v2.1.268 or later.

## Connect the Claude Code CLI, scripts, and links to VS Code

You can connect the Claude Code CLI to VS Code or open a conversation from a script or link.

### VS Code extension vs. Claude Code CLI

Claude Code also comes as a command-line interface (CLI) that you run in a terminal. The VS Code extension and the CLI share your conversation history and [Claude Code settings](https://code.claude.com/docs/en/settings.md), so you can start a task in one and continue it in the other.

Some [commands](https://code.claude.com/docs/en/commands.md) and the [`!` shell shortcut](https://code.claude.com/docs/en/interactive-mode#shell-mode-with-prefix) are available only in the CLI. To use them, [run the CLI in VS Code's terminal](#run-cli-in-vs-code).

### Run the Claude Code CLI with VS Code

The VS Code extension's copy of Claude Code is for the chat panel and doesn't add the `claude` command to your terminal. To run `claude` in any terminal, including VS Code's, install the [standalone CLI](https://code.claude.com/docs/en/setup.md). If your shell still can't find the command, [verify your PATH](https://code.claude.com/docs/en/troubleshoot-install.md#verify-your-path).

When the CLI is connected to the extension, diffs open in the editor and Claude can read VS Code's errors and warnings. How you connect depends on the terminal:

* **VS Code's integrated terminal**: with the extension installed, open the terminal with `` Ctrl+` ``, and run `claude`. The CLI connects automatically.
* **An external terminal**: run `claude` in the folder that's open in VS Code, type `/ide`, and select VS Code.

If you type `/ide` and see `No available IDEs detected`, check that the extension is installed and that the folder where you ran `claude` is open in VS Code.

#### Continue a chat panel conversation in the CLI

To continue a [chat panel](https://code.claude.com/docs/en/vs-code-guide.md#use-the-chat-panel) conversation in the CLI, run `claude --resume` in the folder where you started the conversation, then select the conversation.

#### Switch to terminal mode

You can have the [Claude icon](https://code.claude.com/docs/en/vs-code.md#get-started) in the editor open the CLI instead of the chat panel. To set this up, open the [**Use Terminal** setting](vscode://settings/claudeCode.useTerminal), or search VS Code's settings for `claudeCode.useTerminal`, and check the box. Requires the [standalone CLI](https://code.claude.com/docs/en/setup.md).

### How the Claude Code CLI connects to VS Code

The CLI connects to VS Code through a local [MCP](https://code.claude.com/docs/en/mcp.md) server named `ide`, which the VS Code extension runs. You don't configure it, so it's hidden from `/mcp`. To review it, see [what the CLI sends](#editor-context-the-cli-sends) and [how the connection is secured](#ide-server-connection-security). If your organization allowlists MCP tools with a [`PreToolUse` hook](https://code.claude.com/docs/en/hooks#pretooluse), account for [this server's tools](#ide-server-tools) in the hook.

#### Editor context the CLI sends

While the CLI is connected, it sends your editor selection and the active file's path with each prompt. The CLI's transcript shows `⧉ Selected N lines from <file>` when a selection is included. You can limit what it sends:

* **All files**: turn off both the [**Attach Selection** and **Attach Open File** settings](https://code.claude.com/docs/en/vs-code-guide.md#keep-your-selection-and-open-file-out-of-your-messages).
* **Sensitive files**: to exclude a sensitive file such as `.env`, add a [`Read` deny rule](https://code.claude.com/docs/en/permissions#read-and-edit) for its path. A matching deny rule prevents both the selected text and the open-file notice for that file from reaching Claude.

#### Connection security for the IDE MCP server

**Transport and authentication.** The server binds to `127.0.0.1` on a random port in the range 10000–65535, and the port is not configurable. The transport and the auth token work as follows:

* **Transport**: unencrypted `ws://`. Because the socket is loopback-only, any process that could capture the traffic can also read the token from the lock file, so TLS would not add protection.
* **Auth token**: each extension activation generates a fresh random auth token and writes it to a lock file at `~/.claude/ide/<port>.lock`. The CLI must present the token as the `X-Claude-Code-Ide-Authorization` header to connect.
* **Lock file permissions**: on macOS and Linux, the lock file has `0600` permissions, so only the user running VS Code can read it. If you start VS Code with `CLAUDE_CONFIG_DIR` in its environment, the lock file is written to `$CLAUDE_CONFIG_DIR/ide/` instead.

#### Tools on the IDE MCP server

**Tools exposed to the model.** Only two of the server's tools are visible to the model. The CLI filters out the rest before the tool list reaches Claude.

| Tool name (as seen by hooks) | What it does | Read-only |
| - | - | - |
| `mcp__ide__getDiagnostics` | Returns language-server diagnostics: the errors and warnings in VS Code's Problems panel. Optionally scoped to one file. | Yes |
| `mcp__ide__executeCode` | Runs Python code in the active Jupyter notebook's kernel. You [confirm each run](#confirm-notebook-cell-runs). | No |

The `mcp__ide__executeCode` tool needs an active notebook, a Python kernel, and the Jupyter extension, `ms-toolsai.jupyter`.

#### Match the VS Code diagnostics tools in hooks and permission rules

Claude reads VS Code's errors and warnings with a different tool in the CLI and in the chat panel. To cover both in a hook or permission rule, name `mcp__ide__getDiagnostics` for the CLI and `mcp__claude-vscode__getDiagnostics` for the chat panel. The chat panel's tool requires Claude Code v2.1.285 or later.

This `~/.claude/settings.json` example blocks both diagnostics tools with [deny rules](https://code.claude.com/docs/en/permissions.md#mcp):

```json theme={null}
{
  "permissions": {
    "deny": [
      "mcp__ide__getDiagnostics",
      "mcp__claude-vscode__getDiagnostics"
    ]
  }
}
```

#### Confirm Jupyter notebook cell runs

**Jupyter execution always asks first.** `mcp__ide__executeCode` can't run anything silently. Each call goes through these steps:

1. The code appears as a new cell at the end of the active notebook.
2. A Quick Pick menu asks you to select **Execute** or **Cancel**. If you cancel or press `Esc`, nothing runs.

The Quick Pick confirmation is separate from `PreToolUse` hooks. An allowlist entry for `mcp__ide__executeCode` lets Claude *propose* running a cell; the Quick Pick inside VS Code is what lets it *actually* run.

### Open a Claude Code tab from other tools

To open a Claude Code tab from a shell alias or script, open the URL `vscode://anthropic.claude-code/open`. The tab opens in the focused VS Code window, and VS Code starts first if it isn't running.

These commands open the URL from your shell:

> [tab] macOS
>
> ```bash theme={null}
> open "vscode://anthropic.claude-code/open"
> ```

> [tab] Linux
>
> ```bash theme={null}
> xdg-open "vscode://anthropic.claude-code/open"
> ```

> [tab] Windows PowerShell
>
> ```powershell theme={null}
> Start-Process "vscode://anthropic.claude-code/open"
> ```

> [tab] Windows CMD
>
> ```cmd theme={null}
> start "" "vscode://anthropic.claude-code/open"
> ```

The URL takes two optional query parameters:

| Parameter | Description |
| - | - |
| `prompt` | Text to pre-fill in the prompt box. Must be URL-encoded. The prompt is pre-filled but not submitted automatically. |
| `session` | [ID of a session](https://code.claude.com/docs/en/headless.md#continue-conversations) to resume, from the folder open in VS Code. If the session isn't found, a fresh conversation starts. |

For example, this URL opens a tab with "review my changes" in the prompt box:

```text theme={null}
vscode://anthropic.claude-code/open?prompt=review%20my%20changes
```

### Share a plugin install link

To send someone straight to installing a specific [plugin](https://code.claude.com/docs/en/plugins/overview.md), give them the VS Code extension's `install-plugin` URL. Opening it launches or focuses VS Code, opens the chat panel, and opens the plugins dialog on that plugin's scope choice. Nothing installs until the person picks a scope. If the plugin's marketplace isn't configured in their Claude Code yet, the dialog first asks them to add it.

This example links to the `code-review` plugin in Anthropic's official marketplace. Replace the `plugin` and `marketplace` values with your plugin's:

```text theme={null}
vscode://anthropic.claude-code/install-plugin?plugin=code-review&marketplace=anthropics/claude-plugins-official
```

The `install-plugin` URL takes these query parameters:

| Parameter | Description |
| - | - |
| `plugin` | The plugin's name as its marketplace lists it. Required. |
| `marketplace` | The marketplace's [source](https://code.claude.com/docs/en/plugins/install.md#add-a-marketplace): a GitHub `owner/repo`, an `https://` URL, or a git SSH address such as `git@github.com:owner/repo.git`. Defaults to `anthropics/claude-plugins-official` when omitted. |

If a link fails with `Invalid plugin installation URL`, check that you set the `marketplace` parameter to the marketplace's source, because the marketplace's name isn't accepted. To pin a marketplace outside the `anthropics` GitHub organization to a branch or tag, add `%23` and the branch or tag name to the end of the `marketplace` value.

On GitHub, put the URL in a code block, because [the link renders as plain text](https://code.claude.com/docs/en/deep-links.md#the-link-renders-as-plain-text-instead-of-being-clickable) there.

## Disable or uninstall the VS Code extension

To turn the Claude Code extension off or remove it, open VS Code's Extensions view, select **Claude Code**, and choose an action:

* **Disable**: turn the extension off and keep it installed. To turn it off for the current workspace, select **Disable (Workspace)** from the **Disable** button's dropdown.
* **Uninstall**: remove the extension. Afterward, you can [remove the data it leaves](https://code.claude.com/docs/en/vs-code-troubleshooting.md#remove-leftover-data) and [keep the Claude Code CLI from reinstalling it](https://code.claude.com/docs/en/vs-code-troubleshooting.md#an-uninstalled-extension-comes-back).

## Related resources

* [CLI reference](https://code.claude.com/docs/en/cli-reference.md): commands and flags for `claude`
* [Launch sessions from links](https://code.claude.com/docs/en/deep-links.md): open a terminal session from a `claude-cli://` link

</fetched-web-content>
````

</details>

### Helper · 29 December 2026, 18:28:32 IST

**Summary:** The docs answer (1) and (3) directly. (2) is not documented either way, and (4) is not documented.

**(1) /export.** The commands page, in its table, says: "Export the current conversation as plain text. With a filename, writes directly to that file, and on v2.1.327 or later refuses one that already exists. Without, opens a dialog to copy to clipboard or save to a file." The sessions page adds that `/export` "produces a rendered transcript for a person to read." So the format is plain text, and yes, it accepts an optional filename. The sessions page also says: "Pass a filename to skip the menu and write directly to that file."

**(2) VS Code.** Not documented. None of the VS Code pages I read names /export, either as available or as CLI-only.
- The VS Code settings page says: "Some [commands](...) and the `!` shell shortcut are available only in the CLI." It does not say which commands.
- It describes the prompt box's command menu, where you type `/`. That menu has a "Slash commands" entry described as "Browse, filter, and run commands such as `/usage` or `/remote-control`." It does not mention /export.
- The commands page says "Availability depends on your platform, plan, and environment," but gives no VS Code status for /export.

**(3) Resuming a VS Code conversation in the CLI.** Yes. The VS Code settings page, under "Continue a chat panel conversation in the CLI," says: "To continue a chat panel conversation in the CLI, run `claude --resume` in the folder where you started the conversation, then select the conversation." The sessions page says that "The VS Code extension shares the CLI's conversation history." I did not read the VS Code guide's "Resume past conversations" section, so there may be more detail there.

**(4) Export after compaction.** Not documented. The sessions page covers compaction only for resuming: a resumed compacted session "continues with the last compaction's summary, the messages that compaction left unsummarized, and every message since." It says nothing about whether /export includes pre-compaction messages or a summary.

**URLs read:**
- https://code.claude.com/docs/en/commands (the /export row is in the readable part; the page was truncated later)
- https://code.claude.com/docs/en/vs-code
- https://code.claude.com/docs/en/sessions
- https://code.claude.com/docs/en/vs-code-settings (fetched to answer (2) and (3); not in your list)
