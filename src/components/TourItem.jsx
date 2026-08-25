export default function TourItem({ num, title, children, shot, reverse }) {
  return (
    <div className={reverse ? 'tour-item rev' : 'tour-item'}>
      <div className="tour-text">
        <div className="tour-num">{num}</div>
        <h3>{title}</h3>
        <p>{children}</p>
      </div>
      {shot}
    </div>
  )
}
