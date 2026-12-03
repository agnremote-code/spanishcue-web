/** Questions buyers ask before paying, as native details (no client JS), in the dark pricing look. */
export default function PackFaq({ items }: { items: { question: string; answer: string }[] }) {
  return <section className="pack-list pack-faq" aria-labelledby="pack-faq-title">
    <h2 id="pack-faq-title">Preguntas antes de comprar</h2>
    {items.map(item => <details key={item.question}>
      <summary>{item.question}</summary>
      <p>{item.answer}</p>
    </details>)}
  </section>;
}
