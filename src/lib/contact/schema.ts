/**
 * Validación compartida entre cliente y servidor para el formulario de contacto.
 * Sin dependencias externas para mantener el bundle ligero.
 */

export const projectTypes = [
  "Landing Page",
  "Website para negocio",
  "Tienda online",
  "Rediseño web",
  "Web personal o portafolio",
  "Otro",
] as const;

export type ProjectType = (typeof projectTypes)[number];

export type ContactFields = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

export type ContactField = keyof ContactFields;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactFieldNames: ContactField[] = ["name", "email", "projectType", "budget", "message"];

export const limits = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  budget: { max: 60 },
  message: { min: 20, max: 3000 },
  /** Máximo de enlaces permitidos en la descripción (filtro básico de spam). */
  messageLinks: 3,
} as const;

const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
const LINK_PATTERN = /(https?:\/\/|www\.)/gi;
// Caracteres de control (excepto saltos de línea y tabulaciones).
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

export function validateField(field: ContactField, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (!value) return "Escribe tu nombre completo.";
      if (value.length < limits.name.min) return "El nombre es demasiado corto.";
      if (value.length > limits.name.max) return `El nombre admite como máximo ${limits.name.max} caracteres.`;
      if (CONTROL_CHARS.test(value) || /[\r\n]/.test(value) || /[<>]/.test(value))
        return "El nombre contiene caracteres no permitidos.";
      return undefined;
    case "email":
      if (!value) return "Escribe tu correo electrónico.";
      if (value.length > limits.email.max || !EMAIL_PATTERN.test(value))
        return "Introduce un correo válido, p. ej. nombre@dominio.com.";
      return undefined;
    case "projectType":
      if (!value) return "Selecciona un tipo de proyecto.";
      if (!(projectTypes as readonly string[]).includes(value)) return "Selecciona una opción de la lista.";
      return undefined;
    case "budget":
      if (!value) return undefined; // Opcional
      if (value.length > limits.budget.max) return `El presupuesto admite como máximo ${limits.budget.max} caracteres.`;
      if (CONTROL_CHARS.test(value) || /[\r\n<>]/.test(value)) return "El presupuesto contiene caracteres no permitidos.";
      return undefined;
    case "message": {
      if (!value) return "Describe brevemente tu proyecto.";
      if (value.length < limits.message.min)
        return `Añade algo más de detalle (mínimo ${limits.message.min} caracteres).`;
      if (value.length > limits.message.max)
        return `La descripción admite como máximo ${limits.message.max} caracteres.`;
      if (CONTROL_CHARS.test(value)) return "La descripción contiene caracteres no permitidos.";
      const links = value.match(LINK_PATTERN)?.length ?? 0;
      if (links > limits.messageLinks) return `Incluye como máximo ${limits.messageLinks} enlaces.`;
      return undefined;
    }
  }
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  contactFieldNames.forEach((field) => {
    const error = validateField(field, fields[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

export function readContactForm(formData: FormData): ContactFields {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: get("name"),
    email: get("email"),
    projectType: get("projectType"),
    budget: get("budget"),
    message: get("message"),
  };
}

/** Normaliza los datos antes de enviarlos. */
export function cleanContact(fields: ContactFields): ContactFields {
  return {
    name: fields.name.trim().replace(/\s+/g, " "),
    email: fields.email.trim(),
    projectType: fields.projectType,
    budget: fields.budget.trim().replace(/\s+/g, " "),
    message: fields.message.trim().replace(/\r\n/g, "\n"),
  };
}
