export default function Eyebrow({ tone, children }) {
  return (
    <div className={tone ? `eyebrow ${tone}` : 'eyebrow'}>
      <span className="dot"></span> {children}
    </div>
  )
}
