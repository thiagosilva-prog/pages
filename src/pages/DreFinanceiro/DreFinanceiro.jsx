import usePageMeta from '../../hooks/usePageMeta.js'
import TopBanner from '../../components/TopBanner.jsx'
import Topbar from '../../components/Topbar.jsx'
import Footer from '../../components/Footer.jsx'
import Faq from '../../components/Faq.jsx'
import Bento from '../../components/Bento.jsx'
import BentoCell from '../../components/BentoCell.jsx'
import Shot from '../../components/Shot.jsx'
import MacbookFrame from '../../components/MacbookFrame.jsx'
import PhoneFrame from '../../components/PhoneFrame.jsx'
import TourItem from '../../components/TourItem.jsx'
import Glow from '../../components/Glow.jsx'
import Eyebrow from '../../components/Eyebrow.jsx'

const CHECKOUT_URL = 'https://lastlink.com/p/CA63EFF66/checkout-payment/'
const BRAND = 'Planilha DRE Jurídico'

const tourItems = [
  {
    num: 1,
    title: 'Configuração Personalizada e Descomplicada',
    text: 'Cadastre suas áreas de atuação (Trabalhista, Cível, Tributário, Família, etc.) e seus centros de custo em poucos cliques. Tudo preconfigurado, sem necessidade de mexer em fórmulas complexas.',
    tab: 'Configurações',
    src: '/dre-financeiro/config.jpg',
    alt: 'Print real da aba Configurações: cadastro dos centros de custo e categorias vinculadas aos grupos da DRE',
    reverse: false,
  },
  {
    num: 2,
    title: 'Lançamentos Práticos e Categorização Automatizada',
    text: 'Faça lançamentos diários rápidos. O sistema automatiza sinais positivos/negativos, direcionamento de impostos e vinculação de honorários de êxito, sucumbência ou recorrentes.',
    tab: 'Lançamentos',
    src: '/dre-financeiro/lancamentos.jpg',
    alt: 'Print real da aba Lançamentos: registro de entradas e saídas com categoria, centro de custo e valor',
    reverse: true,
  },
  {
    num: 3,
    title: 'DRE Gerencial Completo com EBITDA',
    text: 'Entenda a capacidade real de geração de caixa do seu escritório sem mascarar juros ou empréstimos. Acompanhe a Margem Bruta, Margem EBITDA e Margem Líquida em tempo real.',
    tab: 'DRE',
    src: '/dre-financeiro/dre.jpg',
    alt: 'Print real da aba DRE: Receita Bruta até Lucro Líquido, mês a mês, com EBITDA e margens calculadas automaticamente',
    reverse: false,
  },
  {
    num: 4,
    title: 'Dashboard de ROI por Área de Atuação',
    text: 'Descubra visualmente a representatividade percentual de gastos de cada departamento e identifique qual ramo do direito é o verdadeiro motor de lucro do seu negócio.',
    tab: 'Dashboard',
    src: '/dre-financeiro/dashboard.jpg',
    alt: 'Print real do Dashboard: representatividade dos centros de custo e evolução da margem EBITDA mês a mês',
    reverse: true,
  },
  {
    num: 5,
    title: 'Glossário Integrado em Linguagem Simples',
    text: 'Nunca usou DRE ou EBITDA? A própria planilha tem uma aba de glossário que explica cada termo financeiro em linguagem simples, direto onde você está trabalhando — sem precisar pesquisar ou fazer curso.',
    tab: 'Glossário',
    src: '/dre-financeiro/glossario.jpg',
    alt: 'Print real da aba Glossário: cada termo financeiro (DRE, EBITDA, Margem Bruta, etc.) explicado em linguagem simples',
    reverse: false,
  },
]

const faqItems = [
  {
    q: 'Preciso saber fórmulas avançadas de Excel para usar?',
    a: 'Não! A planilha foi desenvolvida para ser 100% intuitiva e sem fórmulas aparentes. Basta preencher os lançamentos e os relatórios/dashboards são gerados automaticamente.',
  },
  {
    q: 'Serve para advogados autônomos ou apenas escritórios grandes?',
    a: 'Serve para ambos. A planilha se adapta desde o advogado individual que quer organizar seus honorários até escritórios com múltiplos sócios, áreas de atuação e centros de custos.',
  },
  {
    q: 'Como recebo a planilha após a compra?',
    a: 'O acesso é imediato! Assim que o pagamento for aprovado, você receberá um e-mail com o link para acessar sua área de membro e baixar o arquivo, além das instruções de uso.',
  },
]

