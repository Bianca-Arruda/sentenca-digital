
import type { CaseEvidence } from "@/types/case";
import { renderLegalTerms } from "./LegalTerms";

type EmailViewerProps = {
  evidence: CaseEvidence;
  lines: string[];
  clueRevealed: boolean;
};

export function EmailViewer({
  evidence,
  lines,
  clueRevealed,
}: EmailViewerProps) {
  const metadata = evidence.metadata;

  return (
    <>
      <div className="email-client">
        <div className="email-topbar">
          <strong>✉ MENSAGENS</strong>

          <div>
            <span>↩</span>
            <span>↪</span>
            <span>🗑</span>
            <span>⋮</span>
          </div>
        </div>

        <div className="email-main">
          <aside className="email-sidebar">
            <div>📥 Entrada</div>
            <div>📤 Enviados</div>
            <div>📁 Arquivados</div>
            <div>⚠ Suspeitos</div>
          </aside>

          <section className="email-message">
            <div className="email-subject">
              <h2>{evidence.title}</h2>
              <span>⚠</span>
            </div>

            <div className="email-header">
              <div className="email-avatar">MKT</div>

              <div className="email-fields">
                <div>
                  <strong>DE:</strong>
                  <span>{metadata?.sender || "Não informado"}</span>
                </div>

                <div>
                  <strong>PARA:</strong>
                  <span>{metadata?.recipient || "Não informado"}</span>
                </div>

                <div>
                  <strong>DATA:</strong>
                  <span>{metadata?.date || "Não informada"}</span>
                </div>
              </div>
            </div>

            <div className="email-rule" />


<div className="email-body evidence-readable-content">
  {lines.map((line, index) => (
    <p key={`${line}-${index}`}>
      {renderLegalTerms(line || "\u00A0")}
    </p>
  ))}

  {metadata?.assistantMessage && (
    <div className="justina-clue-reveal email-justina-reveal">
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
          <p>Precisamos observar um detalhe nesta comunicação!</p>
          <p>{metadata.assistantMessage}</p>
        </div>
      </div>
    </div>
  )}
</div>


            {evidence.hiddenClue && (
              <div
                className={`email-hidden-area ${
                  clueRevealed ? "revealed" : ""
                }`}
              >
                {clueRevealed ? (
                  <>
                    <strong>🔍 CABEÇALHO OCULTO</strong>
                    <span>{evidence.hiddenClue}</span>
                  </>
                ) : (
                  <span>[ espaço aparentemente vazio ]</span>
                )}
              </div>
            )}
          </section>
        </div>
      </div>


    </>
  );
}
