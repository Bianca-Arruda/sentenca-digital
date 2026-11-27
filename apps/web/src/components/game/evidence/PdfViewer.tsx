
"use client";

import { useEffect, useRef } from "react";
import type { CaseEvidence } from "@/types/case";
import { renderLegalTerms } from "./LegalTerms";
import { toFileName } from "./evidenceUtils";

type PdfViewerProps = {
  evidence: CaseEvidence;
  lines: string[];
  clueRevealed: boolean;
  lensActive: boolean;
  hasSelection: boolean;
  enableLens: boolean;
  onLensAction: () => void;
};

export function PdfViewer({
  evidence,
  lines,
  clueRevealed,
  lensActive,
  hasSelection,
  enableLens,
  onLensAction,
}: PdfViewerProps) {
  const metadata = evidence.metadata;
  const revealedClueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!clueRevealed) return;

    const timeout = window.setTimeout(() => {
      revealedClueRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 150);

    return () => window.clearTimeout(timeout);
  }, [clueRevealed]);

  return (
    <div className="pdf-viewer">
      <div className="pdf-toolbar">
        <div className="pdf-toolbar-left">
          <span className="pdf-icon">PDF</span>
          <strong>
            {evidence.fileName || toFileName(evidence.title, "pdf")}
          </strong>
        </div>

        <div className="pdf-toolbar-right">
          {enableLens && evidence.hiddenClue && (
            <button
              type="button"
              className={`pdf-lens-action ${
                !clueRevealed && (!lensActive || hasSelection)
                  ? "evidence-lens-pulse"
                  : ""
              }`}
              onMouseDown={(event) => event.preventDefault()}
              onClick={onLensAction}
              disabled={clueRevealed || (lensActive && !hasSelection)}
              aria-label={
                clueRevealed
                  ? "Pista revelada"
                  : !lensActive
                    ? "Ativar Modo Lente"
                    : !hasSelection
                      ? "Selecione um trecho do documento"
                      : "Analisar trecho selecionado"
              }
            >
              {clueRevealed
                ? "PISTA REVELADA"
                : !lensActive
                  ? "ATIVAR MODO LENTE"
                  : !hasSelection
                    ? "SELECIONE UM TRECHO"
                    : "ANALISAR TRECHO"}
            </button>
          )}

          <span>◀</span>
          <span>1 / 1</span>
          <span>▶</span>
          <span>⛶</span>
        </div>
      </div>

      <div className="pdf-workspace">
        <div className="pdf-page">
          <div className="pdf-page-header">
            <div>
              <strong>
                {metadata?.institution || "INSTITUIÇÃO NÃO INFORMADA"}
              </strong>
              <small>
                {metadata?.documentLabel || "DOCUMENTO DIGITAL"}
              </small>
            </div>

            <span>{metadata?.status || "REGISTRO"}</span>
          </div>

          <div className="pdf-page-rule" />

          <h1>{evidence.title}</h1>

          <div className="pdf-metadata">
            <div>
              <span>PROCESSO / REFERÊNCIA</span>
              <strong>{metadata?.processNumber || "Não informado"}</strong>
            </div>

            <div>
              <span>DOCUMENTO</span>
              <strong>{metadata?.documentLabel || evidence.title}</strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong>{metadata?.status || "Não informado"}</strong>
            </div>
          </div>

          <p className="pdf-description">{evidence.description}</p>

          <div className="pdf-document-body evidence-readable-content">
            {lines.map((line, index) => (
              <p key={`${line}-${index}`}>
                {renderLegalTerms(line || "\u00A0")}
              </p>
            ))}
          </div>

          { enableLens && evidence.hiddenClue && (
            <>
              <div
                className="revealed-clue-container"
                ref={revealedClueRef}
              >
                {clueRevealed && (
                  <div className="justina-clue-reveal">
                    <div
                      className="case-guide-character"
                      role="img"
                      aria-label="JU-STINA, assistente de investigação jurídica"
                    >
                      <div className="assistant">
                        <div className="assistant-hair">
                          <span className="hair-left" />
                          <span className="hair-right" />
                        </div>

                        <div className="assistant-face">
                          <span className="eye eye-left" />
                          <span className="eye eye-right" />
                          <span className="nose" />
                          <span className="mouth" />
                        </div>

                        <div className="assistant-neck" />

                        <div className="assistant-body">
                          <div className="shirt" />
                          <div className="jacket-left" />
                          <div className="jacket-right" />
                          <div className="badge">J</div>
                        </div>

                        <div className="assistant-arm assistant-arm-left" />
                        <div className="assistant-arm assistant-arm-right" />

                        <div className="assistant-folder">
                          <span>§</span>
                        </div>
                      </div>
                    </div>

                    <div className="case-guide-dialog">
                      <div className="case-guide-header">
                        <div className="case-guide-name">JU-STINA</div>
                        <span className="case-guide-role">
                          ASSISTENTE DE INVESTIGAÇÃO
                        </span>
                      </div>

                      <div className="case-guide-message">
                        <p>Encontramos algo importante!</p>

                        <p>
                          A análise revelou uma informação que estava
                          escondida no documento. Ela deve ser considerada
                          junto com as demais evidências antes da decisão.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`pdf-hidden-area ${
                  clueRevealed ? "revealed" : ""
                }`}
              >
                {clueRevealed ? (
                  <>
                    <strong>PISTA DETECTADA</strong>
                    <span>{evidence.hiddenClue}</span>
                  </>
                ) : (
                  <span className="pdf-hidden-text">
                    conteúdo aparentemente ilegível
                  </span>
                )}
              </div>
            </>
          )}

          <div className="pdf-signature">
            <span>________________________________</span>
            <strong>
              {metadata?.institution || "IDENTIFICAÇÃO NÃO INFORMADA"}
            </strong>
            <small>
              {metadata?.sourceLabel ||
                "Material disponibilizado para investigação"}
            </small>
          </div>

          <div className="pdf-page-number">Página 1 de 1</div>
        </div>
      </div>
    </div>
  );
}
