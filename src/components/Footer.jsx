export default function Footer({ brand }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} {brand}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
