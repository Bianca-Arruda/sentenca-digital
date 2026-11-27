
import type { CaseEvidence } from "@/types/case";

type ImageViewerProps = {
  evidence: CaseEvidence;
};

export function ImageViewer({ evidence }: ImageViewerProps) {
  const metadata = evidence.metadata;

  return (
    <section className="camera-viewer">
      <header className="camera-toolbar">
        <div>
          <strong>REGISTRO DE CÂMERA</strong>
          <span>SIMULAÇÃO DIDÁTICA</span>
        </div>

        <span className="camera-status">
          <i />
          REPRODUÇÃO
        </span>
      </header>

      <div className="camera-image-area">
        {evidence.fileUrl ? (
          <img
            src={evidence.fileUrl}
            alt="Imagem simulada de câmera de segurança em uma estação de metrô"
          />
        ) : (
          <div className="camera-image-missing">
            IMAGEM NÃO DISPONÍVEL
          </div>
        )}

        <div className="camera-overlay">
          <span>{metadata?.institution || "ESTAÇÃO DE METRÔ"}</span>
          <span>{metadata?.date || "REGISTRO SIMULADO"}</span>
        </div>

        <div className="camera-footer-overlay">
          <span>CÂMERA: {metadata?.documentLabel || "CAM-01"}</span>
          <span>ANÁLISE DE IMAGEM</span>
        </div>
      </div>

      <div className="camera-description">
        <strong>{evidence.title}</strong>
        <p>{evidence.description}</p>
        <small>
          {metadata?.sourceLabel ||
            "Representação visual simulada para fins educativos."}
        </small>
      </div>
    </section>
  );
}
