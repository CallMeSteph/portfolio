import { buildWhatsappUrl } from "@/config/site";

import type { ContactFields } from "./schema";

/**
 * Convierte los datos del formulario en un mensaje de WhatsApp listo para
 * enviar. Se usa como alternativa real cuando el envío por correo no está
 * disponible: abre el chat con el mensaje redactado y la persona decide si lo
 * envía. No se envía nada automáticamente ni se simula ningún envío.
 */
export function composeWhatsappBrief(fields: ContactFields): string {
  const lines = [
    "¡Hola, Steph! 👋 Te escribo desde tu portafolio.",
    "",
    `*Nombre:* ${fields.name}`,
    `*Correo:* ${fields.email}`,
    `*Tipo de proyecto:* ${fields.projectType}`,
  ];
  if (fields.budget) lines.push(`*Presupuesto aproximado:* ${fields.budget}`);
  lines.push("", "*Sobre el proyecto:*", fields.message);
  return lines.join("\n");
}

export function whatsappUrlForContact(fields: ContactFields): string {
  return buildWhatsappUrl(composeWhatsappBrief(fields));
}
