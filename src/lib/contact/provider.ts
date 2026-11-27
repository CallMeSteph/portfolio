import "server-only";

import { Resend } from "resend";

import { buildHtml, buildSubject, buildText, formatReceivedAt } from "./email";
import type { ContactFields } from "./schema";

/**
 * Envío de mensajes con Resend. Toda la configuración es privada y se lee
 * únicamente en el servidor:
 *
 * - RESEND_API_KEY      Clave API de Resend.
 * - CONTACT_TO_EMAIL    Correo privado que recibe los mensajes (nunca se muestra).
 * - CONTACT_FROM_EMAIL  Remitente de un dominio verificado en Resend,
 *                       p. ej. "CallMeSteph <contacto@tu-dominio.com>".
 */

type ResendConfig = { apiKey: string; to: string; from: string };

function readConfig(): ResendConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return null;
  return { apiKey, to, from };
}

export function isContactProviderConfigured(): boolean {
  return readConfig() !== null;
}

export class ContactDeliveryError extends Error {
  constructor(
    readonly code: string,
    readonly statusCode: number | null,
  ) {
    super(`Resend rechazó el envío (${code}${statusCode ? `, ${statusCode}` : ""}).`);
    this.name = "ContactDeliveryError";
  }
}

/** Envía el mensaje y solo resuelve cuando Resend confirma el envío con un id. */
export async function deliverContactMessage(fields: ContactFields): Promise<void> {
  const config = readConfig();
  if (!config) throw new ContactDeliveryError("not_configured", null);

  const receivedAt = formatReceivedAt(new Date());
  const resend = new Resend(config.apiKey);

  const { data, error } = await resend.emails.send({
    from: config.from,
    to: [config.to],
    // La respuesta va al visitante, nunca al correo privado de recepción.
    replyTo: fields.email,
    subject: buildSubject(fields),
    html: buildHtml(fields, receivedAt),
    text: buildText(fields, receivedAt),
    tags: [{ name: "source", value: "portfolio_contact" }],
  });

  if (error) throw new ContactDeliveryError(error.name, error.statusCode);
  if (!data?.id) throw new ContactDeliveryError("missing_id", null);
}
