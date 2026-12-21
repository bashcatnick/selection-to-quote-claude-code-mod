# Selection to Quote

A Claude Code mod that adds the text you selected in Claude Code to the end of your draft, as a quote.

## Usage

1. Select text in Claude Code with the mouse.
2. Press **Ctrl+Shift+A**.

## Demo

https://github.com/user-attachments/assets/635621bb-662f-4536-81d8-84030e5707e5

## Limits

- It works only in Claude Code's fullscreen mode (`"tui": "fullscreen"` in settings). In other modes, Claude Code does not give the selection to mods.
- The terminal must send keys in the kitty key format. Herdr does. In a terminal that does not, Ctrl+Shift+A sends the same key as Ctrl+A, which moves the cursor to the start of the line, and no quote is added.
- Cmd keys do not work as the shortcut. Claude Code never passes a Cmd key to a mod.
- In a dialog, such as a permission prompt, no quote is added and a message is shown.

Tested with Claude Code v2.1.353 in tmux and in Herdr app v0.1.21.

## Installation

Load it with `--plugin-dir`, or in some other way.

## Development

The type files in `.claude-plugin/types/` are generated and are not in git. To get them, run `claude --plugin-dir .` in the repo folder, in an interactive session. Claude Code then writes the type files, and `tsconfig.json` starts to work. Print mode (`claude -p`) and `claude plugin validate` do not write them.
