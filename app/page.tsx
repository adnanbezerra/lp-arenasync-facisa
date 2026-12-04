import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LeadCaptureForm, PlanInterestButton, SchedulePreview } from "./landing-interactions";

export const metadata: Metadata = {
  title: "ArenaSync — O seu jogo organizado, a sua quadra lotada",
  description:
    "Conheça o ArenaSync: uma proposta para organizar partidas, pagamentos e reservas de quadras em um só lugar.",
};

const plans = [
  {
    id: "starter",
    name: "Essencial",
    audience: "Para quem organiza a própria partida",
    description: "O básico para reunir jogadores e organizar a rodada.",
    features: ["Organização de participantes", "Confirmação de presença", "Pagamento por jogador"],
  },
  {
    id: "pro",
    name: "Pro",
    audience: "Para grupos que jogam toda semana",
    description: "Mais recursos para tirar a organização do improviso.",
    features: ["Tudo do Essencial", "Sorteio equilibrado de times", "Fluxo de reservas e pagamentos"],
    featured: true,
  },
  {
    id: "arena",
    name: "Arena+",
    audience: "Para quadras e operações com equipe",
    description: "Uma proposta para arenas com mais de uma pessoa na operação.",
    features: ["Múltiplos usuários", "Migração incluída na proposta", "Suporte VIP proposto"],
  },
];

