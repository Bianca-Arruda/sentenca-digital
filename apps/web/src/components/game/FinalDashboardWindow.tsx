import { useState } from "react";
import { PixelProgressBar } from "@/components/system/PixelProgressBar";
import type { ProgressState } from "@/types/progress";

interface FinalDashboardWindowProps {
  progress: ProgressState;
  onDashboard: () => void;
  userFullName: string;
}

function getProfile(responsibility: number, adoption: number, trust: number) {
  const high = 70;
  const low = 40;

  if (responsibility >= high && trust >= high && adoption >= high) {
    return {
      title: "Atuação orientada à responsabilidade",
      label: "EQUILÍBRIO ENTRE INDICADORES",
      description:
        "Suas decisões buscaram equilibrar a utilização da Inteligência Artificial, a responsabilização de seus agentes e a preservação da confiança pública. O cenário resultante combina a continuidade da tecnologia com mecanismos de responsabilização.",
    };
  }

  if (responsibility >= high && adoption < low) {
    return {
      title: "Atuação de precaução",
      label: "ÊNFASE NA PREVENÇÃO DE RISCOS",
      description:
        "Suas decisões priorizaram a responsabilização e a contenção de riscos associados à Inteligência Artificial. Esse posicionamento fortalece mecanismos de proteção, mas pode repercutir no ritmo de adoção da tecnologia.",
    };
  }

  if (adoption >= high && responsibility < low) {
    return {
      title: "Atuação voltada à expansão tecnológica",
      label: "ÊNFASE NA INCORPORAÇÃO TECNOLÓGICA",
      description:
        "Suas decisões favoreceram a expansão da utilização da Inteligência Artificial. Esse cenário estimula a incorporação tecnológica, mas levanta questionamentos sobre a suficiência dos mecanismos de responsabilização.",
    };
  }

  if (trust < low) {
    return {
      title: "Cenário de desgaste da confiança",
      label: "ALERTA DE CONFIANÇA PÚBLICA",
      description:
        "O conjunto de decisões resultou em um cenário de baixa confiança pública. Mesmo quando outros indicadores apresentam resultados favoráveis, a percepção social sobre as instituições representa um desafio para a legitimidade das decisões.",
    };
  }

  if (responsibility >= high) {
    return {
      title: "Atuação com ênfase na responsabilização",
      label: "ÊNFASE EM MECANISMOS DE CONTROLE",
      description:
        "Suas decisões demonstraram maior ênfase na responsabilização das empresas e dos agentes envolvidos no uso da Inteligência Artificial. Esse posicionamento pode contribuir para mecanismos de controle, embora seus efeitos sobre os demais indicadores também devam ser considerados.",
    };
  }

  if (adoption >= high) {
    return {
      title: "Atuação de incentivo à adoção",
      label: "ÊNFASE NO USO DA TECNOLOGIA",
      description:
        "Suas decisões contribuíram para um cenário de maior adoção da Inteligência Artificial. O resultado evidencia o estímulo à utilização tecnológica, cujo equilíbrio com a responsabilização e a confiança pública permanece relevante.",
    };
  }

  if (trust >= high) {
    return {
      title: "Atuação com ênfase na confiança pública",
      label: "ÊNFASE NA LEGITIMIDADE INSTITUCIONAL",
      description:
        "O cenário final apresenta um nível elevado de confiança pública. Suas decisões contribuíram para a percepção social sobre as instituições, elemento importante para a legitimidade da atuação judicial diante dos desafios tecnológicos.",
    };
  }

  return {
    title: "Atuação de equilíbrio em construção",
    label: "INDICADORES EM DESENVOLVIMENTO",
    description:
      "Suas decisões produziram resultados distintos entre responsabilização, adoção tecnológica e confiança pública. O cenário evidencia os desafios de conciliar interesses sociais, inovação e mecanismos de controle.",
  };
}

