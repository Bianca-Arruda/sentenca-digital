
import type { ReactNode } from "react";

const LEGAL_TERMS: Record<string, string> = {
  "habeas corpus":
    "Medida judicial destinada a proteger a liberdade de locomoção contra ilegalidade ou abuso de poder.",

  petição:
    "Documento formal apresentado à Justiça para formular pedidos e apresentar argumentos.",

  jurisprudência:
    "Conjunto de decisões judiciais que ajudam a demonstrar como os tribunais interpretam e aplicam o Direito.",

  REsp:
    "Recurso Especial. Instrumento utilizado, em hipóteses constitucionais, para discutir questões relacionadas à interpretação de lei federal.",

  "Superior Tribunal de Justiça":
    "Tribunal responsável por uniformizar a interpretação da legislação federal infraconstitucional.",

  STJ:
    "Sigla do Superior Tribunal de Justiça.",

  "citação jurídica":
    "Referência a uma lei, decisão judicial, doutrina ou outra fonte utilizada para fundamentar um argumento.",

  ministra:
    "Título utilizado para identificar uma integrante de um tribunal superior, como o Superior Tribunal de Justiça.",

  "inteligência artificial":
    "Tecnologia capaz de executar tarefas como produzir textos, reconhecer padrões e organizar informações.",

  auditoria:
    "Verificação sistemática de registros, procedimentos ou documentos para identificar inconsistências.",

  "litigância de má-fé":
    "Conduta processual desleal ou abusiva, cuja caracterização depende da análise das circunstâncias e das provas.",

  "referência jurídica":
    "Indicação de uma fonte do Direito utilizada para sustentar determinado argumento.",
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function renderLegalTerms(text: string): ReactNode {
  const terms = Object.keys(LEGAL_TERMS).sort(
    (a, b) => b.length - a.length,
  );

  const pattern = new RegExp(
    `(${terms.map(escapeRegExp).join("|")})`,
    "gi",
  );

  return text.split(pattern).map((part, index) => {
    const matchedTerm = terms.find(
      (term) => term.toLowerCase() === part.toLowerCase(),
    );

    if (!matchedTerm) {
      return part;
    }

    const explanation = LEGAL_TERMS[matchedTerm];

    return (
      <span
        key={`${matchedTerm}-${index}`}
        className="legal-term-tooltip"
        tabIndex={0}
        title={explanation}
        aria-label={`${part}: ${explanation}`}
      >
        {part}
      </span>
    );
  });
}
