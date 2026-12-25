# pi-ask-tool reference

[Back to the README](https://github.com/elfenomenokim/pi-ask-tool/blob/main/README.md) · [한국어](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/ko/reference.md)

## Parameters of `ask`

The model fills these in; you do not type them.

| Parameter | Type | Purpose |
|---|---|---|
| `question` | string, required | The question shown to you |
| `options` | 2 to 6 strings, optional | Choices for a selection |
| `kind` | `select`, `confirm` or `input`, optional | Dialog to open. Without it: a list when there are options, otherwise a text box |

`select` without options opens a text box. `confirm` ignores `options`. One option or more than six is rejected before any dialog opens, and the model sees the error.

## What the agent gets back

| What happened | Text |
|---|---|
| You picked or typed | `answer: <value>` |
| You answered yes or no | `answer: true` or `answer: false` |
| You pressed Escape on a yes/no question | `answer: false` (Pi reports it the same way as "no") |
| You pressed Escape on a list or text box | `cancelled` |
| The run was aborted while the dialog was open | `cancelled` |
| No screen (`ctx.hasUI` is false) | `no one to ask; proceed with your best judgment and say which assumption you made` |

Several `ask` calls in one turn open one after another.

## Install without npm

```sh
git clone https://github.com/elfenomenokim/pi-ask-tool
mkdir -p ~/.pi/agent/extensions/ask-tool
cp pi-ask-tool/index.ts ~/.pi/agent/extensions/ask-tool/index.ts
```

Pi provides `typebox` to the copied file. Do not keep both the copy and the npm package: both register `ask`.

## Without Pi

To see what each call returns, with canned answers and no model:

```console
$ git clone https://github.com/elfenomenokim/pi-ask-tool && cd pi-ask-tool && npm install
$ node docs/demo/ask.mjs
answer: codex
answer: false
answer: pi-ask-tool 0.1.0
no one to ask; proceed with your best judgment and say which assumption you made
cancelled
```

## Other ask tools

Checked 2026-12-26.

| | What it offers | Choose it when |
|---|---|---|
| This extension | one question, Pi's standard dialogs, one short file | you want the smallest tool, or you drive Pi over RPC |
| [pi-ask-user](https://www.npmjs.com/package/pi-ask-user) | search, multiple selection, freeform answers, timeout, a skill that makes the agent ask more | you want a richer dialog and firmer asking |
| [rpiv-ask-user-question](https://www.npmjs.com/package/@juicesharp/rpiv-ask-user-question) | up to four questions at once with descriptions and notes | decisions come in groups |
| Pi's `question.ts` and `questionnaire.ts` examples | ship with Pi, draw their own screen | you want a starting point to change; their custom screen is not shown over RPC |

## Limits

- It runs only inside Pi.
- A selection holds 2 to 6 options.
- No timeout and no default answer.
- Tested on 2026-12-26 on macOS with Pi 1.12.0 and Node.js 22.24.0, in the terminal and over RPC, with a scripted stand-in model. Whether a given model calls the tool when asked in plain words was not tested.
