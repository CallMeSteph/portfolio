"use server";

import { deliverContactMessage, isContactProviderConfigured } from "./provider";
import { readContactForm, validateContact, type ContactErrors } from "./schema";

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactErrors }
  | { status: "demo" }
  | { status: "sent" }
  | { status: "error" };

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Campo trampa para bots: los usuarios reales nunca lo rellenan.
  if (typeof formData.get("company") === "string" && formData.get("company") !== "") {
    return { status: "error" };
  }

  const fields = readContactForm(formData);
  const errors = validateContact(fields);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  if (!isContactProviderConfigured()) return { status: "demo" };

  try {
    await deliverContactMessage(fields);
    return { status: "sent" };
  } catch (error) {
    console.error("[contact] Error al enviar el mensaje:", error);
    return { status: "error" };
  }
}
