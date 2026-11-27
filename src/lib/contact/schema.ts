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
  message: string;
};

export type ContactField = keyof ContactFields;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const limits = {
  name: { min: 2, max: 80 },
  message: { min: 20, max: 2000 },
  email: { max: 254 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(field: ContactField, rawValue: string): string | undefined {
  const value = rawValue.trim();

  switch (field) {
    case "name":
      if (!value) return "Escribe tu nombre.";
      if (value.length < limits.name.min) return "El nombre es demasiado corto.";
      if (value.length > limits.name.max) return `Máximo ${limits.name.max} caracteres.`;
      return undefined;
    case "email":
      if (!value) return "Escribe tu correo electrónico.";
      if (value.length > limits.email.max || !EMAIL_PATTERN.test(value))
        return "Introduce un correo válido, p. ej. nombre@dominio.com.";
      return undefined;
    case "projectType":
      if (!value) return "Selecciona un tipo de proyecto.";
      if (!(projectTypes as readonly string[]).includes(value))
        return "Selecciona una opción de la lista.";
      return undefined;
    case "message":
      if (!value) return "Cuéntame brevemente sobre tu proyecto.";
      if (value.length < limits.message.min)
        return `Añade algo más de detalle (mínimo ${limits.message.min} caracteres).`;
      if (value.length > limits.message.max) return `Máximo ${limits.message.max} caracteres.`;
      return undefined;
  }
}

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  (Object.keys(fields) as ContactField[]).forEach((field) => {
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
    message: get("message"),
  };
}