export default function DreFinanceiro() {
  usePageMeta(
    'Planilha de DRE Financeiro para Advogados',
    'Organize a gestão financeira do seu escritório jurídico, controle honorários, custas e tenha um DRE com EBITDA automático — sem depender de softwares caros ou planilhas complexas.'
  )

  return (
    <>
      <TopBanner>
        <b>OFERTA ESPECIAL PARA ESCRITÓRIOS DE ADVOCACIA</b>
        <span className="sep">|</span>Desconto exclusivo por tempo limitado
      </TopBanner>

      <Topbar
        logoIcon="📊"
        logo={<>Planilha <em>DRE</em> Jurídico</>}
      />

      <section className="hero relative">
        <Glow className="g1" />
        <Glow className="g2" />
        <div className="container z1">
          <div className="hero-grid">
            <div>
              <Eyebrow>Planilha de Gestão Financeira Jurídica</Eyebrow>
              <h1>Descubra Exatamente Qual Área da Advocacia <span className="grad">Paga Suas Contas</span> e Qual Está Consumindo Sua Margem</h1>
              <p className="hero-sub">Organize a gestão financeira do seu escritório jurídico, controle honorários, custas e tenha um DRE com EBITDA automático — sem depender de softwares caros ou planilhas complexas.</p>

              <div className="price-box glass">
                <span className="old">De R$ 97,00</span>
                <div className="now"><span className="cur">R$</span><span className="val">37,00</span></div>
              </div>

              <div className="hero-ctas">
                <a href={CHECKOUT_URL} className="btn btn-lime btn-lg">QUERO ORGANIZAR MEU ESCRITÓRIO AGORA</a>
                <div className="hero-note">Acesso Imediato <span className="sep">•</span> <strong>Pagamento Único</strong> <span className="sep">•</span> <strong>Sem Mensalidades</strong></div>
              </div>
            </div>

            <div className="hero-mock">
              <div className="mock-desktop-only">
                <MacbookFrame>
                  <img
                    src="/dre-financeiro/dashboard.jpg"
                    alt="Print real do Dashboard da planilha, com Receita Líquida, EBITDA, Margem Líquida e representatividade dos centros de custo"
                    loading="eager"
                  />
                </MacbookFrame>
              </div>
              <div className="mock-mobile-only">
                <PhoneFrame>
                  <img
                    src="/dre-financeiro/dashboard.jpg"
                    alt="Print real do Dashboard da planilha, com Receita Líquida, EBITDA, Margem Líquida e representatividade dos centros de custo"
                    loading="eager"
                  />
                </PhoneFrame>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="problem-section">
        <div className="container z1">
          <div className="section-head center">
            <Eyebrow tone="red">O Erro Fatal na Gestão da Advocacia</Eyebrow>
            <h2>Você Sabe Quanto Seu Escritório Realmente Lucra Hoje?</h2>
          </div>

          <p className="problem-lead center">Muitos advogados cometem o erro grave de <b>misturar despesas pessoais com as do escritório</b>, confundir faturamento de honorários com lucro real e ignorar a diferença entre o dinheiro que entra no caixa e a eficiência do negócio.</p>
          <p className="problem-lead center">Sem uma separação clara entre <b>Custos Diretos</b> (advogados correspondentes, audiencistas, custas processuais) e <b>Despesas Operacionais</b> (aluguel, sistemas jurídicos, marketing), é impossível saber se o seu escritório está crescendo com saúde ou caminhando para o prejuízo.</p>

          <h3 style={{ textAlign: 'center', fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: '44px 0 24px' }}>O Resultado Desse Descontrole:</h3>

          <Bento>
            <BentoCell span={2} tone="danger" icon="💸" title="Mistura de caixa">
              Você não sabe se o honorário de êxito pagou a operação ou se você tirou do bolso para cobrir o mês.
            </BentoCell>
            <BentoCell span={2} tone="danger" icon="🙈" title="Cegueira estratégica">
              Não sabe se o setor Trabalhista, Cível ou Tributário traz mais retorno financeiro.
            </BentoCell>
            <BentoCell span={2} tone="danger" icon="⏳" title="Incerteza no final do mês">
              Entra dinheiro de grande acordo no 2º semestre, mas a margem do ano continua ilíquida.
            </BentoCell>
          </Bento>

          <div className="solution-callout">
            <div className="ic">💡</div>
            <p><b>A SOLUÇÃO:</b> Uma ferramenta desenhada especificamente para a realidade contábil, financeira e operacional da advocacia.</p>
          </div>
        </div>
      </section>

      <section id="produto">
        <div className="container z1">
          <div className="section-head center">
            <Eyebrow>Conheça a Planilha de Gestão Financeira Jurídica</Eyebrow>
            <h2>Do caos financeiro a decisões estratégicas e margens previsíveis</h2>
            <p className="section-sub center">Uma ferramenta prática e intuitiva que transforma os números do seu escritório em clareza — sem fórmulas, sem complicação.</p>
          </div>

          <Bento>
            <BentoCell span={2} icon="🗂️" title="Centros de Custo Flexíveis (Sem Fórmulas)">
              Divisão clara por setores: Administrativo, Jurídico, Comercial/Marketing e Financeiro. Permite definir e cobrar metas financeiras dos responsáveis por cada departamento.
            </BentoCell>
            <BentoCell span={2} icon="📊" title="DRE Automático Voltado ao Mercado Jurídico">
              Diferencie honorários contratuais, de êxito e de sucumbência. Apuração automática de Receita Bruta/Líquida, Lucro Bruto, EBITDA e Lucro Líquido.
            </BentoCell>
            <BentoCell span={2} icon="🎯" title="Dashboard Estratégico & Análise de ROI">
              Visualize em gráficos claros qual especialidade jurídica traz maior retorno relativo ao esforço/gasto do escritório e acompanhe a evolução mês a mês.
            </BentoCell>
          </Bento>
        </div>
      </section>

      <section id="funcionalidades" className="relative">
        <div className="container z1">
          <div className="section-head center">
            <Eyebrow>Tour pelas Funcionalidades</Eyebrow>
            <h2>Veja como fica simples organizar o financeiro do seu escritório</h2>
          </div>

          {tourItems.map((item) => (
            <TourItem
              key={item.num}
              num={item.num}
              title={item.title}
              reverse={item.reverse}
              shot={<Shot tab={item.tab} src={item.src} alt={item.alt} />}
            >
              {item.text}
            </TourItem>
          ))}
        </div>
      </section>

      <section>
        <div className="container z1">
          <div className="midcta">
            <Glow />
            <div className="z1">
              <h3>Chega de adivinhar onde seu escritório está ganhando (ou perdendo) dinheiro</h3>
              <p>Por apenas <b style={{ color: '#fff' }}>R$ 37,00</b>, pagamento único, você tem acesso imediato à planilha completa.</p>
              <a href={CHECKOUT_URL} className="btn btn-invert btn-lg">QUERO ORGANIZAR MEU ESCRITÓRIO AGORA</a>
              <div className="trust-row">
                <span>Compra 100% segura</span>
                <span>Acesso imediato</span>
                <span>Pix ou cartão</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq">
        <div className="container z1">
          <div className="section-head center">
            <Eyebrow>Perguntas Frequentes</Eyebrow>
            <h2>Ainda tem dúvidas?</h2>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      <section>
        <div className="container z1">
          <div className="cta-final">
            <Glow />
            <div className="z1">
              <Eyebrow>Planilha de Gestão Financeira Jurídica</Eyebrow>
              <h2>Pronto para descobrir onde seu escritório realmente lucra?</h2>
              <p>Organize honorários, custas e centros de custo — e tenha um DRE com EBITDA automático hoje mesmo.</p>
              <div className="hero-ctas" style={{ maxWidth: '420px' }}>
                <a href={CHECKOUT_URL} className="btn btn-invert btn-lg">QUERO GARANTIR MINHA PLANILHA AGORA</a>
                <div className="hero-note">Acesso Imediato <span className="sep">•</span> <strong>Pagamento Único</strong> <span className="sep">•</span> <strong>Sem Mensalidades</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer brand={BRAND} />
    </>
  )
}