export function FinalDashboardWindow({
  progress,
  onDashboard,
  userFullName,
}: FinalDashboardWindowProps) {
  const completed = progress.progressPercent >= 100;

  const { responsibility, adoption, trust } = progress.societyMetrics;

  const profile = getProfile(responsibility, adoption, trust);

  const [showJustina, setShowJustina] = useState(true);
  return (
    <div className="window-content final-report">

      {/* CABEÇALHO DO DOCUMENTO */}

      <header className="final-report-header">
        <div className="final-report-brand">
          <div className="final-report-brand-mark">⚖</div>

          <div>
            <span className="final-report-system">
              Sentença Digital
            </span>

            <span className="final-report-system-sub">
              SISTEMA DE ANÁLISE JUDICIAL
            </span>
          </div>
        </div>

        <div className="final-report-document-meta">
          <span>RELATÓRIO</span>
          <strong>{completed ? "FINAL" : "PARCIAL"}</strong>
        </div>
      </header>

      <div className="final-report-title">
        <div className="final-report-overline">
          {completed
            ? "REGISTRO DE ENCERRAMENTO"
            : "ACOMPANHAMENTO DA ATUAÇÃO"}
        </div>

        <h1>
          {completed
            ? "Perfil de atuação judicial"
            : "Relatório de progresso"}
        </h1>

        <p>
          {completed
            ? "Análise dos resultados e impactos das decisões registradas ao longo dos casos."
            : "A avaliação individual será disponibilizada após a conclusão de todos os casos."}
        </p>
      </div>

      {/* IDENTIFICAÇÃO */}

      <section className="final-report-identity">
        <div className="final-report-identity-main">


          <div className="final-report-identity-text">
            <span className="final-report-label">
              IDENTIFICAÇÃO DO RESPONSÁVEL
            </span>

            <h2>{userFullName || "Usuário não identificado"}</h2>

          </div>
        </div>

        <div className="final-report-completion">
          <div className="final-report-completion-number">
            {progress.progressPercent}%
          </div>

          <div className="final-report-completion-caption">
            <span>PROGRESSO</span>
            <strong>
              {progress.completedCases}/{progress.totalCases} casos
            </strong>
          </div>
        </div>
      </section>

      {/* PROGRESSO */}

      <section className="final-report-progress">
        <div className="final-report-progress-heading">
          <span>PROGRESSO DA INVESTIGAÇÃO</span>

          <strong>
            {completed ? "CONCLUÍDA" : "EM ANDAMENTO"}
          </strong>
        </div>

        <PixelProgressBar value={progress.progressPercent} />

        <p>
          {completed
            ? "Todos os casos publicados foram analisados e sentenciados."
            : `Restam ${Math.max(
                progress.totalCases - progress.completedCases,
                0,
              )} casos para a conclusão do relatório.`}
        </p>
      </section>

      {completed ? (
        <>
          {/* PERFIL */}

          <section className="final-report-analysis">
            <div className="final-report-section-heading">
              <span className="final-report-section-number">
                01
              </span>

              <div>
                <span className="final-report-label">
                  ANÁLISE DE PERFIL
                </span>

                <h2>Resultado da atuação</h2>
              </div>
            </div>

            <div className="final-report-profile">
              <div className="final-report-profile-heading">
                <span className="final-report-profile-tag">
                  {profile.label}
                </span>

                <h3>{profile.title}</h3>
              </div>

              <p>{profile.description}</p>
            </div>
          </section>

          {/* INDICADORES */}

          <section className="final-report-metrics">
            <div className="final-report-section-heading">
              <span className="final-report-section-number">
                02
              </span>

              <div>
                <span className="final-report-label">
                  IMPACTO COLETIVO
                </span>

                <h2>Indicadores sociais</h2>
              </div>
            </div>

            <div className="final-report-metric-grid">
              <Metric
                number="01"
                label="Responsabilidade"
                description="Responsabilização das empresas pelo uso inadequado da IA."
                value={responsibility}
                variant="responsibility"
              />

              <Metric
                number="02"
                label="Adoção da IA"
                description="Influência das decisões sobre a utilização da tecnologia."
                value={adoption}
                variant="adoption"
              />

              <Metric
                number="03"
                label="Confiança Pública"
                description="Confiança da população nas instituições e no sistema judiciário."
                value={trust}
                variant="trust"
              />
            </div>
          </section>

          {/* ESTATÍSTICAS */}

          <section className="final-report-statistics">
            <div className="final-report-section-heading">
              <span className="final-report-section-number">
                03
              </span>

              <div>
                <span className="final-report-label">
                  REGISTRO DA TRAJETÓRIA
                </span>

                <h2>Resumo da investigação</h2>
              </div>
            </div>

            <div className="final-report-stat-grid">
              <Stat
                label="Casos concluídos"
                value={`${progress.completedCases}/${progress.totalCases}`}
              />

              <Stat
                label="Decisões registradas"
                value={String(progress.statistics.decisionsCount)}
              />

              <Stat
                label="Casos descobertos"
                value={`${progress.discoveredCases}/${progress.totalCases}`}
              />

              <Stat
                label="Conquistas"
                value={`${progress.statistics.unlockedAchievements}/${progress.statistics.totalAchievements}`}
              />

              <Stat
                label="Países descobertos"
                value={String(progress.statistics.discoveredCountries)}
              />
            </div>
          </section>

          {/* CONCLUSÃO */}

          <footer className="final-report-conclusion">
            <div className="final-report-conclusion-mark">
              ⚠️
            </div>

            <div>
              <span className="final-report-label">
                CONSIDERAÇÕES FINAIS
              </span>

              <p>
                As decisões deste projeto não são
                classificadas como certas ou erradas.
                Elas representam posicionamentos diante
                de situações envolvendo sistemas de
                Inteligência Artificial, seus riscos,
                benefícios e repercussões sociais.
              </p>

              <p>
                O cenário registrado é resultado das
                escolhas realizadas ao longo de sua
                atuação.
              </p>
            </div>
          </footer>
        </>
      ) : (
        <section className="final-report-pending">
          <div className="final-report-pending-mark">
            <span>⌛</span>
          </div>

          <div>
            <span className="final-report-label">
              RELATÓRIO INCOMPLETO
            </span>

            <h2>Investigação em andamento</h2>

            <p>
              O perfil de atuação, a análise da JU-STINA
              e os indicadores consolidados serão
              apresentados quando todos os casos
              disponíveis forem concluídos.
            </p>
          </div>
        </section>
      )}

      {/* RODAPÉ */}

      <div className="final-report-footer">
        <span>SENTENÇA DIGITAL / ARQUIVO JUDICIAL</span>

        <span>
          {completed
            ? "STATUS: ENCERRADO"
            : "STATUS: EM ANDAMENTO"}
        </span>
      </div>

      {completed && showJustina ? (
  <aside
    className="final-report-justina-popup"
    role="dialog"
    aria-label="Análise final da JU-STINA"
  >
    <div className="final-report-justina-popup__content">
      <header className="final-report-justina-popup__header">
        <div>
          <strong>JU-STINA</strong>
          <span>ASSISTENTE DE INVESTIGAÇÃO</span>
        </div>

        <button
          type="button"
          className="final-report-justina-popup__close"
          onClick={() => setShowJustina(false)}
          aria-label="Fechar fala da JU-STINA"
        >
          ×
        </button>
      </header>

      <div className="final-report-justina-popup__message">
        <p>
          Sua atuação chegou ao fim! Ao longo dos casos, suas decisões
          não afetaram apenas cada situação analisada, mas também
          contribuíram para definir como a Inteligência Artificial
          será utilizada na sociedade.
        </p>

        <p>
          Os indicadores apresentados neste relatório mostram os
          resultados das suas escolhas. Eles ajudam a compreender
          como suas decisões influenciaram a responsabilização das
          empresas, o uso da tecnologia e a confiança da população.
        </p>

        <p className="final-report-justina-popup__closing">
          Agora, observe os resultados, reflita sobre suas escolhas
          e pense: que tipo de futuro você ajudou a construir
          com suas decisões?
        </p>
      </div>
    </div>

    <div className="final-report-justina-popup__character">
      <div className="assistant">
        <div className="assistant-hair">
          <div className="hair-left" />
          <div className="hair-right" />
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
        <div className="assistant-folder">J</div>
      </div>
    </div>
  </aside>
) : null}
    </div>
  );
}

function Metric({
  number,
  label,
  description,
  value,
  variant,
}: {
  number: string;
  label: string;
  description: string;
  value: number;
  variant: string;
}) {
  return (
    <article
      className={`final-report-metric final-report-metric-${variant}`}
    >
      <div className="final-report-metric-top">
        <span>{number}</span>
        <strong>{value}%</strong>
      </div>

      <h3>{label}</h3>

      <p>{description}</p>

      <div className="final-report-metric-bar">
        <PixelProgressBar value={value} />
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="final-report-stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}