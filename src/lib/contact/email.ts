import "server-only";

import type { ContactFields } from "./schema";

const TIME_ZONE = "America/Lima";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatReceivedAt(date: Date): string {
  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: TIME_ZONE,
  }).format(date);
}

export function buildSubject(fields: ContactFields): string {
  return `Nuevo proyecto · ${fields.projectType} · ${fields.name}`.slice(0, 150);
}

/** Versión en texto plano (mejora la entregabilidad y la lectura en clientes simples). */
export function buildText(fields: ContactFields, receivedAt: string): string {
  return [
    "CallMeSteph — Nueva solicitud de proyecto",
    "",
    `Nombre: ${fields.name}`,
    `Correo de respuesta: ${fields.email}`,
    `Servicio: ${fields.projectType}`,
    `Presupuesto: ${fields.budget || "No indicado"}`,
    `Recibido: ${receivedAt} (hora de Lima)`,
    "",
    "Descripción del proyecto:",
    fields.message,
    "",
    "—",
    "Responde a este correo para contestar directamente al remitente.",
  ].join("\n");
}

function row(label: string, valueHtml: string): string {
  return `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #26262f;width:150px;vertical-align:top;font:500 11px/1.5 'SFMono-Regular',Menlo,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#a1a1ad;">${label}</td>
      <td style="padding:14px 0;border-bottom:1px solid #26262f;vertical-align:top;font:400 15px/1.5 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f5f5f7;">${valueHtml}</td>
    </tr>`;
}

/** Correo HTML con la identidad de CallMeSteph. Todo dato del visitante se escapa. */
export function buildHtml(fields: ContactFields, receivedAt: string): string {
  const name = escapeHtml(fields.name);
  const email = escapeHtml(fields.email);
  const projectType = escapeHtml(fields.projectType);
  const budget = fields.budget ? escapeHtml(fields.budget) : '<span style="color:#7a7a88;">No indicado</span>';
  const message = escapeHtml(fields.message).replace(/\n/g, "<br />");

  return `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="dark" />
    <title>Nueva solicitud de proyecto</title>
  </head>
  <body style="margin:0;padding:0;background:#0b0b0e;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${name} quiere hablar sobre: ${projectType}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0e;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#101014;border:1px solid #26262f;border-radius:20px;overflow:hidden;">
            <tr><td style="height:3px;background:linear-gradient(90deg,#8b5cf6,#a78bfa,#3b82f6);font-size:0;line-height:0;">&nbsp;</td></tr>
            <tr>
              <td style="padding:32px 32px 8px;">
                <div style="font:300 20px/1 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f5f5f7;letter-spacing:-.02em;">
                  <span style="opacity:.7;">callme</span><strong style="font-weight:600;">Steph</strong><span style="color:#8b5cf6;">.</span>
                </div>
                <p style="margin:28px 0 0;font:500 11px/1 'SFMono-Regular',Menlo,Consolas,monospace;letter-spacing:.22em;text-transform:uppercase;color:#a78bfa;">Nueva solicitud de proyecto</p>
                <h1 style="margin:12px 0 0;font:500 26px/1.2 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;letter-spacing:-.03em;color:#f5f5f7;">${name} quiere iniciar un proyecto contigo</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Nombre", name)}
                  ${row("Correo", `<a href="mailto:${email}" style="color:#a78bfa;text-decoration:none;">${email}</a>`)}
                  ${row("Servicio", projectType)}
                  ${row("Presupuesto", budget)}
                  ${row("Recibido", `${escapeHtml(receivedAt)} <span style="color:#7a7a88;">(hora de Lima)</span>`)}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 8px;">
                <p style="margin:0 0 12px;font:500 11px/1 'SFMono-Regular',Menlo,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#a1a1ad;">Descripción del proyecto</p>
                <div style="padding:18px 20px;background:#15151b;border:1px solid #26262f;border-left:3px solid #8b5cf6;border-radius:12px;font:400 15px/1.65 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f5f5f7;">${message}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px 32px;">
                <a href="mailto:${email}" style="display:inline-block;padding:13px 24px;background:#8b5cf6;border-radius:999px;font:500 14px/1 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#ffffff;text-decoration:none;">Responder a ${name}</a>
                <p style="margin:24px 0 0;font:400 12px/1.6 -apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#7a7a88;">Enviado desde el formulario de contacto del portafolio CallMeSteph. Al responder a este correo, la respuesta llega directamente al remitente.</p>
              </td>
            </tr>
          </table>
          <p style="margin:20px 0 0;font:500 10px/1 'SFMono-Regular',Menlo,Consolas,monospace;letter-spacing:.2em;text-transform:uppercase;color:#7a7a88;">Crafted by CallMeSteph</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
