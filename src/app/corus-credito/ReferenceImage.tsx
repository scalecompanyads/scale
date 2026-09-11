"use client";

import { useEffect, useState } from "react";
import { ImageIcon, ZoomIn, X } from "lucide-react";

type Props = {
  /** Caminho da imagem (ex.: "/corus/referencia-05.jpg"). Se vazio, mostra o placeholder. */
  src?: string;
  label: string;
};

export function ReferenceImage({ src, label }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Gatilho: cada arte abre individualmente */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ampliar: ${label}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        {src ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={label}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
              <span className="flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur">
                <ZoomIn className="h-4 w-4" /> Ampliar
              </span>
            </span>
          </>
        ) : (
          <span className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-white/20 p-6 text-center transition-colors group-hover:border-blue-500/40 group-hover:bg-blue-500/[0.04]">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5">
              <ImageIcon className="h-5 w-5 text-blue-400" />
            </span>
            <span className="text-sm font-medium text-white/70">{label}</span>
            <span className="text-xs text-white/35">Inserir imagem</span>
          </span>
        )}
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:right-6 sm:top-6"
            aria-label="Fechar"
          >
            <X className="h-4 w-4" /> Fechar
          </button>

          {src ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={label}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[88vh] max-w-full rounded-lg object-contain shadow-2xl"
              />
            </>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex aspect-[3/4] max-h-[80vh] w-auto flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-white/25 bg-white/[0.03] p-10 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
                <ImageIcon className="h-7 w-7 text-blue-400" />
              </div>
              <p className="text-base font-medium text-white/80">{label}</p>
              <p className="text-sm text-white/40">Inserir imagem</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
