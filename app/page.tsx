const whatsappBase = "https://wa.me/5551993461171?text=";
const whatsappDemoUrl =
  whatsappBase + encodeURIComponent("Olá! Quero agendar uma demonstração do LEDVision PRO para a minha empresa.");
const emailUrl = "mailto:comercial@ivmsbrasil.com.br?subject=" + encodeURIComponent("LEDVision PRO");
const whatsappUrl = whatsappBase + encodeURIComponent("Olá! Quero conhecer melhor o LEDVision PRO.");
const appUrl = "https://led-vision-pro2.vercel.app/";

function planUrl(planName: string) {
  return whatsappBase + encodeURIComponent(`Olá! Tenho interesse no plano ${planName} do LEDVision PRO.`);
}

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

const whiteLabelItems = [
  ["Proposta em PDF", "Capa executiva, sumário clicável, configuração, investimento e condições com o logotipo e os dados da sua empresa."],
  ["Contrato", "Gerado a partir da proposta aprovada, com a razão social e o CNPJ da sua empresa como contratada."],
  ["Estudo do ponto e análise técnica", "Os documentos de apoio também saem com a sua marca, sem menção à plataforma."],
];

const verticals = ["Outdoor de rua urbana", "Rodovia e grande formato", "Indoor de alto fluxo", "Varejo com uso próprio"];

const engineeringItems = [
  ["Desenho da estrutura", "Vista frontal e lateral com cotas para painel em parede, pórtico, totem monólito com base de até 1,5 m e totem em mastro de 3 m ou 6 m."],
  ["Passarela de inspeção", "Nos projetos outdoor, o desenho já prevê a passarela de 0,80 m para manutenção."],
  ["Análise técnica", "Topologia de controle, carga elétrica, infraestrutura e pendências revisadas antes de a proposta sair."],
  ["Eventos", "Trilha própria para locadoras e produtoras, com box truss P30 calculado pelas peças do catálogo."],
];

const steps = [
  ["01", "Configure", "Medidas, aplicação, distância de visualização e pitch viram uma solução técnica coerente, com alternativas comparáveis."],
  ["02", "Simule", "O painel aparece na foto do local do cliente, com brilho ajustado, e vira um vídeo curto para enviar pelo WhatsApp."],
  ["03", "Comprove", "Viabilidade por tipo de mídia, DRE da negociação e nota do ponto mostram por que o investimento faz sentido."],
  ["04", "Feche", "Proposta com a sua marca, negociação registrada e contrato gerado a partir da versão aprovada."],
];

const featureList = [
  "Proposta e documentos com a marca da sua empresa",
  "Configurador técnico por aplicação e pitch",
  "Simulação do painel na foto do local",
  "Vídeo animado da simulação para WhatsApp",
  "Viabilidade e retorno por tipo de mídia",
  "Ajuste comercial e DRE com valor por m²",
  "Nota do ponto e pontos de interesse ao redor",
  "Desenho estrutural com cotas",
  "Contrato gerado a partir da proposta",
  "Portfólio público com o endereço da sua empresa",
  "CRM, pipeline e follow-up por WhatsApp e e-mail",
  "Trilha própria para eventos com box truss",
];

