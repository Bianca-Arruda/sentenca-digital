
import type { CaseEvidence } from "@/types/case";
import { renderLegalTerms } from "./LegalTerms";

type GenericViewerProps = {
  evidence: CaseEvidence;
  lines: string[];
};

export function GenericViewer({
  evidence,
  lines,
}: GenericViewerProps) {
  return (
    <div className="generic-viewer">
      <div className="document-header">
        <strong>{evidence.title}</strong>
        <span>SOMENTE LEITURA</span>
      </div>

      {evidence.metadata?.sourceLabel && (
        <small>{evidence.metadata.sourceLabel}</small>
      )}

      <p>{evidence.description}</p>

      <div className="document-rule" />

      <div className="evidence-readable-content">
        {lines.map((line, index) => (
          <p key={`${line}-${index}`}>
            <span className="line-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            {renderLegalTerms(line)}
          </p>
        ))}
      </div>
    </div>
  );
}
