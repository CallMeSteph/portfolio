import "server-only";

import type { ContactFields } from "./schema";

/**
 * Punto de integración con un servicio real de envío.
 *
 * Mientras no exista CONTACT_WEBHOOK_URL, el formulario funciona en modo
 * demostración: valida los datos pero NO envía nada y lo comunica al usuario.
 *
 * Para activarlo, define CONTACT_WEBHOOK_URL con un endpoint que acepte un POST
 * JSON (Formspree, Make, Zapier, una API propia…). Si el servicio requiere un
 * token, usa CONTACT_WEBHOOK_TOKEN (se envía como Authorization: Bearer).
 * También puedes sustituir esta función por un SDK (Resend, Postmark…).
 */

export function isContactProviderConfigured(): boolean {
  return Boolean(process.env.CONTACT_WEBHOOK_URL?.trim());
}

export async function deliverContactMessage(fields: ContactFields): Promise<void> {
  const endpoint = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!endpoint) throw new Error("CONTACT_WEBHOOK_URL no está configurada.");

  const token = process.env.CONTACT_WEBHOOK_TOKEN?.trim();

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      name: fields.name.trim(),
      email: fields.email.trim(),
      projectType: fields.projectType,
      message: fields.message.trim(),
      source: "callmesteph-portfolio",
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`El servicio de contacto respondió con el estado ${response.status}.`);
  }
}
