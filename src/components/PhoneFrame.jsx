export default function PhoneFrame({ children }) {
  return (
    <div className="phone-mockup">
      <div className="phone-body">
        <div className="phone-island"></div>
        <div className="phone-screen">{children}</div>
      </div>
    </div>
  )
}
