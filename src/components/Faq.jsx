import { useState, useRef } from 'react'

function FaqItem({ q, a, isOpen, onToggle }) {
  const innerRef = useRef(null)

  return (
    <div className={isOpen ? 'faq-item glass open' : 'faq-item glass'}>
      <button className="faq-q" type="button" aria-expanded={isOpen} onClick={onToggle}>
        {q}
        <span className="faq-chevron">▾</span>
      </button>
      <div className="faq-a" style={{ maxHeight: isOpen ? innerRef.current?.scrollHeight : 0 }}>
        <div className="faq-a-inner" ref={innerRef}>{a}</div>
      </div>
    </div>
  )
}

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <FaqItem
          key={i}
          q={item.q}
          a={item.a}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  )
}
