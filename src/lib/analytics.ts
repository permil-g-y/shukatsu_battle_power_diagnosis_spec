/**
 * アナリティクスの薄い抽象化レイヤー。
 * 将来 Google Analytics (gtag) / Meta Pixel (fbq) を導入するときは
 * この track() の中に送信処理を足すだけでよい。
 */

type EventName =
  | "diagnosis_started"
  | "attribute_completed"
  | "question_answered"
  | "diagnosis_completed"
  | "result_viewed"
  | "line_cta_viewed"
  | "line_cta_clicked"
  | "share_clicked"
  | "retry_clicked";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(
  event: EventName,
  params: Record<string, unknown> = {}
): void {
  if (import.meta.env.DEV) {
    console.info(`[track] ${event}`, params);
  }

  // Google Analytics
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", event, params);
  }
}
