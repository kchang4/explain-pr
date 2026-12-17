# Explain a PR

Open a pull request with no background. See what changes for one concrete case, why Jira asks for it, and how the code gets there. Select a step or highlight text to ask Claude a follow-up.

![Fictional payment retry walkthrough with a selected step and inline unit-test badge](preview.png)

## Install

Use Node.js 22.12 or newer and a signed-in Claude Code CLI supporting `--restricted` and streaming JSON. No npm packages are required. The host assistant needs read access to the PR, source and Jira ticket. A Jira export also works.

Clone into the skills folder for your assistant. For Claude Code, run

```sh
git clone https://github.com/kchang4/explain-pr.git ~/.claude/skills/explain-pr
```

For Codex, use `~/.codex/skills/explain-pr` as the destination. In a new session, type `/explain-pr <PR URL>` in Claude Code or `$explain-pr <PR URL>` in Codex.

## Try the viewer

From the repository folder, run `node serve.mjs example.json` and open the complete link printed in your terminal. Select **Check for a receipt** to filter the edits. Open **payments.ts** to scroll through the full file. Numbers beside the summaries follow line order within the current filter. The workflow cards show execution order. Choose **Return an existing receipt** to see the diff and highlight both affected workflow steps. Use **All changes** to explore from the code side. Select **4 unit tests** beside **pay()** to inspect individual cases. The right-side badge is green when direct unit tests are present in the PR, yellow for zero, and gray when unknown. Only new or modified functions have badges. Badges count distinct direct unit tests added or changed in the PR. All edits to the same function share one count. A zero applies only to this diff. Unknown means the evidence was incomplete. Highlight a line, right-click **Ask Claude**, then ask “What if both requests arrive together?” Highlight another phrase to continue. Run `claude auth login` if prompted, then click Retry. Stop the server with Ctrl+C.

The host assistant builds the lesson from Jira and the diff. The viewer reads that JSON and keeps one Claude Code process per server. Every tab on the same link shares that session. Reloading clears the visible transcript. Restarting Claude loses the conversation.

Keep the loopback URL private. Open **Ask Claude** to chat. Dock the panel left, right or bottom. Minimize it to keep reading without ending the session. The first question sends the lesson, including notes and diffs, to Claude. Full file snapshots stay in the viewer unless you select their text for a question. Later turns send the selection and question on the same stream. Normal Claude usage limits and charges apply. Chat has no repository tools. Keep confidential data out unless approved for Claude. Delete temporary lessons when finished.

Run `node --test session.test.mjs` to check Jira gating, local access controls and conversation continuity with a simulated child process.

## Syntax highlighting

The viewer opens in dark mode. Use the Dark and Light buttons at the top to switch themes without losing your place. The browser remembers the choice for that viewer origin. Source files, diffs and unit-test excerpts follow the selected GitHub theme. The viewer bundles [Highlight.js](https://github.com/highlightjs/highlight.js) 11.11.1, its common languages, Lua grammar and GitHub theme from @highlightjs/cdn-assets under the [BSD 3-Clause license](vendor/LICENSE). Highlighting runs locally. Unsupported languages and files over 1.5 million characters use plain text.
