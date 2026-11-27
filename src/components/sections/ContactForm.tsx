"use client";

import { CircleAlert, Info, Send, Check } from "lucide-react";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";

import { submitContact, type ContactState } from "@/lib/contact/actions";
import {
  limits,
  projectTypes,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  readContactForm,
} from "@/lib/contact/schema";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

const initialState: ContactState = { status: "idle" };

const fieldBase =
  "peer w-full rounded-xl border bg-carbon-850/70 px-4 text-[0.95rem] text-snow placeholder:text-haze transition-[border-color,box-shadow,background-color] duration-300 focus:bg-carbon-850 focus:outline-none focus-visible:outline-none";

function fieldClasses(hasError: boolean) {
  return cn(
    fieldBase,
    hasError
      ? "border-[#f87171]/70 focus:border-[#f87171] focus:shadow-[0_0_0_3px_rgb(248_113_113/0.15)]"
      : "border-snow/10 hover:border-snow/20 focus:border-violet focus:shadow-[0_0_0_3px_rgb(139_92_246/0.2)]",
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-xs text-[#fca5a5]">
      <CircleAlert className="size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

type ContactFormProps = {
  /** true cuando no hay un servicio de envío configurado. */
  demoMode: boolean;
};

export function ContactForm({ demoMode }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [lastState, setLastState] = useState(state);

  // Sincroniza los errores devueltos por el servidor (patrón recomendado sin efectos).
  if (state !== lastState) {
    setLastState(state);
    if (state.status === "invalid") setClientErrors(state.errors);
  }

  const errors = clientErrors;
  const formRef = useRef<HTMLFormElement>(null);

  // Limpia el formulario solo cuando el envío real se ha completado.
  useEffect(() => {
    if (state.status === "sent") formRef.current?.reset();
  }, [state]);

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = event.target.name as ContactField;
    setTouched((current) => ({ ...current, [field]: true }));
    setClientErrors((current) => ({ ...current, [field]: validateField(field, event.target.value) }));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = event.target.name as ContactField;
    if (touched[field] || errors[field]) {
      setClientErrors((current) => ({ ...current, [field]: validateField(field, event.target.value) }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // El envío se gestiona manualmente para conservar los datos si algo falla.
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateContact(readContactForm(new FormData(form)));
    setClientErrors(nextErrors);
    setTouched({ name: true, email: true, projectType: true, message: true });

    const firstInvalid = (Object.keys(nextErrors) as ContactField[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const formData = new FormData(form);
    startTransition(() => formAction(formData));
  };

  const describedBy = (field: ContactField, extra?: string) =>
    [errors[field] ? `${field}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-describedby={demoMode ? "contact-demo-note" : undefined}
      className="relative rounded-[1.75rem] border border-snow/[0.08] bg-carbon-900/80 p-6 shadow-[0_40px_120px_-60px_rgb(139_92_246/0.5)] backdrop-blur sm:p-8 lg:p-10"
    >
      {demoMode ? (
        <div
          id="contact-demo-note"
          className="mb-8 flex gap-3 rounded-xl border border-azure/30 bg-azure/[0.07] p-4 text-sm leading-relaxed text-snow/85"
        >
          <Info className="mt-0.5 size-4 shrink-0 text-azure" aria-hidden="true" />
          <p>
            <strong className="font-medium text-snow">Formulario en modo demostración.</strong> Valida los
            datos, pero todavía no está conectado a un servicio de correo, así que los mensajes no se envían.
          </p>
        </div>
      ) : null}

      {/* Campo trampa anti-spam */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Empresa</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-snow/90">
            Nombre <span className="text-violet-soft" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={limits.name.max}
            placeholder="Tu nombre"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(fieldClasses(Boolean(errors.name)), "h-13")}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-snow/90">
            Correo electrónico <span className="text-violet-soft" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={limits.email.max}
            placeholder="nombre@dominio.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(fieldClasses(Boolean(errors.email)), "h-13")}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="projectType" className="mb-2 block text-sm text-snow/90">
            Tipo de proyecto <span className="text-violet-soft" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="projectType"
              name="projectType"
              required
              defaultValue=""
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={describedBy("projectType")}
              onBlur={handleBlur}
              onChange={handleChange}
              className={cn(fieldClasses(Boolean(errors.projectType)), "h-13 appearance-none pr-12")}
            >
              <option value="" disabled>
                Selecciona una opción
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-mist"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="m4 6 4 4 4-4" />
            </svg>
          </div>
          <FieldError id="projectType-error" message={errors.projectType} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm text-snow/90">
            Mensaje <span className="text-violet-soft" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            minLength={limits.message.min}
            maxLength={limits.message.max}
            placeholder="Cuéntame sobre tu proyecto, tus objetivos y plazos aproximados."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message", "message-hint")}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(fieldClasses(Boolean(errors.message)), "resize-y py-3.5 leading-relaxed")}
          />
          <FieldError id="message-error" message={errors.message} />
          <p id="message-hint" className="mt-2 text-xs text-haze">
            Mínimo {limits.message.min} caracteres.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-haze">
          <span className="text-violet-soft" aria-hidden="true">*</span> Campos obligatorios
        </p>
        <button type="submit" disabled={pending} className={buttonClasses("primary", "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto")}>
          {pending ? "Enviando…" : "Enviar mensaje"}
          <Send className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>

      <div aria-live="polite" role="status" className="empty:hidden mt-6">
        {state.status === "demo" ? (
          <p className="flex gap-3 rounded-xl border border-azure/30 bg-azure/[0.07] p-4 text-sm leading-relaxed text-snow/85">
            <Info className="mt-0.5 size-4 shrink-0 text-azure" aria-hidden="true" />
            Los datos son válidos, pero el mensaje <strong className="font-medium text-snow">no se ha enviado</strong>:
            este formulario aún está en modo demostración.
          </p>
        ) : null}
        {state.status === "sent" ? (
          <p className="flex gap-3 rounded-xl border border-violet/40 bg-violet/10 p-4 text-sm text-snow/90">
            <Check className="mt-0.5 size-4 shrink-0 text-violet-soft" aria-hidden="true" />
            Mensaje enviado. Gracias por escribir, te responderé lo antes posible.
          </p>
        ) : null}
        {state.status === "error" ? (
          <p className="flex gap-3 rounded-xl border border-[#f87171]/40 bg-[#f87171]/10 p-4 text-sm text-snow/90">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-[#fca5a5]" aria-hidden="true" />
            No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.
          </p>
        ) : null}
      </div>
    </form>
  );
}
