
import "./MetroCameraViewer.css";
import type { CaseEvidence } from "@/types/case";

type MetroCameraViewerProps = {
  evidence: CaseEvidence;
};

const passengers = [
  {
    id: "P-001",
    age: "25–34 anos",
    gender: "Feminino",
    emotion: "Surpresa",
  },
  {
    id: "P-002",
    age: "35–44 anos",
    gender: "Masculino",
    emotion: "Neutra",
  },
  {
    id: "P-003",
    age: "18–24 anos",
    gender: "Feminino",
    emotion: "Insatisfação",
  },
];

const metrics = [
  { icon: "◉", value: "128", label: "Pessoas detectadas" },
  { icon: "◷", value: "42 s", label: "Permanência média" },
  { icon: "◎", value: "8,4 s", label: "Atenção média ao anúncio" },
  { icon: "▥", value: "17h–18h", label: "Horário de pico" },
];

export function MetroCameraViewer({
  evidence,
}: MetroCameraViewerProps) {
  const metadata = evidence.metadata;

  return (
    <div className="metro-camera-viewer">
      <header className="metro-camera-header">
        <div className="metro-camera-brand">
          <div className="metro-camera-brand-icon">◉</div>

          <div>
            <strong>SISTEMA DE ANÁLISE DE AUDIÊNCIA</strong>
            <span>MONITORAMENTO DE PAINÉIS PUBLICITÁRIOS</span>
          </div>
        </div>

        <div className="metro-camera-header-status">
          <span className="metro-status-dot" />
          SIMULAÇÃO DIDÁTICA
        </div>
      </header>

      <div className="metro-camera-toolbar">
        <div>
          <span>LOCALIZAÇÃO</span>
          <strong>{metadata?.institution || "Estação de metrô — Linha 4-Amarela"}</strong>
        </div>

        <div>
          <span>CÂMERA</span>
          <strong>{metadata?.documentLabel || "CAM-01"}</strong>
        </div>

        <div>
          <span>DATA DO CENÁRIO</span>
          <strong>{metadata?.date || "SIMULAÇÃO — 2018"}</strong>
        </div>
      </div>

      <main className="metro-camera-content">
        <section>
          <div className="metro-section-heading">
            <div>
              <span className="metro-section-kicker">REGISTRO VISUAL</span>
              <h3>Área de monitoramento</h3>
            </div>

            <span className="metro-live-label">● ANÁLISE DE IMAGEM</span>
          </div>

          <div className="metro-camera-scene">
            <div className="metro-scene-ceiling" />

            <div className="metro-scene-sign">
              <span>LINHA 4-AMARELA</span>
              <strong>PLATAFORMA</strong>
            </div>

            <div className="metro-scene-ad">
              <small>PAINEL PUBLICITÁRIO</small>
              <strong>UMA NOVA EXPERIÊNCIA COMEÇA AQUI</strong>
              <span>ANÚNCIO EM EXIBIÇÃO</span>
            </div>

            <div className="metro-scene-passenger passenger-one">
              <div className="metro-person-head" />
              <div className="metro-person-body" />
              <div className="metro-detection-box">
                <span>P-001</span>
              </div>
            </div>

            <div className="metro-scene-passenger passenger-two">
              <div className="metro-person-head" />
              <div className="metro-person-body" />
              <div className="metro-detection-box">
                <span>P-002</span>
              </div>
            </div>

            <div className="metro-scene-passenger passenger-three">
              <div className="metro-person-head" />
              <div className="metro-person-body" />
              <div className="metro-detection-box">
                <span>P-003</span>
              </div>
            </div>

            <div className="metro-scene-platform-line" />

            <div className="metro-scene-camera-label">
              <span>CAM-01</span>
              <span>ANÁLISE ATIVA</span>
            </div>

            <div className="metro-scene-timestamp">
              16:24:37
            </div>
          </div>

          <div className="metro-scene-caption">
            <span>●</span>
            Representação ilustrativa de uma estação e de um sistema de
            análise de imagens. Não corresponde a uma gravação real.
          </div>
        </section>

        <section>
          <div className="metro-section-heading">
            <div>
              <span className="metro-section-kicker">CLASSIFICAÇÃO AUTOMATIZADA</span>
              <h3>Características e reações estimadas</h3>
            </div>

            <span className="metro-analysis-count">03 REGISTROS</span>
          </div>

          <div className="metro-passenger-list">
            {passengers.map((passenger) => (
              <article className="metro-passenger-card" key={passenger.id}>
                <div className="metro-passenger-top">
                  <div className="metro-passenger-id">
                    <span className="metro-person-symbol">♙</span>
                    <strong>{passenger.id}</strong>
                  </div>

                  <span className="metro-detected-tag">DETECTADO</span>
                </div>

                <div className="metro-passenger-data">
                  <div>
                    <span>FAIXA ETÁRIA ESTIMADA</span>
                    <strong>{passenger.age}</strong>
                  </div>

                  <div>
                    <span>GÊNERO ESTIMADO</span>
                    <strong>{passenger.gender}</strong>
                  </div>
                </div>

                <div className="metro-emotion">
                  <span>REAÇÃO EMOCIONAL ESTIMADA</span>
                  <strong>{passenger.emotion}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="metro-section-heading">
            <div>
              <span className="metro-section-kicker">INDICADORES COMERCIAIS</span>
              <h3>Métricas de engajamento</h3>
            </div>
          </div>

          <div className="metro-metrics-grid">
            {metrics.map((metric) => (
              <article className="metro-metric-card" key={metric.label}>
                <span className="metro-metric-icon">{metric.icon}</span>

                <div>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="metro-camera-footer">
          <div>
            <strong>OBSERVAÇÃO DO REGISTRO</strong>
            <span>
              Os dados apresentados são fictícios e foram criados para
              representar, de forma educativa, categorias de análise
              discutidas no caso.
            </span>
          </div>

          <span className="metro-simulation-stamp">
            MATERIAL SIMULADO
          </span>
        </footer>
      </main>
    </div>
  );
}
