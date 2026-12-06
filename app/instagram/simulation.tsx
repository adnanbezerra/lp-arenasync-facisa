"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent, type TouchEvent } from "react";

const landingPage = "/";

const carousel = [
  { src: "/instagram/carousel-1.jpg", alt: "Você organiza a pelada ou trabalha de cobrador?" },
  { src: "/instagram/carousel-2.jpg", alt: "Lista no WhatsApp, PIX cobrado um por um e time tirado no par ou ímpar." },
  { src: "/instagram/carousel-3.jpg", alt: "Até 16 horas por mês perdidas com confirmação e pagamento, estimativa ilustrativa." },
  { src: "/instagram/carousel-4.jpg", alt: "O ArenaSync reúne confirmação, pagamento via PIX e sorteio de times." },
  { src: "/instagram/carousel-5.jpg", alt: "Menos cobrança, mais jogo. Exemplo ilustrativo." },
  { src: "/instagram/carousel-6.jpg", alt: "Seu próximo jogo pode se organizar sozinho. Link na bio." },
];

const stories = [
  { src: "/instagram/story-1.jpg", label: "Sua pelada", alt: "Na sua pelada, quem paga o prejuízo quando alguém falta? Responde aí." },
  { src: "/instagram/story-2.jpg", label: "PIX na hora", alt: "Um link. Todo mundo confirmado. Cada jogador confirma pagando sua parte no PIX." },
  { src: "/instagram/story-3.jpg", label: "Seu jogo", alt: "Story de apresentação do ArenaSync." },
  { src: "/instagram/story-4.jpg", label: "Acesso", alt: "Acesso liberado: 3 meses grátis para os 100 primeiros grupos." },
];

function ArrowLeft() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6" /></svg>;
}

function ArrowRight() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg>;
}

function HeartIcon({ filled = false }: { filled?: boolean }) {
  return <svg aria-hidden="true" className={filled ? "ig-heart-filled" : ""} viewBox="0 0 24 24"><path d="M20.8 8.7c0 4.1-8.8 10.2-8.8 10.2S3.2 12.8 3.2 8.7A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.8 2.7Z" /></svg>;
}

function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return <svg aria-hidden="true" className={filled ? "ig-bookmark-filled" : ""} viewBox="0 0 24 24"><path d="M6 3.8h12v17l-6-4.2-6 4.2v-17Z" /></svg>;
}

