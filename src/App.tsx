const stages = [
  { number: '01', title: 'Infraestrutura', description: 'Onde a IA é processada e por que esse trabalho gera calor.' },
  { number: '02', title: 'Refrigeração', description: 'Como diferentes sistemas controlam a temperatura dos equipamentos.' },
  { number: '03', title: 'Água e impacto', description: 'Como investigar consumo, estimativas e limites dos dados disponíveis.' },
]

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="A água por trás da IA, voltar ao início">
          <span className="brand-mark" aria-hidden="true">◈</span>
          <span>TEC<span className="brand-slash">//</span>CIEN</span>
        </a>
        <span className="header-note">ETEC ANDRÉ BOGASIAN <span aria-hidden="true">·</span> 2026</span>
      </header>

      <main id="inicio">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> UMA INVESTIGAÇÃO INTERATIVA</p>
            <h1 id="hero-title">A ÁGUA<br /><span>POR TRÁS</span><br />DA IA<span className="title-period">.</span></h1>
            <p className="hero-question">Quanto de água existe por trás da inteligência artificial que usamos todos os dias?</p>
            <p className="hero-description">Uma experiência para descobrir a infraestrutura física da IA, explorar sua refrigeração e examinar o que os dados permitem afirmar sobre o uso de água.</p>
            <a className="primary-link" href="#investigacao">COMECE A INVESTIGAÇÃO <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="water-core"><div className="core-highlight" /></div>
            <div className="art-label label-top">PROCESSAMENTO <span>→</span> CALOR</div>
            <div className="art-label label-bottom">ÁGUA <span>↗</span> REFRIGERAÇÃO</div>
            <div className="art-coordinate">23° 31′ S / 46° 47′ W</div>
          </div>
          <div className="hero-index"><span>01 / 03</span><span>EXPLORE ABAIXO ↓</span></div>
        </section>

        <section className="investigation" id="investigacao" aria-labelledby="investigation-title">
          <div className="section-intro">
            <p className="eyebrow">O CAMINHO DA INVESTIGAÇÃO</p>
            <h2 id="investigation-title">O digital também<br />ocupa o mundo físico.</h2>
            <p>Esta primeira versão apresenta o percurso da experiência. As simulações, os mapas e os dados científicos serão incorporados nas próximas etapas, com fontes e premissas explícitas.</p>
          </div>
          <div className="stage-list">
            {stages.map((stage) => (
              <article className="stage" key={stage.number}>
                <span className="stage-number">{stage.number}</span>
                <div><h3>{stage.title}</h3><p>{stage.description}</p></div>
                <span className="stage-icon" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer"><span>A ÁGUA POR TRÁS DA IA</span><span>PROJETO TEC//CIEN · 2026</span></footer>
    </div>
  )
}

export default App
