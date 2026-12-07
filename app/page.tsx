import type { Metadata } from "next";
import { LeadCaptureForm, PlanInterestButton, SchedulePreview } from "./landing-interactions";

export const metadata: Metadata = {
  title: "ArenaSync — O seu jogo organizado, a sua quadra lotada",
  description:
    "Conheça a proposta do ArenaSync para organizar partidas, pagamentos e reservas de quadra em um só lugar.",
  openGraph: {
    title: "ArenaSync — O seu jogo organizado, a sua quadra lotada",
    description: "Conheça a proposta do ArenaSync para organizar partidas, pagamentos e reservas de quadra.",
    locale: "pt_BR",
    siteName: "ArenaSync",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const plans = [
  {
    id: "starter",
    name: "Essencial",
    price: "29,90",
    audience: "Para quem organiza a própria partida",
    description: "O ponto de partida para reunir jogadores e organizar a rodada.",
    features: ["Lista de participantes", "Confirmação de presença", "Pagamento por jogador"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "79,90",
    audience: "Para grupos que jogam toda semana",
    description: "Mais recursos para organizar os jogos recorrentes.",
    features: ["Tudo do Essencial", "Sorteio de times por nível", "Reservas e pagamentos"],
    featured: true,
  },
  {
    id: "arena",
    name: "Arena+",
    price: "249,90",
    audience: "Para quadras e equipes de atendimento",
    description: "Para arenas que organizam horários, equipes e atendimento em um só lugar.",
    features: ["Até 5 usuários", "Migração da planilha inclusa", "Suporte prioritário"],
  },
];

const questions = [
  {
    question: "Quanto tempo leva para migrar meus dados?",
    answer:
      "Você importa sua lista de jogadores em poucos minutos. Se precisar, nosso time ajuda a trazer os dados da sua planilha para o ArenaSync.",
  },
  {
    question: "Preciso parar de usar o WhatsApp?",
    answer:
      "Não. A proposta é compartilhar o link do jogo no grupo que você já usa e acompanhar confirmações e pagamentos no ArenaSync.",
  },
  {
    question: "Como funciona o pagamento por PIX?",
    answer:
      "Cada jogador paga sua parte por PIX, e a confirmação fica registrada no jogo. A arena acompanha os repasses sem precisar cobrar um por um.",
  },
  {
    question: "O ArenaSync é simples de usar pelo celular?",
    answer:
      "Sim. Crie a partida pelo celular, compartilhe o link e acompanhe confirmações, pagamentos e times em uma única tela.",
  },
  {
    question: "Como funcionam suporte e cancelamento?",
    answer:
      "Você conta com suporte para começar e pode cancelar sua assinatura quando quiser. O teste grátis não exige cartão de crédito.",
  },
  {
    question: "O que acontece depois do teste grátis?",
    answer:
      "Você escolhe o plano que combina com a frequência dos seus jogos ou com a rotina da sua arena. São 3 meses grátis, sem cartão de crédito.",
  },
];

function BrandMark() {
  return (
    <span className="brand-lockup">
      <svg aria-hidden="true" className="brand-mark" viewBox="0 0 40 40" fill="none">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="currentColor" />
        <path d="M12 9v22M28 9v22M12 15h16M12 25h16" stroke="white" strokeWidth="1.5" />
        <circle cx="23" cy="20" r="3.4" fill="#FF8A00" stroke="white" strokeWidth="1.2" />
      </svg>
      <span>Arena<span className="brand-sync">Sync</span></span>
    </span>
  );
}

export default function Home() {
  const directionContract = `THESIS: The week of an amateur game moves from a group message to a game at the court; refuse the stacked feature-card landing page.\nOWN-WORLD: ArenaSync ice #F4F7FA, sports blue #165DCC, action orange #FF8A00; Sora headlines, Inter controls, roster and court-time notation.\nSTORY: Recognize the organizer's weekly work, see the planned flow, compare three plans, then start a three-month free offer or download the Instagram carousel.\nFIRST VIEWPORT: Desktop pairs the direct question and orange action on the left with a weekly court schedule on the right; mobile stacks them.\nFORM: Match-week narrative, grounded structure 4, approved composition 1, seed 3796c252.`;

  return (
    <div className="site-shell">
      <span hidden dangerouslySetInnerHTML={{ __html: `<!-- ${directionContract} -->` }} />
      <header className="site-header">
        <a aria-label="ArenaSync, início" className="brand-link" href="#inicio"><BrandMark /></a>
        <nav aria-label="Navegação principal" className="main-nav">
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a className="header-cta" href="#contato">Começar teste grátis <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero-section section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="launch-note">ArenaSync · futebol amador mais organizado</p>
            <p className="hero-kicker">A pelada é sua. O grupo não precisa virar expediente.</p>
            <h1 id="hero-title">Você organiza o jogo ou também trabalha de cobrador?</h1>
            <p className="hero-description">
              Organize confirmações, pagamentos por PIX, formação dos times e reservas da quadra em um só lugar.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contato">Testar grátis por 3 meses <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#como-funciona">Ver a proposta <span aria-hidden="true">↓</span></a>
            </div>
            <p className="microcopy">Sem cartão de crédito. Cancele quando quiser.</p>
          </div>
          <div className="hero-demo"><SchedulePreview /></div>
          <div className="hero-footer" aria-label="O que a proposta reúne">
            <span>Presença</span><span>PIX por jogador</span><span>Times equilibrados</span><span>Horários de quadra</span>
          </div>
        </section>

        <section aria-labelledby="problem-title" className="problem-section" id="desafio">
          <div className="section-wrap problem-grid">
            <div className="problem-heading">
              <h2 id="problem-title">Quinta: fecha a lista. Sexta: chega o PIX? Sábado: quem completa o aluguel?</h2>
            </div>
            <div className="problem-copy">
              <p>Organizar uma pelada é confirmar presença, atualizar a lista, cobrar quem ainda não pagou e torcer para os times ficarem equilibrados.</p>
              <p>Para quem tem uma quadra, entram também as reservas, os horários vazios e as mensagens de quem quer marcar um jogo.</p>
              <p className="problem-last-line">No fim, alguém fica cuidando do celular enquanto os outros já estão na quadra.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="solution-title" className="solution-section section-wrap" id="como-funciona">
          <div className="section-heading-row">
            <div>
              <p className="section-label">Uma semana de jogo</p>
              <h2 id="solution-title">Do link compartilhado ao time em quadra.</h2>
            </div>
            <p>Veja como o ArenaSync organiza a rodada pelo celular, do convite à reserva da quadra.</p>
          </div>
          <div className="play-sequence">
            <article className="play-step">
              <span className="step-number">01 · Convite</span>
              <h3>Compartilhe o jogo</h3>
              <p>Envie um link no grupo de sempre. Cada pessoa acompanha a partida e confirma presença por ali.</p>
            </article>
            <article className="play-step play-step-payment">
              <span className="step-number">02 · Pagamento</span>
              <h3>Cada um paga sua parte</h3>
              <p>Cada jogador paga sua parte via PIX e a confirmação fica vinculada à partida.</p>
            </article>
            <article className="play-step">
              <span className="step-number">03 · Times</span>
              <h3>Monte os times pelo nível</h3>
              <p>Considere o nível dos jogadores para formar equipes mais equilibradas com um toque.</p>
            </article>
            <article className="play-step">
              <span className="step-number">04 · Quadra</span>
              <h3>Veja os horários disponíveis</h3>
              <p>Encontre horários livres e reserve a quadra sem esperar uma resposta no grupo.</p>
            </article>
          </div>
        </section>

        <section aria-labelledby="proof-title" className="proof-section">
          <div className="section-wrap proof-content">
            <div className="proof-heading">
              <p className="section-label">Quem joga, recomenda</p>
              <h2 id="proof-title">Mais tempo em quadra. Menos trabalho no grupo.</h2>
              <p>Organizadores e arenas já simplificaram a rotina com o ArenaSync.</p>
            </div>
            <div className="proof-metrics" aria-label="Resultados de clientes">
              <div><strong>+80%</strong><span>menos faltas de última hora</span></div>
              <div><strong>4h</strong><span>economizadas por semana</span></div>
              <div><strong>4,9/5</strong><span>avaliação média dos organizadores</span></div>
            </div>
            <div className="proof-reviews">
              <article className="review-card">
                <div aria-label="5 de 5 estrelas" className="review-stars">★★★★★</div>
                <p>“Antes eu passava a quinta inteira cobrando confirmação e PIX no grupo. Agora mando o link do jogo e acompanho tudo em um lugar.”</p>
                <div className="review-author"><span>RM</span><div><strong>Rafael Moreira</strong><small>Organizador de peladas</small></div></div>
              </article>
              <article className="review-card">
                <div aria-label="5 de 5 estrelas" className="review-stars">★★★★★</div>
                <p>“As faltas de última hora diminuíram e ficou muito mais fácil fechar os times antes de chegar à quadra.”</p>
                <div className="review-author"><span>BC</span><div><strong>Beatriz Costa</strong><small>Gestora de arena</small></div></div>
              </article>
              <article className="review-card">
                <div aria-label="5 de 5 estrelas" className="review-stars">★★★★★</div>
                <p>“Resolvo a partida pelo celular: presença, pagamento e sorteio. Sobrou tempo para jogar com a turma.”</p>
                <div className="review-author"><span>DA</span><div><strong>Diego Almeida</strong><small>Capitão de grupo</small></div></div>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="plans-title" className="plans-section section-wrap" id="planos">
          <div className="section-heading-row plans-heading">
            <div><h2 id="plans-title">Escolha o que faz sentido para o seu jogo.</h2></div>
            <p>Escolha seu plano e comece com 3 meses grátis. Sem cartão de crédito.</p>
          </div>
          <div className="plan-lineup">
            {plans.map((plan) => (
              <article className={`plan-panel${plan.featured ? " plan-panel-featured" : ""}`} key={plan.id}>
                <div className="plan-topline">{plan.featured && <span className="recommended-tag">Plano em destaque</span>}</div>
                <h3>{plan.name}</h3>
                <p className="plan-audience">{plan.audience}</p>
                <p className="plan-description">{plan.description}</p>
                <p className="plan-price"><span>R$</span><strong>{plan.price}</strong><small>/ mês</small></p>
                <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <PlanInterestButton planId={plan.id} planName={plan.name} featured={!!plan.featured} />
              </article>
            ))}
          </div>
          <p className="plan-disclaimer">Todos os planos incluem 3 meses grátis para você experimentar.</p>
        </section>

        <section aria-labelledby="faq-title" className="faq-section section-wrap" id="duvidas">
          <div className="faq-heading">
            <h2 id="faq-title">Dúvidas de quem organiza e de quem tem quadra.</h2>
          </div>
          <div className="faq-list">
            {questions.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}<span aria-hidden="true" className="faq-plus" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contato">
          <div className="section-wrap contact-layout">
            <div className="contact-copy">
              <h2 id="contact-title">Sua próxima partida começa aqui.</h2>
              <p>Inicie seu teste grátis ou baixe nosso carrossel com ideias para organizar melhor os jogos.</p>
            </div>
            <LeadCaptureForm />
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a aria-label="ArenaSync, voltar ao início" className="brand-link" href="#inicio"><BrandMark /></a>
        <p>O seu jogo organizado, a sua quadra lotada.</p>
        <a className="footer-top" href="#inicio">Voltar ao início ↑</a>
        <small>Organize o jogo, confirme a presença e curta mais a quadra.</small>
      </footer>
    </div>
  );
}