export default function InstagramSimulation() {
  const [slide, setSlide] = useState(0);
  const [story, setStory] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [storyReply, setStoryReply] = useState("");
  const [replySent, setReplySent] = useState(false);
  const touchStart = useRef<number | null>(null);

  const moveSlide = useCallback((direction: number) => {
    setSlide((current) => (current + direction + carousel.length) % carousel.length);
  }, []);

  const moveStory = useCallback((direction: number) => {
    setStory((current) => {
      if (current === null) return null;
      const next = current + direction;
      return next < 0 || next >= stories.length ? null : next;
    });
  }, []);

  useEffect(() => {
    if (story === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setStory(null);
      if (event.key === "ArrowRight") moveStory(1);
      if (event.key === "ArrowLeft") moveStory(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("ig-story-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("ig-story-open");
    };
  }, [moveStory, story]);

  function handleTouchEnd(event: TouchEvent) {
    if (touchStart.current === null) return;
    const difference = event.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(difference) > 45) moveSlide(difference < 0 ? 1 : -1);
    touchStart.current = null;
  }

  function openStory(index: number) {
    setStoryReply("");
    setReplySent(false);
    setStory(index);
  }

  function sendStoryReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (storyReply.trim()) setReplySent(true);
  }

  return (
    <main className="ig-page">
      <header className="ig-topbar">
        <Link aria-label="ArenaSync, voltar à Landing Page" className="ig-wordmark" href={landingPage}>
          <span className="ig-brand-symbol" aria-hidden="true">A</span>ArenaSync
        </Link>
        <span className="ig-demo-label">Perfil simulado para demonstração</span>
        <Link className="ig-top-link" href={landingPage}>Abrir Landing Page <span aria-hidden="true">↗</span></Link>
      </header>

      <div className="ig-profile-wrap">
        <section className="ig-profile" aria-label="Perfil ArenaSync">
          <div className="ig-avatar-ring"><div className="ig-avatar"><span className="ig-brand-symbol" aria-hidden="true">A</span></div></div>
          <div className="ig-profile-info">
            <div className="ig-profile-title">
              <h1>arenasync</h1>
              <Link className="ig-follow-button" href={landingPage}>Conhecer proposta</Link>
              <span aria-hidden="true" className="ig-more-button">···</span>
            </div>
            <dl className="ig-stats">
              <div><dt>2</dt><dd>publicações</dd></div>
              <div><dt>—</dt><dd>seguidores</dd></div>
              <div><dt>—</dt><dd>seguindo</dd></div>
            </dl>
            <div className="ig-bio">
              <strong>ArenaSync · organização de jogos</strong>
              <span>Menos cobrança no grupo. Mais jogo na quadra. ⚽</span>
              <span>Confirmações, PIX e times em um só lugar.</span>
              <Link href={landingPage}>Landing Page oficial <span aria-hidden="true">↗</span></Link>
              <small>Produto em desenvolvimento · demonstração acadêmica</small>
            </div>
          </div>
        </section>

        <section className="ig-stories" aria-label="Stories do ArenaSync">
          {stories.map((item, index) => (
            <button className="ig-story-button" key={item.src} onClick={() => openStory(index)} type="button">
              <span className="ig-story-ring"><span className="ig-story-thumb"><Image alt="" height={108} src={item.src} width={108} /></span></span>
              <span>{item.label}</span>
            </button>
          ))}
        </section>

        <nav className="ig-post-tabs" aria-label="Conteúdo do perfil">
          <span className="ig-tab-active"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg>PUBLICAÇÕES</span>
          <span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm5 4 4 4-4 4V8Z" /></svg>MARCADOS</span>
        </nav>

        <section className="ig-feed" aria-label="Publicações do ArenaSync">
          <article className="ig-post-card">
            <header className="ig-post-header">
              <div className="ig-post-avatar"><span className="ig-brand-symbol" aria-hidden="true">A</span></div>
              <div><strong>arenasync</strong><small>Organize a pelada. Curta o jogo.</small></div>
              <span aria-hidden="true" className="ig-more-button">···</span>
            </header>
            <div
              aria-label={`Carrossel, imagem ${slide + 1} de ${carousel.length}. Use as setas para navegar.`}
              className="ig-carousel"
              onTouchEnd={handleTouchEnd}
              onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
              role="group"
            >
              <Image alt={carousel[slide].alt} className="ig-carousel-image" height={1350} priority src={carousel[slide].src} width={1080} />
              <span className="ig-slide-count">{slide + 1}/{carousel.length}</span>
              {slide > 0 && <button aria-label="Imagem anterior" className="ig-carousel-arrow ig-carousel-prev" onClick={() => moveSlide(-1)} type="button"><ArrowLeft /></button>}
              {slide < carousel.length - 1 && <button aria-label="Próxima imagem" className="ig-carousel-arrow ig-carousel-next" onClick={() => moveSlide(1)} type="button"><ArrowRight /></button>}
            </div>
            <div className="ig-dots" aria-label="Escolher imagem do carrossel">
              {carousel.map((image, index) => <button aria-label={`Ver imagem ${index + 1}`} aria-pressed={slide === index} className={slide === index ? "ig-dot ig-dot-active" : "ig-dot"} key={image.src} onClick={() => setSlide(index)} type="button" />)}
            </div>
            <div className="ig-post-actions">
              <div>
                <button aria-label={liked ? "Descurtir publicação" : "Curtir publicação"} aria-pressed={liked} className="ig-icon-button" onClick={() => setLiked(!liked)} type="button"><HeartIcon filled={liked} /></button>
                <span aria-hidden="true" className="ig-icon-button ig-comment-icon"><svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.8 7.3L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" /></svg></span>
                <Link aria-label="Abrir Landing Page" className="ig-icon-button ig-share-icon" href={landingPage}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" /></svg></Link>
              </div>
              <button aria-label={saved ? "Remover dos salvos" : "Salvar publicação"} aria-pressed={saved} className="ig-icon-button" onClick={() => setSaved(!saved)} type="button"><BookmarkIcon filled={saved} /></button>
            </div>
            <p className="ig-likes">{liked ? "Você e outras pessoas curtiram" : "Curtido por organizadores de jogos"}</p>
            <p className="ig-caption"><strong>arenasync</strong> Você organiza a pelada ou trabalha de cobrador? Deslize e veja uma proposta para deixar o grupo mais leve. <span>#ArenaSync #FutebolAmador</span></p>
            <Link className="ig-post-cta" href={landingPage}>Saiba mais <span aria-hidden="true">↗</span></Link>
            <small className="ig-post-time">PUBLICAÇÃO DE DEMONSTRAÇÃO</small>
          </article>
        </section>

        <section className="ig-grid-section" aria-label="Prévia das publicações">
          <h2>Mais do ArenaSync</h2>
          <div className="ig-grid">
            {carousel.map((item, index) => (
              <button aria-label={`Abrir carrossel na imagem ${index + 1}`} className="ig-grid-tile" key={item.src} onClick={() => { setSlide(index); document.querySelector(".ig-post-card")?.scrollIntoView({ behavior: "smooth", block: "center" }); }} type="button">
                <Image alt={item.alt} height={540} src={item.src} width={432} />
                <span>{index + 1}<span aria-hidden="true">/ 6</span></span>
              </button>
            ))}
            <Link aria-label="Abrir Landing Page pela peça de lançamento" className="ig-grid-tile" href={landingPage}>
              <Image alt="Flyer ArenaSync: seu jogo agora no controle" height={540} src="/instagram/flyer-lancamento.jpg" width={432} />
              <span className="ig-grid-link-badge">Saiba mais ↗</span>
            </Link>
          </div>
        </section>
        <footer className="ig-footer"><span>Simulação acadêmica do perfil ArenaSync</span><Link href={landingPage}>Visitar a Landing Page <span aria-hidden="true">↗</span></Link></footer>
      </div>

      {story !== null && (
        <div className="ig-story-backdrop" onClick={() => setStory(null)} role="presentation">
          <div aria-label={`Story ${story + 1} de ${stories.length}`} aria-modal="true" className="ig-story-viewer" onClick={(event) => event.stopPropagation()} role="dialog">
            <button aria-label="Fechar stories" className="ig-story-close" onClick={() => setStory(null)} type="button">×</button>
            <div className="ig-story-progress" aria-hidden="true">{stories.map((item, index) => <span className={index <= story ? "ig-progress-segment ig-progress-done" : "ig-progress-segment"} key={item.src} />)}</div>
            <div className="ig-story-account"><span className="ig-story-mini-avatar"><span className="ig-brand-symbol" aria-hidden="true">A</span></span><strong>arenasync</strong><small>{story + 1} h</small></div>
              <div className="ig-story-art">
                <Image alt={stories[story].alt} className="ig-story-image" height={1920} priority src={stories[story].src} width={1080} />
                {story === 0 && (
                  <form className="ig-story-reply" onSubmit={sendStoryReply}>
                    <label className="visually-hidden" htmlFor="ig-story-reply">Sua resposta para o Story</label>
                    <input autoComplete="off" id="ig-story-reply" maxLength={120} onChange={(event) => setStoryReply(event.target.value)} placeholder="Escreva sua resposta…" value={storyReply} />
                    <button disabled={!storyReply.trim() || replySent} type="submit">{replySent ? "Enviada" : "Enviar"}</button>
                    {replySent && <span aria-live="polite">Resposta registrada nesta simulação.</span>}
                  </form>
                )}
              </div>
            <button aria-label="Story anterior" className="ig-story-nav ig-story-prev" onClick={() => moveStory(-1)} type="button"><ArrowLeft /></button>
            <button aria-label="Próximo story" className="ig-story-nav ig-story-next" onClick={() => moveStory(1)} type="button"><ArrowRight /></button>
            <Link className="ig-story-link" href={landingPage}>Conheça a proposta <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="ig-story-hint">Use as setas do teclado ou clique nas laterais para navegar</p>
        </div>
      )}
    </main>
  );
}
