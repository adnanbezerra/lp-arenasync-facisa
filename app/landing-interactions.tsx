"use client";

import { useEffect, useState, type FormEvent } from "react";

const sampleSchedule: Record<string, { time: string; state: "open" | "booked"; label: string }[]> = {
  Seg: [
    { time: "18h", state: "open", label: "Horário livre" },
    { time: "19h", state: "booked", label: "Jogo da turma" },
    { time: "20h", state: "open", label: "Horário livre" },
  ],
  Ter: [
    { time: "18h", state: "booked", label: "Reserva da quadra" },
    { time: "19h", state: "open", label: "Horário livre" },
    { time: "20h", state: "booked", label: "Jogo da turma" },
  ],
  Qua: [
    { time: "18h", state: "open", label: "Horário livre" },
    { time: "19h", state: "open", label: "Horário livre" },
    { time: "20h", state: "booked", label: "Jogo da turma" },
  ],
  Qui: [
    { time: "18h", state: "booked", label: "Reserva da quadra" },
    { time: "19h", state: "open", label: "Horário livre" },
    { time: "20h", state: "open", label: "Horário livre" },
  ],
  Sex: [
    { time: "18h", state: "open", label: "Horário livre" },
    { time: "19h", state: "booked", label: "Jogo da turma" },
    { time: "20h", state: "booked", label: "Reserva da quadra" },
  ],
  Sáb: [
    { time: "9h", state: "booked", label: "Jogo da turma" },
    { time: "10h", state: "open", label: "Horário livre" },
    { time: "11h", state: "open", label: "Horário livre" },
  ],
  Dom: [
    { time: "9h", state: "open", label: "Horário livre" },
    { time: "10h", state: "booked", label: "Reserva da quadra" },
    { time: "11h", state: "open", label: "Horário livre" },
  ],
};

const weekdays = Object.keys(sampleSchedule);

export function SchedulePreview() {
  const [selectedDay, setSelectedDay] = useState("Sáb");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  return (
    <div className="schedule-board">
      <div className="board-topline">
        <div><span className="board-dot" /><span>AGENDA DA QUADRA</span></div>
        <span className="simulation-badge">Exemplo</span>
      </div>
      <div className="board-title-row"><div><p>Society 01</p><h2>Escolha o dia do jogo</h2></div></div>
      <div aria-label="Selecionar dia" className="weekday-list" role="group">
        {weekdays.map((day) => (
          <button
            aria-pressed={selectedDay === day}
            className={selectedDay === day ? "weekday-button weekday-selected" : "weekday-button"}
            key={day}
            onClick={() => { setSelectedDay(day); setSelectedTime(null); }}
            type="button"
          >{day}</button>
        ))}
      </div>
      <div aria-label={`Horários ilustrativos para ${selectedDay}`} className="time-list">
        {sampleSchedule[selectedDay].map((slot) => {
          const open = slot.state === "open";
          const selected = selectedTime === slot.time;

          return (
            <button
              aria-pressed={selected}
              className={`time-slot ${open ? "time-open" : "time-booked"}${selected ? " time-selected" : ""}`}
              disabled={!open}
              key={`${selectedDay}-${slot.time}`}
              onClick={() => setSelectedTime(slot.time)}
              type="button"
            >
              <span className="slot-time">{slot.time}</span>
              <span className="slot-label">{selected ? "Horário selecionado" : slot.label}</span>
              <span aria-hidden="true" className="slot-marker">{selected ? "✓" : open ? "+" : "·"}</span>
            </button>
          );
        })}
      </div>
      <div className="board-legend"><span><i className="legend-open" />Livre</span><span><i className="legend-booked" />Ocupado</span></div>
      <p aria-live="polite" className="board-footnote">
        {selectedTime ? `${selectedDay}, ${selectedTime}: reservado para sua partida.` : "Escolha um horário livre para reservar a quadra."}
      </p>
    </div>
  );
}

export function PlanInterestButton({ planId, planName, featured }: { planId: string; planName: string; featured: boolean }) {
  function selectPlan() {
    window.dispatchEvent(new CustomEvent("arenasync:select-plan", { detail: { planId, planName } }));
  }

  return (
    <a className={featured ? "button button-primary plan-button" : "button button-outline plan-button"} href="#contato" onClick={selectPlan}>
      Testar grátis <span className="visually-hidden">no plano {planName}</span><span aria-hidden="true">↗</span>
    </a>
  );
}

type LeadIntent = "trial" | "guide";
type Audience = "organizer" | "arena";

