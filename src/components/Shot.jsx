export default function Shot({ tab, src, alt, strong, loading = 'lazy' }) {
  return (
    <div className={strong ? 'shot glass-strong' : 'shot glass'}>
      <div className="shot-bar">
        <span></span><span></span><span></span>
        <span className="tab">{tab}</span>
      </div>
      <img src={src} alt={alt} loading={loading} />
    </div>
  )
}
