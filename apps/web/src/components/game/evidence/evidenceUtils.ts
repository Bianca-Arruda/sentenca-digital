
import type { CaseEvidence } from "@/types/case";

export function formatLines(content: string): string[] {
  return content.split(/\r?\n/);
}

export function toFileName(title: string, extension: string): string {
  if (title.toLowerCase().endsWith(`.${extension}`)) {
    return title;
  }

  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "") + `.${extension}`
  );
}

export function normalizeViewer(
  viewer: CaseEvidence["viewer"],
  type: CaseEvidence["type"],
): "document" | "email" | "terminal" | "browser" | "image" | "generic" {
  const normalizedViewer = String(viewer ?? "").toUpperCase();
  const normalizedType = String(type ?? "").toUpperCase();

  switch (normalizedViewer) {
    case "EMAIL":
      return "email";
    case "TERMINAL":
      return "terminal";
    case "DOCUMENT":
      return "document";
    case "IMAGE":
      return "image";
    case "BROWSER":
      return "browser";
    case "GENERIC":
      return "generic";
  }

  if (normalizedType === "CONVERSATION") return "email";
  if (normalizedType === "REPORT") return "terminal";
  if (normalizedType === "DOCUMENT") return "document";
  if (normalizedType === "IMAGE") return "image";

  return "generic";
}
