import { useState } from 'react'
import { architecture, ui, type Lang } from '../data/resume'

type Selection = { kind: 'step'; index: number } | { kind: 'node'; id: string }

const byId = new Map(architecture.nodes.map((n) => [n.id, n]))
const edgeKey = (a: string, b: string) => [a, b].sort().join('|')

// Desenho da arquitetura no estilo planta: caixas em HTML (texto nítido em qualquer
// tamanho) sobre um SVG com as ligações. Escolher um passo acende o caminho que ele percorre.
export function ArchitectureDiagram({ lang }: { lang: Lang }) {
  const [sel, setSel] = useState<Selection>({ kind: 'step', index: 0 })

  const step = sel.kind === 'step' ? architecture.steps[sel.index] : undefined
  const node = sel.kind === 'node' ? byId.get(sel.id) : undefined

  const litNodes = new Set(step ? step.nodes : node ? [node.id] : [])
  const litEdges = new Set(
    step
      ? step.edges.map(([a, b]) => edgeKey(a, b))
      : node
        ? architecture.edges.filter((e) => e.includes(node.id)).map(([a, b]) => edgeKey(a, b))
        : [],
  )

  return (
    <figure className="blueprint" aria-label={ui.diagramLabel[lang]}>
      <div className="steps" role="group" aria-label={ui.howItWorks[lang]}>
        {architecture.steps.map((s, i) => (
          <button
            key={s.title.en}
            className="step"
            aria-pressed={sel.kind === 'step' && sel.index === i}
            onClick={() => setSel({ kind: 'step', index: i })}
          >
            <span className="step-n">{i + 1}</span>
            {s.title[lang]}
          </button>
        ))}
      </div>

      <div className="drawing">
        <svg className="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {architecture.edges.map(([a, b]) => {
            const from = byId.get(a)!
            const to = byId.get(b)!
            const lit = litEdges.has(edgeKey(a, b))
            // Ligações ortogonais, como num desenho técnico
            const midY = (from.y + to.y) / 2
            const d =
              from.y === to.y || from.x === to.x
                ? `M${from.x} ${from.y} L${to.x} ${to.y}`
                : `M${from.x} ${from.y} L${from.x} ${midY} L${to.x} ${midY} L${to.x} ${to.y}`
            return <path key={edgeKey(a, b)} d={d} className={lit ? 'wire lit' : 'wire'} vectorEffect="non-scaling-stroke" />
          })}
        </svg>

        {architecture.nodes.map((n) => (
          <button
            key={n.id}
            className={`node${litNodes.has(n.id) ? ' lit' : ''}`}
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            aria-pressed={sel.kind === 'node' && sel.id === n.id}
            onClick={() => setSel({ kind: 'node', id: n.id })}
          >
            {n.name[lang]}
          </button>
        ))}
      </div>

      <figcaption className="detail" aria-live="polite">
        {step && (
          <>
            <h4>
              <span className="step-n">{sel.kind === 'step' ? sel.index + 1 : ''}</span>
              {step.title[lang]}
            </h4>
            <p>{step.text[lang]}</p>
          </>
        )}
        {node && (
          <>
            <h4>{node.name[lang]}</h4>
            <p>{node.role[lang]}</p>
            {node.tech.length > 0 && <p className="detail-tech">{node.tech.join(', ')}</p>}
          </>
        )}
        <p className="detail-hint">{ui.diagramHint[lang]}</p>
      </figcaption>
    </figure>
  )
}
