export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  )
}
