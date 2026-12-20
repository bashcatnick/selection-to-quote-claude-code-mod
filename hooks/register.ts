import type { EngineInterface, Register } from 'claude-code'

function separatorAfter(draft: string): string {
  if (draft.trim() === '') return ''
  if (draft.endsWith('\n\n')) return '---\n\n'
  if (draft.endsWith('\n')) return '\n---\n\n'
  return '\n\n---\n\n'
}

function quote(text: string): string {
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(line => '> ' + line)
    .join('\n')
}

async function addQuote($: EngineInterface): Promise<void> {
  const selection = await $.ui.selection()
  if (selection === undefined || selection.text.trim() === '') {
    $.ui.toast('Select some text, then press Ctrl+Shift+A.')
    return
  }
  const draft = await $.prompt.read()
  const isBlank = draft.text.trim() === ''
  const text = separatorAfter(draft.text) + quote(selection.text) + '\n\n'
  const filled = await $.prompt.fill({ text, mode: isBlank ? 'replace' : 'append' })
  if (!filled.isFilled) {
    $.ui.toast(
      filled.refusal === 'dialog' ? 'Close the dialog, then quote again.' : 'Could not add the quote.',
    )
  }
}

export const register: Register = on => {
  on('ui.key', { component: 'Prompt', key: 'a', ctrl: true, shift: true }, $ => {
    void addQuote($)
    return {}
  })
}
