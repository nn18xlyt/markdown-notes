import { useState, useMemo } from 'react'
import type { Note } from '../types'

export function useSearch(notes: Note[]) {
  const [query, setQuery] = useState('')

  const filteredNotes = useMemo(() => {
    if (!query.trim()) {
      return notes
    }
    const lowerQuery = query.toLowerCase()
    return notes.filter(note => 
      note.title.toLowerCase().includes(lowerQuery) ||
      note.content.toLowerCase().includes(lowerQuery)
    )
  }, [notes, query])

  return {
    query,
    setQuery,
    filteredNotes,
  }
}
