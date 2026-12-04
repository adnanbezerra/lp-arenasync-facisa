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
    audience: "Para quem organiza a própria partida",
    description: "O ponto de partida para reunir jogadores e organizar a rodada.",
    features: ["Lista de participantes", "Confirmação de presença", "Pagamento por jogador"],
  },
  {
    id: "pro",
    name: "Pro",
    audience: "Para grupos que jogam toda semana",
    description: "Mais recursos para organizar os jogos recorrentes.",
    features: ["Tudo do Essencial", "Sorteio de times por nível", "Reservas e pagamentos"],
    featured: true,
  },
  {
    id: "arena",
    name: "Arena+",
    audience: "Para quadras e equipes de atendimento",
    description: "Uma proposta para arenas com mais de uma pessoa na operação.",
    features: ["Mais de um usuário", "Migração prevista na proposta", "Suporte dedicado previsto"],
  },
];

const questions = [
  {
    question: "Quanto tempo leva para começar ou migrar os dados?",
    answer:
      "O prazo de implantação e as condições de migração ainda estão em definição. Vamos informar tudo antes de abrir qualquer contratação.",
  },
  {
    question: "Preciso parar de usar o WhatsApp?",
    answer:
      "Não. A proposta é compartilhar o link do jogo no grupo que você já usa e acompanhar confirmações e pagamentos no ArenaSync.",
  },
  {
    question: "Como funciona o pagamento por PIX?",
    answer:
      "O PIX Split está planejado para que cada jogador pague sua parte diretamente à arena. O fluxo ainda não está disponível para uso.",
  },
  {
    question: "O ArenaSync é simples de usar pelo celular?",
    answer:
      "O produto está sendo pensado para organizar a partida pelo celular. A interface final ainda está em desenvolvimento.",
  },
  {
    question: "Como funcionam suporte e cancelamento?",
    answer:
      "Os canais de suporte e as regras de cancelamento ainda estão em definição. As condições serão apresentadas antes de qualquer contratação.",
  },
  {
    question: "Quando será o lançamento e quanto vai custar?",
    answer:
      "A data de lançamento, os preços e os limites de cada plano ainda não foram confirmados. Registrar interesse não inicia uma cobrança.",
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
  const directionContract = `THESIS: The week of an amateur game moves from a group message to a game at the court; refuse the stacked feature-card landing page.\nOWN-WORLD: ArenaSync ice #F4F7FA, sports blue #165DCC, action orange #FF8A00; Sora headlines, Inter controls, roster and court-time notation.\nSTORY: Recognize the organizer's weekly work, see the planned flow, compare proposed plans, then register interest or get the real checklist.\nFIRST VIEWPORT: Desktop pairs the direct question and orange action on the left with an interactive illustrative weekly court schedule on the right; mobile stacks them.\nFORM: Match-week narrative, grounded structure 4, approved composition 1, seed 3796c252.`;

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
        <a className="header-cta" href="#contato">Registrar interesse <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero-section section-wrap" id="inicio">
          <div className="hero-copy">
            <p className="launch-note">ArenaSync · em desenvolvimento</p>
            <p className="hero-kicker">A pelada é sua. O grupo não precisa virar expediente.</p>
            <h1 id="hero-title">Você organiza o jogo ou também trabalha de cobrador?</h1>
            <p className="hero-description">
              A proposta do ArenaSync é juntar confirmação, pagamento por PIX, formação dos times e reserva da quadra no mesmo fluxo.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contato">Quero conhecer <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#como-funciona">Ver a proposta <span aria-hidden="true">↓</span></a>
            </div>
            <p className="microcopy">Sem contratação nesta etapa. O cadastro só registra seu interesse.</p>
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
            <p>Ainda em desenvolvimento: veja como o ArenaSync foi pensado para organizar a rodada pelo celular.</p>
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
              <p>O PIX Split está planejado para direcionar o pagamento do jogador à arena, sem cobrança individual pelo organizador.</p>
            </article>
            <article className="play-step">
              <span className="step-number">03 · Times</span>
              <h3>Monte os times pelo nível</h3>
              <p>A proposta é considerar o nível dos jogadores para formar equipes mais equilibradas.</p>
            </article>
            <article className="play-step">
              <span className="step-number">04 · Quadra</span>
              <h3>Veja os horários disponíveis</h3>
              <p>A agenda foi pensada para ajudar a encontrar um horário e reservar a quadra sem esperar uma resposta no grupo.</p>
            </article>
          </div>
        </section>

        <section aria-labelledby="proof-title" className="proof-section">
          <div className="section-wrap proof-layout">
            <div className="proof-heading">
              <h2 id="proof-title">Sem histórias inventadas.</h2>
            </div>
            <p className="proof-note">O ArenaSync ainda está em desenvolvimento. Por isso, não publicamos depoimentos, números de resultado ou selos que não possamos comprovar.</p>
          </div>
        </section>

        <section aria-labelledby="plans-title" className="plans-section section-wrap" id="planos">
          <div className="section-heading-row plans-heading">
            <div><h2 id="plans-title">Escolha o que faz sentido para o seu jogo.</h2></div>
            <p>Os três planos ainda estão em definição. Preços, limites e condições serão informados antes de qualquer contratação.</p>
          </div>
          <div className="plan-lineup">
            {plans.map((plan) => (
              <article className={`plan-panel${plan.featured ? " plan-panel-featured" : ""}`} key={plan.id}>
                <div className="plan-topline">{plan.featured && <span className="recommended-tag">Plano em destaque</span>}</div>
                <h3>{plan.name}</h3>
                <p className="plan-audience">{plan.audience}</p>
                <p className="plan-description">{plan.description}</p>
                <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <PlanInterestButton planId={plan.id} planName={plan.name} featured={!!plan.featured} />
              </article>
            ))}
          </div>
          <p className="plan-disclaimer">Seu interesse não cria uma conta nem inicia uma cobrança.</p>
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
              <h2 id="contact-title">Quer saber quando o ArenaSync estiver pronto?</h2>
              <p>Deixe seus dados para registrar interesse ou baixe uma lista simples para organizar a próxima partida.</p>
            </div>
            <LeadCaptureForm />
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a aria-label="ArenaSync, voltar ao início" className="brand-link" href="#inicio"><BrandMark /></a>
        <p>O seu jogo organizado, a sua quadra lotada.</p>
        <a className="footer-top" href="#inicio">Voltar ao início ↑</a>
        <small>Produto em desenvolvimento. Não há contratação nesta página.</small>
      </footer>
    </div>
  );
}
