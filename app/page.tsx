const whatsappUrl =
  "https://wa.me/5551993461171?text=Ol%C3%A1!%20Quero%20conhecer%20melhor%20o%20LEDVision%20PRO.";
const appUrl = "https://led-vision-pro2.vercel.app/";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="m4 10 4 4 8-9" />
    </svg>
  );
}

const capabilities = [
  ["01", "Gestão comercial", "Clientes, oportunidades, pipeline, histórico e prioridades em uma única visão."],
  ["02", "Engenharia de proposta", "Configuração técnica, comparação de modelos e geração de proposta estruturada."],
  ["03", "Execução do follow-up", "Próximos contatos organizados, com mensagens preparadas para WhatsApp e e-mail."],
];

const steps = [
  ["01", "Registre", "Centralize cliente, necessidade, contexto e prazo da oportunidade."],
  ["02", "Configure", "Transforme medidas e aplicação em uma solução técnica coerente."],
  ["03", "Proponha", "Gere uma apresentação completa, com investimento e ficha técnica."],
  ["04", "Acompanhe", "Conduza follow-ups, versões e próximos passos até a decisão."],
];

const featureList = [
  "CRM especializado para vendas de LED",
  "Dashboard executivo e alertas comerciais",
  "Histórico de clientes, projetos e contatos",
  "Configurador técnico por aplicação e pitch",
  "Comparação entre modelos recomendados",
  "Propostas completas e versionadas",
  "Ficha técnica e investimento no mesmo fluxo",
  "Contato por WhatsApp e e-mail",
  "Registro operacional em Google Sheets",
  "Portfólio, catálogo, Academy e suporte",
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LEDVision PRO — início">
          <img src="/ledvision-logo.png" alt="LED Vision Pro" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#plataforma">Plataforma</a>
          <a href="#comercial">Comercial</a>
          <a href="#propostas">Propostas</a>
          <a href="#experiencia">Experiência</a>
        </nav>
        <a className="header-cta" href={appUrl} target="_blank" rel="noreferrer">
          Acessar plataforma <ArrowIcon />
        </a>
      </header>

      <section className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-cyan" aria-hidden="true" />
        <div className="hero-glow hero-glow-orange" aria-hidden="true" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> Inteligência comercial para o mercado de LED</div>
          <h1>Da oportunidade à proposta.<br /><em>Do follow-up à decisão.</em></h1>
          <p>
            O LEDVision PRO conecta CRM, configuração técnica, propostas e acompanhamento comercial em um fluxo criado para quem vende e especifica painéis de LED.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              Solicitar demonstração <ArrowIcon />
            </a>
            <a className="button secondary" href="#plataforma">Conhecer a plataforma</a>
          </div>
          <div className="hero-notes">
            <span><CheckIcon /> Processo especializado</span>
            <span><CheckIcon /> Ambiente integrado</span>
            <span><CheckIcon /> Acesso pela web</span>
          </div>
        </div>

        <div className="hero-product" aria-label="Composição demonstrativa do Portal de Gestão">
          <div className="product-note">Composição demonstrativa · dados anonimizados</div>
          <div className="app-window hero-window">
            <div className="app-topbar">
              <div className="app-logo"><span>▣</span> LEDVision <b>PRO</b></div>
              <div className="app-search">Buscar projeto, cliente ou proposta...</div>
              <div className="app-avatar">AT</div>
            </div>
            <div className="app-shell">
              <aside className="app-sidebar">
                <small>GESTÃO</small>
                <span className="selected">▦ Visão geral</span>
                <span>◌ Comercial</span>
                <span>◇ Projetos</span>
                <span>▤ Propostas</span>
                <span>◫ Portfólio</span>
                <small>RECURSOS</small>
                <span>◈ Academy</span>
                <span>⌁ Suporte</span>
              </aside>
              <div className="portal-body">
                <div className="portal-title">
                  <div><small>PORTAL DE GESTÃO</small><h3>Visão geral</h3></div>
                  <button>+ Novo projeto</button>
                </div>
                <div className="metric-cards">
                  <article><small>PROPOSTAS ABERTAS</small><strong>12</strong><span>em acompanhamento</span></article>
                  <article><small>EM NEGOCIAÇÃO</small><strong>07</strong><span>oportunidades</span></article>
                  <article><small>FOLLOW-UPS</small><strong>04</strong><span>para esta semana</span></article>
                </div>
                <div className="portal-columns">
                  <div className="attention-card">
                    <div className="card-heading"><b>Prioridades comerciais</b><small>HOJE</small></div>
                    {["Projeto outdoor · 24 m²", "Fachada comercial · P3", "Totem corporativo · P2.5"].map((item, index) => (
                      <div className="attention-row" key={item}>
                        <i className={`status-dot status-${index}`} /><span>{item}<small>{index === 0 ? "Proposta aguardando retorno" : index === 1 ? "Follow-up programado" : "Briefing em análise"}</small></span><b>↗</b>
                      </div>
                    ))}
                  </div>
                  <div className="stage-card">
                    <div className="card-heading"><b>Pipeline</b><small>RESUMO</small></div>
                    {["Briefing", "Configuração", "Proposta", "Decisão"].map((stage, index) => (
                      <div className="stage-row" key={stage}><span>{stage}</span><div><i style={{ width: `${84 - index * 14}%` }} /></div><b>{6-index}</b></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="capability-strip" aria-label="Principais capacidades">
        {['CRM', 'CONFIGURADOR', 'PROPOSTAS', 'FOLLOW-UP', 'PORTFÓLIO', 'INTEGRAÇÕES'].map((item) => <span key={item}>{item}</span>)}
      </div>

      <section className="section platform-intro" id="plataforma">
        <div className="section-kicker">Uma plataforma especializada</div>
        <div className="intro-grid">
          <h2>Venda de LED exige<br />mais do que um CRM.</h2>
          <div>
            <p>Uma oportunidade de painel de LED combina briefing, engenharia, investimento, comunicação e timing comercial. Quando essas partes ficam separadas, a operação perde contexto.</p>
            <p>O LEDVision PRO organiza essa jornada sem tentar transformar seu trabalho em um ERP pesado.</p>
          </div>
        </div>
        <div className="capability-cards">
          {capabilities.map(([number, title, text]) => (
            <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><i>↗</i></article>
          ))}
        </div>
      </section>

      <section className="showcase dark-showcase" id="comercial">
        <div className="showcase-copy">
          <div className="section-kicker light">Gestão comercial</div>
          <h2>O próximo movimento comercial fica visível.</h2>
          <p>Veja propostas paradas, follow-ups pendentes, histórico de contatos e prioridades do pipeline antes que uma oportunidade se perca no silêncio.</p>
          <ul>
            <li><CheckIcon /> Indicadores e alertas comerciais</li>
            <li><CheckIcon /> Filtros por etapa, responsável e status</li>
            <li><CheckIcon /> Histórico centralizado por oportunidade</li>
            <li><CheckIcon /> Ações rápidas para WhatsApp e e-mail</li>
          </ul>
        </div>
        <div className="crm-composition">
          <div className="app-window crm-window">
            <div className="app-topbar slim"><div className="app-logo"><span>▣</span> LEDVision <b>PRO</b></div><div className="app-avatar">AT</div></div>
            <div className="crm-body">
              <div className="crm-head"><div><small>GESTÃO COMERCIAL</small><h3>Pipeline e follow-ups</h3></div><button>+ Nova oportunidade</button></div>
              <div className="crm-stats"><span><b>08</b> oportunidades</span><span><b>05</b> propostas ativas</span><span><b>03</b> contatos pendentes</span></div>
              <div className="filter-row"><span className="active">Todos</span><span>Em análise</span><span>Proposta</span><span>Negociação</span><span>Fechamento</span></div>
              <div className="crm-table">
                <div className="table-head"><span>OPORTUNIDADE</span><span>ETAPA</span><span>PRÓXIMO PASSO</span><span>STATUS</span></div>
                {[
                  ["Painel outdoor · 24 m²", "Negociação", "Retorno em 2 dias", "Atenção"],
                  ["Fachada varejo · P3", "Proposta", "Enviar revisão", "Em curso"],
                  ["Totem corporativo", "Briefing", "Validar aplicação", "Novo"],
                  ["Painel indoor · P2.5", "Decisão", "Contato programado", "Prioridade"],
                ].map((row) => <div className="table-row" key={row[0]}>{row.map((cell, i) => <span key={cell} className={i === 3 ? "tag" : ""}>{cell}</span>)}</div>)}
              </div>
            </div>
          </div>
          <div className="contact-card">
            <div className="contact-head"><span>Contato com cliente</span><b>×</b></div>
            <div className="channel-tabs"><span className="active">WhatsApp</span><span>E-mail</span></div>
            <label>MODELO DE MENSAGEM</label>
            <div className="select-fake">Follow-up de proposta <span>⌄</span></div>
            <label>MENSAGEM</label>
            <div className="message-fake">Olá, tudo bem? Estou acompanhando a proposta do seu projeto de painel de LED. Posso ajudar em algum ponto da análise?</div>
            <button>Abrir no WhatsApp <ArrowIcon /></button>
          </div>
          <div className="privacy-pill">Dados comerciais substituídos por exemplos</div>
        </div>
      </section>

      <section className="section configurator-showcase">
        <div className="showcase-heading">
          <div><div className="section-kicker">Configuração técnica</div><h2>Do briefing à solução<br />tecnicamente coerente.</h2></div>
          <p>O configurador organiza aplicação, ambiente, distância de visualização, pitch e modelos disponíveis para transformar parâmetros técnicos em uma recomendação comercial.</p>
        </div>
        <div className="config-layout">
          <div className="config-panel">
            <div className="config-top"><b>Configurar projeto</b><span>ETAPA 4 DE 5</span></div>
            <div className="config-progress"><i /><i /><i /><i /><i className="pending" /></div>
            <div className="config-grid">
              <div className="config-form">
                <label>FINALIDADE</label><div className="choice-row"><span className="active">Publicidade</span><span>Institucional</span></div>
                <label>AMBIENTE</label><div className="choice-row"><span>Indoor</span><span className="active">Outdoor</span></div>
                <label>DISTÂNCIA PRINCIPAL</label><div className="field-fake">8 a 15 metros <b>⌄</b></div>
                <label>MODELO RECOMENDADO</label><div className="model-row"><span>P4</span><span className="active">P5</span><span>P6</span></div>
              </div>
              <div className="summary-panel">
                <small>RESUMO DO PROJETO</small><h3>Painel outdoor P5</h3>
                <div><span>Dimensões</span><b>4,00 × 6,00 m</b></div>
                <div><span>Área total</span><b>24,00 m²</b></div>
                <div><span>Resolução estimada</span><b>1.200 × 800 px</b></div>
                <div><span>Brilho recomendado</span><b>≥ 7.000 nits</b></div>
                <hr />
                <div className="investment"><span>Investimento demonstrativo</span><b>R$ —</b></div>
                <button>Gerar ficha técnica <ArrowIcon /></button>
              </div>
            </div>
          </div>
          <div className="config-aside">
            <span>01</span><h3>Critérios técnicos guiados</h3><p>Um roteiro claro reduz omissões no briefing e mantém a proposta alinhada à aplicação.</p>
            <span>02</span><h3>Modelos comparáveis</h3><p>A recomendação pode ser analisada com alternativas de pitch e configuração.</p>
            <span>03</span><h3>Contexto comercial preservado</h3><p>A configuração permanece ligada ao cliente, à oportunidade e às versões da proposta.</p>
          </div>
        </div>
      </section>

      <section className="proposal-section" id="propostas">
        <div className="proposal-heading">
          <div className="section-kicker light">Propostas completas</div>
          <h2>Uma proposta que explica<br />antes de simplesmente precificar.</h2>
          <p>Capa, solução recomendada, configuração técnica, investimento e comparativo entre modelos compõem uma apresentação pronta para conduzir a decisão.</p>
        </div>
        <div className="proposal-composition">
          <div className="proposal-page cover-page">
            <div className="proposal-brand"><span>▣</span> LEDVision <b>PRO</b></div>
            <small>PROPOSTA TÉCNICO-COMERCIAL</small>
            <h3>Solução em painel<br />de LED outdoor</h3>
            <p>Projeto demonstrativo · Agosto 2026</p>
            <div className="cover-visual"><i /><i /><i /><i /></div>
            <footer><span>Cliente demonstração</span><b>01</b></footer>
          </div>
          <div className="proposal-page investment-page">
            <small>CONFIGURAÇÃO E INVESTIMENTO</small><h3>Painel P5 Outdoor</h3>
            <div className="spec-grid"><span>Dimensão<b>4,00 × 6,00 m</b></span><span>Área<b>24,00 m²</b></span><span>Formato<b>Horizontal</b></span><span>Aplicação<b>Publicidade</b></span></div>
            <div className="investment-box"><span>INVESTIMENTO</span><b>Valor demonstrativo</b><small>Condições apresentadas na proposta</small></div>
            <div className="proposal-lines"><i /><i /><i /><i /></div>
            <footer><span>LEDVision PRO</span><b>03</b></footer>
          </div>
          <div className="proposal-page datasheet-page">
            <small>COMPARATIVO TÉCNICO</small><h3>Escolha fundamentada</h3>
            <div className="compare-head"><span>CRITÉRIO</span><b>P4</b><b className="recommended">P5</b><b>P6</b></div>
            {["Distância visual", "Resolução", "Brilho", "Aplicação", "Investimento"].map((item, index) => <div className="compare-row" key={item}><span>{item}</span><i>{index === 0 ? "4 m+" : "•"}</i><i className="recommended">{index === 0 ? "5 m+" : "●"}</i><i>{index === 0 ? "6 m+" : "•"}</i></div>)}
            <div className="recommendation"><span>RECOMENDAÇÃO</span><p>O modelo P5 oferece o melhor equilíbrio para o cenário demonstrado.</p></div>
            <footer><span>LEDVision PRO</span><b>05</b></footer>
          </div>
        </div>
        <div className="proposal-caption"><span>COMPOSIÇÃO ANONIMIZADA</span><p>Dados de identificação, números de projeto e valores comerciais foram substituídos por conteúdo demonstrativo.</p></div>
      </section>

      <section className="section feature-matrix">
        <div className="matrix-heading"><div><div className="section-kicker">Ambiente integrado</div><h2>O que acompanha<br />cada oportunidade.</h2></div><p>Recursos técnicos e comerciais ligados ao mesmo contexto — da primeira conversa à proposta final.</p></div>
        <div className="matrix-grid">
          {featureList.map((feature, index) => <article key={feature}><span>{String(index + 1).padStart(2, '0')}</span><p>{feature}</p><CheckIcon /></article>)}
        </div>
      </section>

      <section className="portfolio-section" id="experiencia">
        <div className="portfolio-copy">
          <div className="section-kicker light">Experiência de campo incorporada à plataforma</div>
          <h2>Conhecimento real do mercado de LED.</h2>
          <p>O portfólio apresenta a experiência aplicada que orienta a metodologia do LEDVision PRO. Ele demonstra domínio de aplicações, escalas e contextos — não uma lista de clientes do software.</p>
          <div className="proof-stats"><article><strong>72+</strong><span>instalações apresentadas</span></article><article><strong>10</strong><span>estados</span></article><article><strong>5</strong><span>regiões</span></article></div>
        </div>
        <div className="portfolio-screen">
          <div className="map-panel">
            <div className="map-label"><small>PORTFÓLIO NACIONAL</small><h3>Presença em projetos pelo Brasil</h3></div>
            <div className="brazil-map" aria-label="Representação visual do mapa do Brasil">
              <i className="dot d1" /><i className="dot d2" /><i className="dot d3" /><i className="dot d4" /><i className="dot d5" /><i className="dot d6" /><i className="dot d7" />
              <div className="map-shape"><span>BRASIL</span></div>
            </div>
          </div>
          <div className="case-grid">
            <article className="case-one"><div /><small>OUTDOOR</small><h3>Grande formato</h3><p>Mídia urbana e alta visibilidade.</p></article>
            <article className="case-two"><div /><small>INDOOR</small><h3>Varejo e experiência</h3><p>Integração com arquitetura e conteúdo.</p></article>
            <article className="case-three"><div /><small>CORPORATIVO</small><h3>Comunicação visual</h3><p>Projetos sob medida para cada ambiente.</p></article>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="process-heading"><div className="section-kicker">Como funciona</div><h2>Um único fluxo.<br />Quatro movimentos.</h2></div>
        <div className="process-list">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><i>↗</i></article>)}</div>
      </section>

      <section className="final-cta" id="contato">
        <div className="cta-orbit orbit-one" aria-hidden="true" />
        <div className="cta-orbit orbit-two" aria-hidden="true" />
        <div className="final-cta-content">
          <div className="section-kicker light">Conheça o LEDVision PRO</div>
          <h2>Transforme seu processo comercial em uma vantagem.</h2>
          <p>Veja como a plataforma pode organizar clientes, projetos, propostas e próximos passos da sua operação.</p>
          <div className="hero-actions centered">
            <a className="button primary" href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp <ArrowIcon /></a>
            <a className="button secondary" href="mailto:faleconosco@inguz.com.br">Enviar e-mail</a>
          </div>
          <a className="direct-access" href={appUrl} target="_blank" rel="noreferrer">Já conhece? Acessar a plataforma <ArrowIcon /></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><img src="/ledvision-logo.png" alt="LED Vision Pro" /><p>Inteligência em mídia digital outdoor.</p></div>
        <div className="footer-links"><b>NAVEGAÇÃO</b><a href="#plataforma">Plataforma</a><a href="#comercial">Gestão comercial</a><a href="#propostas">Propostas</a><a href="#experiencia">Experiência</a></div>
        <div className="footer-contact"><b>CONTATO</b><a href="tel:+5551993461171">+55 51 99346-1171</a><a href="mailto:faleconosco@inguz.com.br">faleconosco@inguz.com.br</a></div>
        <div className="footer-bottom"><span>© 2026 LEDVision PRO</span><span>Uma solução Inguz</span></div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com o LEDVision PRO pelo WhatsApp"><span>WhatsApp</span><b>↗</b></a>
    </main>
  );
}
