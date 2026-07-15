// TypeScript notes utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-notes-token-123'

export interface NotesOptions {
  name: string
  category?: any // 'any' weakens typing (smell)
}

export function createNotes(opts: NotesOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
