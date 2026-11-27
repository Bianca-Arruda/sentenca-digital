

"use client";

import { useEffect, useRef, useState } from "react";
import { PixelButton } from "@/components/system/PixelButton";
import type { CaseEvidence } from "@/types/case";

import { PdfViewer } from "./evidence/PdfViewer";
import { EmailViewer } from "./evidence/EmailViewer";
import { TerminalViewer } from "./evidence/TerminalViewer";
import { GenericViewer } from "./evidence/GenericViewer";
import { ImageViewer } from "./evidence/ImageViewer";

import { formatLines, normalizeViewer } from "./evidence/evidenceUtils";

import { MetroCameraViewer } from "./evidence/MetroCameraViewer";

type EvidenceWindowProps = {
  evidence: CaseEvidence;
  onClose: () => void;
  onClueDiscovered: (evidenceId: string) => void;
};

export function EvidenceWindow({
  evidence,
  onClose,
  onClueDiscovered,
}: EvidenceWindowProps) {
  const [clueRevealed, setClueRevealed] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);
  const [lensActive, setLensActive] = useState(false);
  const [hasSelection, setHasSelection] = useState(false);

  const evidenceContentRef = useRef<HTMLDivElement>(null);

  const lines = formatLines(evidence.content);
  const viewer = normalizeViewer(evidence.viewer, evidence.type);

  const isPdf = viewer === "document";
  const isEmail = viewer === "email";
  const isLog = viewer === "terminal";
  const isImage = viewer === "image";

const isMetroCamera =
  evidence.metadata?.layout === "METRO_CAMERA" ||
  evidence.title === "Registro da câmera — Painel publicitário";
  const enableLens =
    evidence.metadata?.enableLens === true && Boolean(evidence.hiddenClue);

  useEffect(() => {
    setClueRevealed(false);
    setLensActive(false);
    setHasSelection(false);
    setVisibleLines(0);
  }, [evidence.id]);

  useEffect(() => {
    if (!isLog) {
      setVisibleLines(lines.length);
      return;
    }

    setVisibleLines(0);

    const interval = window.setInterval(() => {
      setVisibleLines((current) => {
        if (current >= lines.length) {
          window.clearInterval(interval);
          return current;
        }

        return current + 1;
      });
    }, 180);

    return () => window.clearInterval(interval);
  }, [evidence.id, isLog, lines.length]);

  useEffect(() => {
    function handleSelection() {
      const selection = window.getSelection();
      const root = evidenceContentRef.current;

      if (!selection || selection.isCollapsed || !root) {
        setHasSelection(false);
        return;
      }

      const selectedText = selection.toString().trim();
      const anchorNode = selection.anchorNode;
      const focusNode = selection.focusNode;

      const anchorElement =
        anchorNode instanceof Element
          ? anchorNode
          : anchorNode?.parentElement;

      const focusElement =
        focusNode instanceof Element
          ? focusNode
          : focusNode?.parentElement;

      const anchorContent = anchorElement?.closest(
        ".evidence-readable-content",
      );

      const focusContent = focusElement?.closest(
        ".evidence-readable-content",
      );

      const selectionInsideEvidence =
        anchorContent instanceof Element &&
        focusContent instanceof Element &&
        anchorContent === focusContent &&
        root.contains(anchorContent);

      setHasSelection(
        selectionInsideEvidence && selectedText.length > 0,
      );
    }

    document.addEventListener("selectionchange", handleSelection);

    return () => {
      document.removeEventListener("selectionchange", handleSelection);
    };
  }, [evidence.id]);

  function handleLensAction() {
    if (!enableLens || clueRevealed) {
      return;
    }

    if (!lensActive) {
      setLensActive(true);
      return;
    }

    if (!hasSelection) {
      return;
    }

    setClueRevealed(true);
    onClueDiscovered(evidence.id);
  }


  return (
    <div
      className="window-content evidence-window"
      ref={evidenceContentRef}
    >
      {isMetroCamera ? (
        <MetroCameraViewer evidence={evidence} />
      ) : isPdf ? (
        <PdfViewer
          evidence={evidence}
          lines={lines}
          clueRevealed={clueRevealed}
          lensActive={lensActive}
          hasSelection={hasSelection}
          enableLens={enableLens}
          onLensAction={handleLensAction}
        />
      ) : isEmail ? (
        <EmailViewer
          evidence={evidence}
          lines={lines}
          clueRevealed={clueRevealed}
        />
      ) : isLog ? (
        <TerminalViewer
          evidence={evidence}
          lines={lines}
          visibleLines={visibleLines}
          clueRevealed={clueRevealed}
        />
      ) : isImage ? (
        <ImageViewer evidence={evidence} />
      ) : (
        <GenericViewer
          evidence={evidence}
          lines={lines}
        />
      )}

      <div className="evidence-bottom-actions">
        {enableLens && !isPdf && (
          <div className="evidence-lens-controls">
            <button
              type="button"
              className={
                !clueRevealed && (!lensActive || hasSelection)
                  ? "evidence-lens-pulse"
                  : ""
              }
              onClick={handleLensAction}
              disabled={
                clueRevealed || (lensActive && !hasSelection)
              }
            >
              <strong>
                {clueRevealed
                  ? "PISTA REVELADA"
                  : !lensActive
                    ? "ATIVAR MODO LENTE"
                    : !hasSelection
                      ? "SELECIONE UM TRECHO"
                      : "ANALISAR TRECHO"}
              </strong>
            </button>

            {lensActive && !clueRevealed && (
              <small>
                Selecione uma parte do conteúdo para habilitar a análise.
              </small>
            )}
          </div>
        )}

        <PixelButton onClick={onClose}>FECHAR</PixelButton>
      </div>
    </div>
  );
}
