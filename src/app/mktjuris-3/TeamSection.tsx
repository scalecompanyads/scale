"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import "./mktjuris-team.css";

// Dobra "time": a foto da equipe de fundo, com parallax, e um título só.
// Logo abaixo vêm os três pilares (PilaresSection), que fecham a ideia.
// O parallax move a foto em até `RANGE` px conforme a seção atravessa a
// tela (mesma lógica do ParallaxImage do institucional), e respeita
// prefers-reduced-motion.
const RANGE = 110;

export function TeamSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const update = () => {
      const rect = track.getBoundingClientRect();
      const centro = rect.top + rect.height / 2;
      const progresso = Math.max(-1, Math.min(1, (centro - window.innerHeight / 2) / window.innerHeight));
      track.style.transform = `translate3d(0, ${progresso * RANGE}px, 0)`;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="mj-team" id="time" aria-labelledby="mj-team-title">
      <div className="mj-team__media" aria-hidden="true">
        <div ref={trackRef} className="mj-team__track">
          <Image
            src="/equipe.jpeg"
            alt=""
            fill
            quality={90}
            sizes="100vw"
            className="mj-team__img"
          />
        </div>
        <div className="mj-team__shade" />
      </div>

      <h2 id="mj-team-title" className="mj-team__title">
        Crescimento feito por <span className="mj-team__accent">pessoas reais</span>.
      </h2>
    </section>
  );
}
