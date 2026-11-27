
"use client";

import { useEffect, useRef } from "react";
import type { CaseEvidence } from "@/types/case";
import { renderLegalTerms } from "./LegalTerms";
import { toFileName } from "./evidenceUtils";

type TerminalViewerProps = {
  evidence: CaseEvidence;
  lines: string[];
  visibleLines: number;
  clueRevealed: boolean;
};

export function TerminalViewer({
  evidence,
  lines,
  visibleLines,
  clueRevealed,
}: TerminalViewerProps) {
  const terminalContentRef = useRef<HTMLDivElement>(null);
  const metadata = evidence.metadata;

  const terminalName =
    metadata?.institution || "TERMINAL DE REGISTROS";

  const terminalUser = "analista@evidencia:~$";

  useEffect(() => {
    const terminal = terminalContentRef.current;

    if (!terminal) return;

    terminal.scrollTo({
      top: terminal.scrollHeight,
      behavior: "smooth",
    });
  }, [visibleLines]);

  return (
    <div className="terminal-viewer">
      <div className="terminal-titlebar">
        <div>
          <span className="terminal-dot red" />
          <span className="terminal-dot yellow" />
          <span className="terminal-dot green" />
        </div>

        <strong>
          {terminalName} —{" "}
          {evidence.fileName || toFileName(evidence.title, "log")}
        </strong>

        <span>SOMENTE LEITURA</span>
      </div>

      <div className="terminal-content" ref={terminalContentRef}>
        <div className="terminal-command">
          {terminalUser} cat {toFileName(evidence.title, "log")}
        </div>

        <div className="terminal-system">
          [SYSTEM] carregando registro de auditoria...
        </div>

        <div className="terminal-system">
          [SYSTEM] acesso somente leitura autorizado.
        </div>

        <div className="evidence-readable-content">
          {lines.slice(0, visibleLines).map((line, index) => (
            <div className="terminal-line" key={`${line}-${index}`}>
              <span className="terminal-number">
                {String(index + 1).padStart(3, "0")}
              </span>

              <span>{renderLegalTerms(line || " ")}</span>
            </div>
          ))}
        </div>

        {visibleLines < lines.length && (
          <div className="terminal-cursor">█</div>
        )}

        {visibleLines >= lines.length && evidence.hiddenClue && (
          <div
            className={`terminal-hidden-area ${
              clueRevealed ? "revealed" : ""
            }`}
          >
            {clueRevealed ? (
              <>
                <div>⚠ ANOMALIA ENCONTRADA</div>
                <strong>{evidence.hiddenClue}</strong>
              </>
            ) : (
              <span>[ análise de integridade: OK ]</span>
            )}
          </div>
        )}

        {visibleLines >= lines.length && (
          <div className="terminal-prompt">
            {terminalUser} █
          </div>
        )}
      </div>
    </div>
  );
}
