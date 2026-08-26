export default function MacbookFrame({ children }) {
  return (
    <div className="mac-mockup">
      <div className="mac-lid">
        <div className="mac-notch"></div>
        <div className="mac-screen">{children}</div>
      </div>
      <div className="mac-hinge"></div>
      <div className="mac-base"></div>
      <div className="mac-shadow"></div>
    </div>
  )
}
