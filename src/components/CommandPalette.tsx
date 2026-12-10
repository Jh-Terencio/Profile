import { useEffect, useMemo, useRef, useState } from 'react'

export interface Command {
  id: string
  label: string
  group: string
  keywords?: string
  run: () => void
}

const normalize = (s: string) =>
  s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Paleta de comandos no estilo do VS Code: Ctrl+K (ou ⌘K) abre, setas escolhem,
// Enter executa e Esc fecha. No celular, abre pelo botão "Ir para…".
interface PaletteProps {
  open: boolean
  onClose: () => void
  commands: Command[]
  placeholder: string
  label: string
  empty: string
  closeLabel: string
  closeText: string
}

export function CommandPalette({ open, ...props }: PaletteProps) {
  // Montar a cada abertura zera a busca e a seleção sem efeitos extras
  return open ? <PaletteDialog {...props} /> : null
}

function PaletteDialog({ onClose, commands, placeholder, label, empty, closeLabel, closeText }: Omit<PaletteProps, 'open'>) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return commands
    return commands.filter((c) => normalize(`${c.label} ${c.keywords ?? ''}`).includes(q))
  }, [commands, query])

  // Foca a busca ao abrir e devolve o foco para onde estava ao fechar
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    inputRef.current?.focus()
    return () => previous?.focus({ preventScroll: true })
  }, [])

  const run = (c?: Command) => {
    if (!c) return
    onClose()
    // Executa depois que a paleta fecha, para o foco ir para o destino certo
    setTimeout(c.run, 0)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => (i + 1) % Math.max(results.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(results[active])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'Tab') {
      // Mantém o foco dentro da paleta, alternando entre a busca e o botão de fechar
      e.preventDefault()
      const box = e.currentTarget as HTMLElement
      const input = box.querySelector('input')
      const close = box.querySelector<HTMLElement>('.palette-close')
      ;(document.activeElement === input ? close : input)?.focus()
    }
  }

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="palette-head">
          <input
            ref={inputRef}
            className="palette-input"
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            aria-autocomplete="list"
          />
          <button className="palette-close" onClick={onClose} aria-label={closeLabel}>
            {closeText}
          </button>
        </div>
        {results.length === 0 ? (
          <p className="palette-empty">{empty}</p>
        ) : (
          <ul id="palette-list" className="palette-list" role="listbox">
            {results.map((c, i) => (
              <li
                key={c.id}
                id={`cmd-${c.id}`}
                role="option"
                aria-selected={i === active}
                className="palette-item"
                onMouseMove={() => setActive(i)}
                onClick={() => run(c)}
              >
                <span>{c.label}</span>
                <span className="palette-group">{c.group}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
