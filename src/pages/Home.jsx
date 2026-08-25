import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta.js'
import './Home.css'

export default function Home() {
  usePageMeta(
    'Lex Finance BPO',
    'Soluções financeiras e de gestão para escritórios de advocacia.'
  )

  return (
    <div className="home-wrap">
      <div className="home-card glass-strong">
        <div className="home-logo">Lex <em>Finance</em> BPO</div>
        <p>Ferramentas de gestão financeira para escritórios de advocacia.</p>
        <Link to="/drefinanceiro" className="btn btn-lime btn-lg">Ver Planilha de DRE Jurídico</Link>
      </div>
    </div>
  )
}
