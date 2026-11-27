"use server";

import { ContactDeliveryError, deliverContactMessage, isContactProviderConfigured } from "./provider";
import { cleanContact, readContactForm, validateContact, type ContactErrors } from "./schema";

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactErrors }
  | { status: "unavailable" }
  | { status: "sent" }
  | { status: "error" };

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: los usuarios reales nunca rellenan este campo oculto.
  const trap = formData.get("company");
  if (typeof trap === "string" && trap.trim() !== "") return { status: "error" };

  // Validación del lado servidor (nunca se confía en la del navegador).
  const fields = readContactForm(formData);
  const errors = validateContact(fields);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  if (!isContactProviderConfigured()) return { status: "unavailable" };

  try {
    await deliverContactMessage(cleanContact(fields));
    return { status: "sent" };
  } catch (error) {
    // Solo se registran códigos técnicos: nunca datos del visitante ni claves.
    if (error instanceof ContactDeliveryError) {
      console.error(`[contact] Envío fallido: ${error.code} (${error.statusCode ?? "sin estado"})`);
    } else {
      console.error("[contact] Envío fallido: error inesperado", error instanceof Error ? error.name : "");
    }
    return { status: "error" };
  }
}
