
"use client";

import { useEffect, useRef, useState } from "react";

const bootLines = [
  "ABRINDO ARQUIVO DO JOGO...",
  "CARREGANDO CENÁRIO JUDICIAL...",
  "ANALISANDO EVIDÊNCIAS...",
  "PREPARANDO OS CASOS...",
  "SUA INVESTIGAÇÃO ESTÁ PRONTA!",
];

export function BootScreen({ onReady }: { onReady: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const onReadyRef = useRef(onReady);

  onReadyRef.current = onReady;

  const progress = Math.round(
    (lines.length / bootLines.length) * 100
  );

  useEffect(() => {
    let index = 0;
    let readyTimer: number | undefined;

    const timer = window.setInterval(() => {
      setLines((current) => [...current, bootLines[index]]);
      index += 1;

      if (index >= bootLines.length) {
        window.clearInterval(timer);

        readyTimer = window.setTimeout(() => {
          onReadyRef.current();
        }, 1200);
      }
    }, 750);

    return () => {
      window.clearInterval(timer);

      if (readyTimer !== undefined) {
        window.clearTimeout(readyTimer);
      }
    };
  }, []);

  return (
    <main className="login-screen boot-screen">
      <div className="login-window boot-window">
        <div className="window-titlebar">
          <div className="window-title">
            <span className="window-icon">⚖</span>
            <span>SENTENÇA DIGITAL - INICIALIZAÇÃO</span>
          </div>

          <div className="window-controls">
            <span className="window-control">_</span>
            <span className="window-control">□</span>
            <span className="window-control close">×</span>
          </div>
        </div>

        <div className="login-body boot-body">
          <div className="boot-game-tag">
             JOGO DE INVESTIGAÇÃO INTERATIVA
          </div>

          <h1 className="boot-title">SENTENÇA DIGITAL</h1>

          <p className="boot-subtitle">
            UMA AVENTURA ENTRE JUSTIÇA E TECNOLOGIA
          </p>

          <div className="boot-scene">
            <div className="boot-scene-item">
              <span className="boot-scene-icon">📂</span>
              <span>ABRIR CASOS</span>
            </div>

            <div className="boot-scene-item">
              <span className="boot-scene-icon">📄</span>
              <span>ANALISAR PROVAS</span>
            </div>

            <div className="boot-scene-item">
              <span className="boot-scene-icon">⚖</span>
              <span>DECIDIR</span>
            </div>
          </div>

          <div className="boot-story">
            <span className="boot-story-label">SUA MISSÃO</span>
            <p>
              Investigue situações envolvendo inteligência artificial,
              examine provas e tome decisões que podem mudar o futuro
              da justiça.
            </p>
          </div>

          <div className="boot-loading">
            <div className="boot-loading-header">
              <span>PREPARANDO A INVESTIGAÇÃO</span>
              <span>{progress}%</span>
            </div>

            <div className="boot-loading-track">
              <div
                className="boot-loading-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="boot-messages" aria-live="polite">
              {lines.map((line, index) => (
                <div
                  key={index}
                  className={
                    index === bootLines.length - 1
                      ? "boot-message boot-message-success"
                      : "boot-message"
                  }
                >
                  <span>›</span> {line}
                </div>
              ))}

              {lines.length === 0 && (
                <div className="boot-message boot-message-wait">
                  › AGUARDANDO INICIALIZAÇÃO...
                </div>
              )}
            </div>
          </div>

          <div className="boot-hint">
            PREPARE-SE PARA INVESTIGAR E DECIDIR
          </div>
        </div>
      </div>

      <div className="crt-vignette" />
    </main>
  );
}