export function LeadCaptureForm() {
  const [intent, setIntent] = useState<LeadIntent>("guide");
  const [audience, setAudience] = useState<Audience>("organizer");
  const [selectedPlan, setSelectedPlan] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "pending" | "success" | "error"; message: string }>({ kind: "idle", message: "" });

  useEffect(() => {
    const handlePlanSelection = (event: Event) => {
      const detail = (event as CustomEvent<{ planId: string; planName: string }>).detail;
      setSelectedPlan(detail.planId);
      setIntent("trial");
    };

    window.addEventListener("arenasync:select-plan", handlePlanSelection);
    return () => window.removeEventListener("arenasync:select-plan", handlePlanSelection);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ kind: "pending", message: "Enviando seus dados…" });

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      company: data.get("company"),
      audience,
      selectedPlan: selectedPlan || null,
      intent,
      consent: data.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { message?: string };

      if (!response.ok) {
        setStatus({ kind: "error", message: result.message ?? "Não foi possível enviar. Tente novamente." });
        return;
      }

      form.reset();
      setStatus({
        kind: "success",
        message: intent === "guide" ? "Pronto. Seu guia está disponível para baixar." : "Seu cadastro para o teste grátis foi recebido.",
      });
      if (intent === "guide") {
        setAudience("organizer");
      }
    } catch {
      setStatus({ kind: "error", message: "O cadastro não concluiu. Confira sua conexão e tente de novo." });
    }
  }

  return (
    <div className="lead-panel">
      <div className="lead-tabs" role="group" aria-label="Escolha o que deseja fazer">
        <button aria-pressed={intent === "guide"} className={intent === "guide" ? "lead-tab lead-tab-active" : "lead-tab"} onClick={() => { setIntent("guide"); setStatus({ kind: "idle", message: "" }); }} type="button">Baixar guia gratuito</button>
        <button aria-pressed={intent === "trial"} className={intent === "trial" ? "lead-tab lead-tab-active" : "lead-tab"} onClick={() => { setIntent("trial"); setStatus({ kind: "idle", message: "" }); }} type="button">Começar teste grátis</button>
      </div>
      <form className="lead-form" onSubmit={handleSubmit}>
        <fieldset className="audience-fieldset">
          <legend>Quero organizar como</legend>
          <label className={audience === "organizer" ? "choice-label choice-selected" : "choice-label"}>
            <input checked={audience === "organizer"} name="audience" onChange={() => setAudience("organizer")} type="radio" value="organizer" />
            <span>Organizador</span>
          </label>
          <label className={audience === "arena" ? "choice-label choice-selected" : "choice-label"}>
            <input checked={audience === "arena"} name="audience" onChange={() => setAudience("arena")} type="radio" value="arena" />
            <span>Quadra / arena</span>
          </label>
        </fieldset>
        <div className="form-grid">
          <label className="form-field form-field-wide" htmlFor="lead-name">Seu nome
            <input autoComplete="name" id="lead-name" maxLength={120} name="name" placeholder="Seu nome" required />
          </label>
          <label className="form-field" htmlFor="lead-email">E-mail
            <input autoComplete="email" id="lead-email" maxLength={254} name="email" placeholder="voce@email.com" required type="email" />
          </label>
          <label className="form-field" htmlFor="lead-phone">WhatsApp
            <input autoComplete="tel" id="lead-phone" maxLength={32} name="phone" placeholder="DDD + número" required type="tel" />
          </label>
          {audience === "arena" && (
            <label className="form-field form-field-wide" htmlFor="lead-company">Nome da quadra ou arena
              <input autoComplete="organization" id="lead-company" maxLength={160} name="company" placeholder="Nome do espaço" />
            </label>
          )}
        </div>
        {selectedPlan && <p className="selected-plan-note">Plano escolhido: <strong>{selectedPlan === "starter" ? "Essencial" : selectedPlan === "pro" ? "Pro" : "Arena+"}</strong>. 3 meses grátis, sem cartão.</p>}
        <label className="consent-field">
          <input name="consent" required type="checkbox" />
          <span>Autorizo o uso dos meus dados para registrar este pedido e receber novidades do ArenaSync.</span>
        </label>
        <button className="button button-primary form-submit" disabled={status.kind === "pending"} type="submit">
          {status.kind === "pending" ? "Enviando…" : intent === "guide" ? "Cadastrar e baixar guia" : "Começar teste grátis"}<span aria-hidden="true">↗</span>
        </button>
        <p aria-live="polite" className={`form-status form-status-${status.kind}`} role={status.kind === "error" ? "alert" : "status"}>{status.message}</p>
        {status.kind === "success" && intent === "guide" && (
          <a className="guide-download" download href="/ArenaSync-Guia-da-pelada-sem-perrengue.pdf">Baixar guia da pelada sem perrengue (PDF) <span aria-hidden="true">↓</span></a>
        )}
        <p className="privacy-note">Seus dados são usados para iniciar o teste grátis ou entregar o material solicitado.</p>
      </form>
    </div>
  );
}