const questions = [
  {
    question: "Quanto tempo leva para começar ou migrar dados?",
    answer:
      "O prazo de implantação e as condições de migração ainda não estão definidos. Vamos publicar essas informações antes de abrir qualquer contratação.",
  },
  {
    question: "É simples de usar?",
    answer:
      "A proposta é mobile-first: compartilhar o jogo por um link e acompanhar a organização pelo celular. A interface final ainda está sendo desenvolvida.",
  },
  {
    question: "Como funciona a confirmação com PIX Split?",
    answer:
      "O ArenaSync está planejado para que cada jogador confirme a participação e pague sua parte diretamente para a arena. Os detalhes do fluxo serão confirmados quando o produto estiver disponível.",
  },
  {
    question: "Preciso parar de usar o WhatsApp?",
    answer:
      "Não. A proposta da Fase 1 é compartilhar o link do jogo no grupo que você já usa e deixar confirmações, pagamentos e organização em um só lugar.",
  },
  {
    question: "Como funcionam suporte e cancelamento?",
    answer:
      "Os canais de suporte e as regras de cancelamento ainda estão em definição. As condições serão informadas antes de qualquer contratação.",
  },
  {
    question: "Quando será o lançamento e quanto vai custar?",
    answer:
      "A data de lançamento, os preços e os limites de cada plano ainda não foram confirmados. Você pode registrar interesse; esta página não realiza cobranças.",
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

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="section-label">{children}</p>;
}

export default function Home() {
  const directionContract = `THESIS: Turn the arena's weekly schedule into a clear demonstration of organized games, payments, team draws, and bookings; refuse the generic feature-card stack.\nOWN-WORLD: 60-30-10 ice #F4F7FA, blue #165DCC, orange #FF8A00; Sora headings, Inter controls, timetable-led interface.\nSTORY: Show manual coordination, demonstrate the planned flow, mark unverified evidence and prices as pending, then collect consented interest or deliver the real checklist.\nFIRST VIEWPORT: Desktop places the direct headline and two actions on the left, an illustrative interactive schedule on the right; mobile stacks headline, actions, and schedule.\nFORM: Weekly court timetable; grounded structure 6, approved composition 1, seed e10c52c0; approved comp .impeccable/mocks/phase2-lp-contact-sheet.png.`;

  return (
    <div className="site-shell">
      <span hidden dangerouslySetInnerHTML={{ __html: `<!-- ${directionContract} -->` }} />
      <header className="site-header">
        <a aria-label="ArenaSync, início" className="brand-link" href="#inicio">
          <BrandMark />
        </a>
        <nav aria-label="Navegação principal" className="main-nav">
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a className="header-cta" href="#contato">Conhecer o ArenaSync <span aria-hidden="true">↗</span></a>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero-section section-wrap" id="inicio">
          <div className="hero-copy">
            <span className="launch-note"><span aria-hidden="true" /> Produto em desenvolvimento</span>
            <p className="hero-kicker">A pelada é sua. O trabalho não precisa ser.</p>
            <h1 id="hero-title">Você organiza a pelada ou <span>trabalha de cobrador?</span></h1>
            <p className="hero-description">
              ArenaSync está sendo pensado para reunir confirmação, pagamento por PIX, sorteio de times e reserva da quadra em um só fluxo.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contato">Quero conhecer o ArenaSync <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#como-funciona">Ver como funciona <span aria-hidden="true">↓</span></a>
            </div>
            <p className="microcopy">Sem contratação nesta etapa. Só vamos registrar seu interesse.</p>
          </div>
          <div className="hero-demo">
            <SchedulePreview />
          </div>
          <div className="hero-footer" aria-label="O que a proposta reúne">
            <span>01 <b>Presença</b></span>
            <span>02 <b>PIX Split</b></span>
            <span>03 <b>Times equilibrados</b></span>
            <span>04 <b>Reserva de quadra</b></span>
          </div>
        </section>

        <section aria-labelledby="problem-title" className="problem-section" id="desafio">
          <div className="section-wrap problem-grid">
            <div className="problem-heading">
              <SectionLabel>O jogo não é o problema</SectionLabel>
              <h2 id="problem-title">O grupo vira planilha. A planilha vira cobrança.</h2>
            </div>
            <div className="problem-copy">
              <p>Quem organiza confirma cada pessoa no WhatsApp, confere quem pagou e ainda tenta deixar os times justos. A quadra responde mensagens e remarca horários enquanto tenta preencher a agenda.</p>
              <p>Quando tudo depende de uma pessoa lembrar de tudo, o jogo começa antes de chegar à quadra — e continua no celular depois.</p>
              <div className="manual-flow" aria-label="Fluxo manual comum">
                <span>Mensagem no grupo</span><i aria-hidden="true">→</i>
                <span>Lista na mão</span><i aria-hidden="true">→</i>
                <span>Cobrança individual</span><i aria-hidden="true">→</i>
                <span>Times no improviso</span>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="solution-title" className="solution-section section-wrap" id="como-funciona">
          <div className="section-heading-row">
            <div>
              <SectionLabel>Uma rodada, do começo ao apito</SectionLabel>
              <h2 id="solution-title">Organização que acompanha o jogo.</h2>
            </div>
            <p>Uma proposta mobile-first para quem marca a partida e para quem abre a quadra.</p>
          </div>
          <div className="play-sequence">
            <article className="play-step play-step-one">
              <span className="step-number">01</span>
              <div className="step-symbol" aria-hidden="true"><span className="symbol-person" /><span className="symbol-person" /><span className="symbol-person" /></div>
              <h3>Presença sem caça ao grupo</h3>
              <p>Compartilhe o jogo e acompanhe quem confirmou, sem remontar a lista a cada mensagem.</p>
              <span className="step-status">Confirmação prevista</span>
            </article>
            <div className="sequence-line" aria-hidden="true"><span /><span /><span /></div>
            <article className="play-step play-step-two">
              <span className="step-number">02</span>
              <div className="step-symbol payment-symbol" aria-hidden="true"><span>R$</span><i>↗</i></div>
              <h3>Cada jogador paga sua parte</h3>
              <p>O PIX Split foi pensado para direcionar o valor da participação à arena, sem cobrança manual pelo organizador.</p>
              <span className="step-status">PIX Split previsto</span>
            </article>
            <div className="sequence-line" aria-hidden="true"><span /><span /><span /></div>
            <article className="play-step play-step-three">
              <span className="step-number">03</span>
              <div className="step-symbol team-symbol" aria-hidden="true"><span>A</span><b>×</b><span>B</span></div>
              <h3>Times com mais equilíbrio</h3>
              <p>O sorteio proposto considera o nível dos jogadores para tirar a formação do par ou ímpar.</p>
              <span className="step-status">Sorteio em 1 toque, planejado</span>
            </article>
          </div>
          <p className="proposal-disclaimer">As funções acima descrevem o produto planejado; ainda não estão disponíveis para uso.</p>
        </section>

        <section aria-labelledby="proof-title" className="proof-section">
          <div className="section-wrap proof-layout">
            <div className="proof-intro">
              <SectionLabel>Confiança sem atalho</SectionLabel>
              <h2 id="proof-title">Prova real entra quando estiver validada.</h2>
              <p>Esta área está reservada para evidências autorizadas do ArenaSync. Não publicamos depoimentos ou resultados sem confirmação.</p>
            </div>
            <div className="proof-list">
              <div className="proof-row"><span className="proof-index">A</span><div><b>Depoimento de organizador</b><p>A inserir com autorização e contexto confirmados.</p></div><span className="proof-pending">Pendente</span></div>
              <div className="proof-row"><span className="proof-index">B</span><div><b>Indicador de impacto</b><p>A publicar depois de uma medição verificável.</p></div><span className="proof-pending">Pendente</span></div>
              <div className="proof-row"><span className="proof-index">C</span><div><b>Selo de segurança ou garantia</b><p>Adicionar somente após validação.</p></div><span className="proof-pending">Pendente</span></div>
            </div>
          </div>
        </section>

        <section aria-labelledby="plans-title" className="plans-section section-wrap" id="planos">
          <div className="section-heading-row plans-heading">
            <div><SectionLabel>Planos em construção</SectionLabel><h2 id="plans-title">Um plano para cada jeito de jogar.</h2></div>
            <p>As faixas abaixo são uma proposta de trabalho. Preços, limites e condições ainda serão definidos.</p>
          </div>
          <div className="plan-lineup">
            {plans.map((plan, index) => (
              <article className={`plan-panel${plan.featured ? " plan-panel-featured" : ""}`} key={plan.id}>
                <div className="plan-topline"><span>{String(index + 1).padStart(2, "0")}</span>{plan.featured && <span className="recommended-tag">Recomendado</span>}</div>
                <h3>{plan.name}</h3>
                <p className="plan-audience">{plan.audience}</p>
                <p className="plan-description">{plan.description}</p>
                <div className="price-placeholder"><span>Preço a definir</span><small>mensalidade não publicada</small></div>
                <ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">↗</span>{feature}</li>)}</ul>
                <PlanInterestButton planId={plan.id} planName={plan.name} featured={!!plan.featured} />
              </article>
            ))}
          </div>
          <p className="plan-disclaimer">Escolher um plano apenas registra seu interesse. Não cria conta nem inicia cobrança.</p>
        </section>

        <section aria-labelledby="faq-title" id="duvidas">
          <div className="faq-section section-wrap">
            <div className="faq-heading"><SectionLabel>Antes da primeira partida</SectionLabel><h2 id="faq-title">O que já sabemos. O que falta definir.</h2><p>As respostas serão atualizadas antes de qualquer contratação.</p></div>
            <div className="faq-list">
              {questions.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}<span aria-hidden="true" className="faq-plus" /></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div aria-labelledby="contact-title" className="contact-section" id="contato" role="region">
            <div className="section-wrap contact-layout">
              <div className="contact-copy">
                <SectionLabel>O próximo jogo começa na organização</SectionLabel>
                <h2 id="contact-title">Quer conhecer o ArenaSync?</h2>
                <p>Deixe seu contato para registrar interesse ou baixe uma lista simples para organizar a próxima partida.</p>
                <div className="contact-aside"><span className="contact-court" aria-hidden="true">A</span><p>Sem preço escondido. Sem contratação. Sem promessa de lançamento antes da hora.</p></div>
              </div>
              <LeadCaptureForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a aria-label="ArenaSync, voltar ao início" className="brand-link" href="#inicio"><BrandMark /></a>
        <p>O seu jogo organizado, a sua quadra lotada.</p>
        <a className="footer-top" href="#inicio">Voltar ao topo ↑</a>
        <small>Prévia do produto em desenvolvimento.</small>
      </footer>
    </div>
  );
}