const plans = [
  {
    name: "Demonstração guiada",
    audience: "Para ver a plataforma num projeto da sua carteira",
    price: "Sem custo",
    note: "agendada com a equipe",
    features: ["Configuração, simulação e viabilidade montadas ao vivo", "Proposta em PDF gerada na hora", "Conduzida pela nossa equipe"],
    cta: "Agendar a demonstração",
  },
  {
    name: "Plano Profissional",
    audience: "Distribuidores, revendas e integradores com equipe comercial",
    price: "R$ 2.990",
    note: "/mês",
    features: [
      "5 usuários incluídos, R$ 290 por usuário extra",
      "Implantação de R$ 9.000 em até 3 vezes, com a sua marca e o seu catálogo",
      "Todos os recursos, em contrato de 12 meses",
    ],
    highlight: true,
    cta: "Quero este plano",
  },
  {
    name: "Operação expandida",
    audience: "Equipes maiores e operações com várias praças",
    price: "Sob consulta",
    note: "",
    features: ["Mais usuários", "Catálogos maiores e integrações", "Treinamento e suporte ampliados"],
    cta: "Falar com a equipe",
  },
];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LEDVision PRO — início">
          <img src="/ledvision-logo.png" alt="LED Vision Pro" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#marca">Sua marca</a>
          <a href="#simulacao">Simulação</a>
          <a href="#viabilidade">Viabilidade</a>
          <a href="#engenharia">Engenharia</a>
          <a href="#planos">Planos</a>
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
          <div className="eyebrow"><span /> Para distribuidores, revendas e integradores de painel de LED</div>
          <h1>Sua proposta de LED, com a sua marca,<br /><em>pronta para fechar.</em></h1>
          <p>
            O LEDVision PRO monta a configuração técnica, simula o painel na fachada do cliente, mostra a viabilidade do investimento e entrega a proposta em PDF com o logotipo da sua empresa. Você compete com argumento, não só com preço.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={whatsappDemoUrl} target="_blank" rel="noreferrer">
              Agendar uma demonstração <ArrowIcon />
            </a>
            <a className="button secondary" href="#como-funciona">Ver como funciona</a>
          </div>
          <div className="hero-notes">
            <span><CheckIcon /> Marca da sua empresa</span>
            <span><CheckIcon /> Simulação na foto do local</span>
            <span><CheckIcon /> Da proposta ao contrato</span>
          </div>
        </div>

        <div className="hero-product hero-proposal" aria-label="Composição demonstrativa de proposta com marca própria">
          <div className="product-note">Composição demonstrativa · empresa fictícia</div>
          <div className="wl-stack">
            <div className="proposal-page wl-cover">
              <div className="wl-brand"><span>IA</span> Integradora <b>Alfa</b></div>
              <small>PROPOSTA TÉCNICO-COMERCIAL</small>
              <h3>Painel de LED outdoor<br />para fachada comercial</h3>
              <p>Projeto demonstrativo</p>
              <div className="wl-toc">
                {["Resumo executivo", "Solução recomendada", "Simulação no local", "Viabilidade", "Investimento"].map((item, index) => (
                  <div key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}<i /></div>
                ))}
              </div>
              <footer><span>Integradora Alfa Ltda</span><b>01</b></footer>
              <div className="demo-stamp" aria-hidden="true">DEMONSTRAÇÃO</div>
            </div>
            <div className="wl-badge">
              <small>SEU LOGOTIPO, SUAS CORES</small>
              <b>O cliente vê a sua empresa.</b>
            </div>
          </div>
        </div>
      </section>

      <div className="capability-strip" aria-label="Principais capacidades">
        {["MARCA PRÓPRIA", "SIMULAÇÃO", "VIABILIDADE", "NOTA DO PONTO", "ESTRUTURA", "CONTRATO"].map((item) => <span key={item}>{item}</span>)}
      </div>

      <section className="section platform-intro" id="marca">
        <div className="section-kicker">Marca própria</div>
        <div className="intro-grid">
          <h2>A proposta sai com<br />o seu nome.</h2>
          <div>
            <p>Revenda que manda proposta com a marca de outra empresa ensina o cliente a procurar o fornecedor. No LEDVision PRO, cada empresa configura logotipo, cores, razão social, CNPJ e contatos uma vez, e todos os documentos saem com a sua identidade.</p>
            <p>A plataforma fica nos bastidores. Na frente do cliente, quem aparece é você.</p>
          </div>
        </div>
        <div className="capability-cards">
          {whiteLabelItems.map(([title, text], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p><i>↗</i></article>
          ))}
        </div>
      </section>

      <section className="showcase dark-showcase" id="simulacao">
        <div className="showcase-copy">
          <div className="section-kicker light">Simulação no local</div>
          <h2>O cliente vê o painel antes de comprar.</h2>
          <p>Envie a foto da fachada, do salão ou do ponto de mídia. A plataforma posiciona o painel na escala certa, ajusta o brilho e gera um vídeo animado de 10 segundos, pronto para mandar pelo WhatsApp.</p>
          <ul>
            <li><CheckIcon /> Painel em escala sobre a foto real</li>
            <li><CheckIcon /> Brilho e intensidade de pixel ajustáveis</li>
            <li><CheckIcon /> Vídeo de 10 segundos com link para compartilhar</li>
            <li><CheckIcon /> A mesma imagem entra na proposta</li>
          </ul>
        </div>
        <div className="sim-composition">
          <div className="sim-photo" aria-label="Ilustração de fachada com painel simulado">
            <div className="sim-building">
              <div className="sim-windows">{Array.from({ length: 12 }).map((_, i) => <i key={i} />)}</div>
              <div className="sim-panel"><span>SUA MENSAGEM AQUI</span></div>
              <div className="sim-door" />
            </div>
            <div className="sim-ground" />
            <div className="sim-tag">Simulação na foto do local</div>
          </div>
          <div className="sim-video-card">
            <div className="sim-play">▶</div>
            <div><small>SIMULAÇÃO ANIMADA</small><b>Vídeo de 10 s disponível</b><span>Pronto para enviar ao cliente</span></div>
          </div>
          <div className="privacy-pill">Ilustração demonstrativa</div>
        </div>
      </section>

      <section className="section configurator-showcase" id="viabilidade">
        <div className="showcase-heading">
          <div><div className="section-kicker">Viabilidade e retorno</div><h2>Mostre por que o<br />investimento se paga.</h2></div>
          <p>Quem compra painel para vender mídia ou para atrair cliente pergunta pelo retorno. O simulador financeiro trabalha por tipo de mídia, e o ajuste comercial fecha numa conta só, com DRE e valor por m².</p>
        </div>
        <div className="config-layout">
          <div className="config-panel">
            <div className="config-top"><b>Viabilidade do projeto</b><span>COMPOSIÇÃO DEMONSTRATIVA</span></div>
            <div className="config-grid">
              <div className="config-form">
                <label>TIPO DE MÍDIA</label>
                <div className="vertical-list">
                  {verticals.map((item, index) => <span key={item} className={index === 0 ? "active" : ""}>{item}</span>)}
                </div>
                <label>RESULTADO MENSAL</label>
                <div className="dre-bars">
                  {([["Receita de mídia", 88], ["Custos operacionais", 34], ["Resultado", 54]] as const).map(([label, width]) => (
                    <div key={label}><span>{label}</span><div><i style={{ width: `${width}%` }} /></div></div>
                  ))}
                </div>
              </div>
              <div className="summary-panel">
                <small>NEGOCIAÇÃO</small><h3>Ajuste e DRE</h3>
                <div><span>Valor do projeto</span><b>na proposta</b></div>
                <div><span>Valor por m²</span><b>calculado</b></div>
                <div><span>Margem</span><b>registrada</b></div>
                <div><span>Parâmetros</span><b>salvos</b></div>
                <hr />
                <div className="investment"><span>Mesma conta na tela e no PDF</span><b>Sem planilha paralela</b></div>
              </div>
            </div>
          </div>
          <div className="config-aside">
            <span>01</span><h3>Quatro tipos de mídia</h3><p>Rua urbana, rodovia, indoor de alto fluxo e varejo com uso próprio, cada um com suas premissas.</p>
            <span>02</span><h3>Uma conta só</h3><p>Ajuste comercial, DRE e proposta usam os mesmos números, com os parâmetros da negociação salvos.</p>
            <span>03</span><h3>Nota do ponto</h3><p>O estudo do local dá uma nota de 0 a 100 e mostra os pontos de interesse ao redor, para sustentar a escolha do endereço.</p>
          </div>
        </div>
      </section>

      <section className="proposal-section" id="engenharia">
        <div className="proposal-heading">
          <div className="section-kicker light">Engenharia incluída</div>
          <h2>Estrutura e técnica<br />resolvidas na proposta.</h2>
          <p>Sem esperar o projetista para mostrar como o painel fica em pé. Cada tipo de instalação tem desenho com cotas, e a análise técnica revisa controle e carga antes de o documento sair.</p>
        </div>
        <div className="eng-grid">
          <div className="eng-drawing" aria-label="Ilustração de desenho estrutural">
            <div className="eng-title"><small>DESENHO ESTRUTURAL</small><b>Totem em mastro · vista frontal</b></div>
            <div className="eng-canvas">
              <div className="eng-panel" />
              <div className="eng-mast" />
              <div className="eng-base" />
              <div className="eng-dim eng-dim-h"><span>altura</span></div>
              <div className="eng-dim eng-dim-w"><span>largura do painel</span></div>
            </div>
            <div className="demo-stamp light" aria-hidden="true">DEMONSTRAÇÃO</div>
          </div>
          <div className="eng-list">
            {engineeringItems.map(([title, text], index) => (
              <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section feature-matrix">
        <div className="matrix-heading"><div><div className="section-kicker">Tudo no mesmo projeto</div><h2>O que acompanha<br />cada oportunidade.</h2></div><p>Do primeiro contato ao contrato, os dados do projeto ficam ligados. Nada de copiar números de uma planilha para outra.</p></div>
        <div className="matrix-grid">
          {featureList.map((feature, index) => <article key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p><CheckIcon /></article>)}
        </div>
      </section>

      <section className="section process-section" id="como-funciona">
        <div className="process-heading"><div className="section-kicker">Como funciona</div><h2>Um único fluxo.<br />Quatro movimentos.</h2></div>
        <div className="process-list">{steps.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><i>↗</i></article>)}</div>
      </section>

      <section className="plans-section" id="planos">
        <div className="plans-heading">
          <div className="section-kicker light">Planos</div>
          <h2>Veja a plataforma num projeto seu.</h2>
          <p>Na demonstração, a nossa equipe monta ao vivo a configuração, a simulação e a viabilidade de um projeto da sua carteira, até a proposta em PDF. A contratação é feita com a nossa equipe.</p>
        </div>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article key={plan.name} className={plan.highlight ? "plan highlight" : "plan"}>
              {plan.highlight && <em>Mais procurado</em>}
              <h3>{plan.name}</h3>
              <small>{plan.audience}</small>
              <div className="plan-price"><b>{plan.price}</b><span>{plan.note}</span></div>
              <ul>{plan.features.map((feature) => <li key={feature}><CheckIcon /> {feature}</li>)}</ul>
              <a className={plan.highlight ? "button primary" : "button secondary"} href={planUrl(plan.name)} target="_blank" rel="noreferrer">{plan.cta} <ArrowIcon /></a>
            </article>
          ))}
        </div>
        <div className="plans-events"><b>Trabalha com eventos?</b><span>Há uma trilha própria para eventos, com box truss calculado pelas peças do catálogo. Valores em conversa com a equipe.</span><a href={planUrl("Eventos")} target="_blank" rel="noreferrer">Falar sobre Eventos <ArrowIcon /></a></div>
      </section>

      <section className="final-cta" id="contato">
        <div className="cta-orbit orbit-one" aria-hidden="true" />
        <div className="cta-orbit orbit-two" aria-hidden="true" />
        <div className="final-cta-content">
          <div className="section-kicker light">Conheça o LEDVision PRO</div>
          <h2>Monte a próxima proposta com a sua marca.</h2>
          <p>Agende a demonstração e veja a plataforma montar a proposta de um projeto da sua carteira.</p>
          <div className="hero-actions centered">
            <a className="button primary" href={whatsappDemoUrl} target="_blank" rel="noreferrer">Agendar a demonstração <ArrowIcon /></a>
            <a className="button secondary" href={whatsappUrl} target="_blank" rel="noreferrer">Tirar dúvidas no WhatsApp</a>
          </div>
          <p className="cta-email">Prefere e-mail? Escreva para <a href={emailUrl}>comercial@ivmsbrasil.com.br</a>.</p>
          <a className="direct-access" href={appUrl} target="_blank" rel="noreferrer">Já tem acesso? Entrar na plataforma <ArrowIcon /></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand"><img src="/ledvision-logo.png" alt="LED Vision Pro" /><p>Proposta, simulação e viabilidade para quem vende painel de LED.</p></div>
        <div className="footer-links"><b>NAVEGAÇÃO</b><a href="#marca">Sua marca</a><a href="#simulacao">Simulação</a><a href="#viabilidade">Viabilidade</a><a href="#planos">Planos</a></div>
        <div className="footer-contact"><b>CONTATO</b><a href="tel:+5551993461171">+55 51 99346-1171</a><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><a href={emailUrl}>comercial@ivmsbrasil.com.br</a></div>
        <div className="footer-bottom"><span>© 2026 LEDVision PRO</span><span>Uma solução IVMS</span></div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Falar com o LEDVision PRO pelo WhatsApp"><span>WhatsApp</span><b>↗</b></a>
    </main>
  );
}
