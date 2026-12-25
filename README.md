<div align="center">

<img src="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/logo.svg" width="96" height="96" alt="pi-ask-tool logo">

# pi-ask-tool

**Let your Pi agent ask you instead of guessing.**

[한국어](https://github.com/elfenomenokim/pi-ask-tool/blob/main/README.ko.md) · [Install](#install) · [First use](#first-use) · [Reference](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/reference.md)

[![npm](https://img.shields.io/npm/v/pi-ask-tool?label=npm)](https://www.npmjs.com/package/pi-ask-tool)
[![tests](https://github.com/elfenomenokim/pi-ask-tool/actions/workflows/tests.yml/badge.svg)](https://github.com/elfenomenokim/pi-ask-tool/actions/workflows/tests.yml)
[![license](https://img.shields.io/github/license/elfenomenokim/pi-ask-tool)](https://github.com/elfenomenokim/pi-ask-tool/blob/main/LICENSE)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/diagrams/flow.dark.png">
    <img src="https://raw.githubusercontent.com/elfenomenokim/pi-ask-tool/main/docs/diagrams/flow.light.png" width="560" alt="The agent needs a decision in the middle of its task. You pick one of 2 to 6 choices, answer yes or no, or type; the answer goes back to the agent as text. Without a screen the agent is told to decide and say what it assumed.">
  </picture>
</p>

A coding agent in the middle of a task can reach a choice only you can make. [Pi](https://pi.dev) has the dialog boxes for this, but no tool turned on that the agent can call. This small extension adds one, called `ask`.

Use it to:

- pick between two to six options the agent lays out, such as which database to use
- answer yes or no before the agent goes one way or the other
- type something only you know, such as a release name

## Why use it

- **The answer goes straight back.** The agent gets `answer: postgres` and carries on with the same task.
- **It does not hang without a screen.** In `pi -p` or a background worker, the agent is told to decide and say what it assumed.
- **It works in Pi's terminal and RPC modes,** because it uses Pi's standard dialogs.
- **You can read all of it.** It is one short file, [`index.ts`](https://github.com/elfenomenokim/pi-ask-tool/blob/main/index.ts).

For several questions at once, multiple selection or longer option descriptions, [another extension fits better](https://github.com/elfenomenokim/pi-ask-tool/blob/main/docs/reference.md#other-ask-tools).

## Install

You need [Pi](https://pi.dev) and Node.js 22.18 or newer.

```sh
pi install npm:pi-ask-tool
```

## First use

1. Start `pi` in any folder. If this is your first time, run `/login` to connect a model.
2. Type: `Use the ask tool to ask me whether to continue, yes or no.`
3. A list opens under the message. Move with the arrow keys and press Enter.
4. The tool line shows `answer: yes` or `answer: no`, and the agent goes on from there.

The model decides when to call `ask` on its own. It is told to use it only for a choice the task cannot settle, so most tasks will not show a dialog. To get one, say "ask me before you decide".

## Before you use it

- It asks a question. It is not a permission gate: the agent can run commands without calling it.
- A dialog waits until you answer. There is no time limit and no default.
- Pressing Escape on a yes/no question counts as **no**. On a list or a text box it returns `cancelled`.
- To remove it: `pi remove npm:pi-ask-tool`.

[Changelog](https://github.com/elfenomenokim/pi-ask-tool/blob/main/CHANGELOG.md) · [Contributing](https://github.com/elfenomenokim/pi-ask-tool/blob/main/CONTRIBUTING.md) · [Security](https://github.com/elfenomenokim/pi-ask-tool/blob/main/SECURITY.md) · [Report a problem](https://github.com/elfenomenokim/pi-ask-tool/issues/new/choose)

---

If it stopped your agent guessing wrong, a [star](https://github.com/elfenomenokim/pi-ask-tool) helps other Pi users find it.

[MIT License](https://github.com/elfenomenokim/pi-ask-tool/blob/main/LICENSE)
