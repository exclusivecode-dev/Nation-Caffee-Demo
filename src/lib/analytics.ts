/**
 * Analytics-ready event layer (modular, non-invasive).
 *
 * Currently a no-op sink so components can already emit meaningful
 * product events (menu_view, coffee_recommendation, wholesale_inquiry…).
 * To activate: plug a provider (Plausible/GA/Metrika) into `sink` —
 * no component changes required. Nothing is sent anywhere by default.
 */

export type AnalyticsEvent =
  | "menu_filter"
  | "menu_view"
  | "product_view"
  | "coffee_recommendation"
  | "quiz_step"
  | "quiz_shared_open"
  | "quiz_share_link"
  | "taste_map_pick"
  | "brew_calc_method"
  | "wholesale_inquiry"
  | "contact_submit"
  | "contact_click"
  | "language_switch"
  | "tray_add"
  | "tray_remove"
  | "tray_ask_all"
  | "map_click"
  | "social_click"
  | "concept_note_open";

type Payload = Record<string, string | number | boolean | undefined>;

type Sink = (event: AnalyticsEvent, payload?: Payload) => void;

let sink: Sink = () => {};

export function setAnalyticsSink(fn: Sink) {
  sink = fn;
}

export function trackEvent(event: AnalyticsEvent, payload?: Payload) {
  try {
    sink(event, payload);
  } catch {
    // analytics must never break the UI
  }
}
