"use client";

import { Check, CircleAlert, Info, LoaderCircle, Send } from "lucide-react";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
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
  contactFieldNames,
  cleanContact,
} from "@/lib/contact/schema";
import { whatsappUrlForContact } from "@/lib/contact/whatsapp";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import { buttonClasses } from "@/components/ui/ButtonLink";
import { contactTypeForService } from "@/data/service-contact";
import { WhatsappLink } from "@/components/ui/WhatsappLink";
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
  /** false mientras Resend no esté configurado en el servidor. */
  emailEnabled: boolean;
};

const allTouched = Object.fromEntries(contactFieldNames.map((field) => [field, true])) as Record<ContactField, boolean>;

export function ContactForm({ emailEnabled }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [lastState, setLastState] = useState(state);
  /** Enlace de WhatsApp con el último mensaje validado (alternativa al correo). */
  const [briefUrl, setBriefUrl] = useState<string | null>(null);
  /** true cuando, sin correo habilitado, se abrió WhatsApp con el mensaje redactado. */
  const [handedOff, setHandedOff] = useState(false);

  // Sincroniza los errores devueltos por el servidor (patrón recomendado sin efectos).
  if (state !== lastState) {
    setLastState(state);
    if (state.status === "invalid") setClientErrors(state.errors);
    if (state.status === "sent") {
      setClientErrors({});
      setTouched({});
      setBriefUrl(null);
    }
  }

  const errors = clientErrors;
  const formRef = useRef<HTMLFormElement>(null);

  // Preselecciona el tipo de proyecto desde ?servicio=<slug> (enlaces de /services).
  // Se hace en el cliente para que la página siga siendo estática.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("servicio");
    const type = contactTypeForService(slug);
    const select = formRef.current?.elements.namedItem("projectType");
    if (type && select instanceof HTMLSelectElement && !select.value) select.value = type;
  }, []);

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
    setTouched(allTouched);

    const firstInvalid = contactFieldNames.find((field) => nextErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    const formData = new FormData(form);
    const url = whatsappUrlForContact(cleanContact(readContactForm(formData)));
    setBriefUrl(url);

    if (!emailEnabled) {
      // Sin servicio de correo: se abre WhatsApp con el mensaje ya redactado.
      // No se muestra ningún "enviado": la persona confirma el envío en el chat.
      window.open(url, "_blank", "noopener,noreferrer");
      setHandedOff(true);
      return;
    }

    setHandedOff(false);
    startTransition(() => formAction(formData));
  };

  const describedBy = (field: ContactField, extra?: string) =>
    [errors[field] ? `${field}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-describedby={emailEnabled ? undefined : "contact-email-note"}
      aria-busy={pending}
      className="relative rounded-[1.75rem] border border-snow/[0.08] bg-carbon-900/80 p-6 shadow-[0_40px_120px_-60px_rgb(139_92_246/0.5)] backdrop-blur sm:p-8 lg:p-10"
    >
      {!emailEnabled ? (
        <div
          id="contact-email-note"
          className="mb-8 flex gap-3 rounded-xl border border-azure/30 bg-azure/[0.07] p-4 text-sm leading-relaxed text-snow/85"
        >
          <Info className="mt-0.5 size-4 shrink-0 text-azure" aria-hidden="true" />
          <p>
            <strong className="font-medium text-snow">Este formulario continúa en WhatsApp.</strong> Completa los
            datos y se abrirá un chat con tu mensaje ya redactado: lo revisas y lo envías tú. El envío por correo aún
            no está habilitado.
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
            Nombre completo <span className="text-violet-soft" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={limits.name.max}
            placeholder="Tu nombre y apellido"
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

        <div>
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

        <div>
          <label htmlFor="budget" className="mb-2 block text-sm text-snow/90">
            Presupuesto aproximado <span className="text-haze">(opcional)</span>
          </label>
          <input
            id="budget"
            name="budget"
            type="text"
            autoComplete="off"
            maxLength={limits.budget.max}
            placeholder="Ej. 500 USD o por definir"
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={describedBy("budget")}
            onBlur={handleBlur}
            onChange={handleChange}
            className={cn(fieldClasses(Boolean(errors.budget)), "h-13")}
          />
          <FieldError id="budget-error" message={errors.budget} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm text-snow/90">
            Descripción del proyecto <span className="text-violet-soft" aria-hidden="true">*</span>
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
            Entre {limits.message.min} y {limits.message.max} caracteres.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-haze">
          <span className="text-violet-soft" aria-hidden="true">*</span> Campos obligatorios
        </p>
        <button
          type="submit"
          disabled={pending}
          className={buttonClasses("primary", "w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto")}
        >
          {!emailEnabled ? (
            <>
              <WhatsappIcon className="size-4" />
              Continuar en WhatsApp
            </>
          ) : pending ? (
            <>
              Enviando…
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Enviar mensaje
              <Send className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div aria-live="polite" role="status" className="mt-6 empty:hidden">
        {pending ? <p className="sr-only">Enviando tu mensaje…</p> : null}
        {!pending && state.status === "sent" ? (
          <div className="flex gap-3 rounded-xl border border-violet/40 bg-violet/10 p-4 text-sm leading-relaxed text-snow/90">
            <Check className="mt-0.5 size-4 shrink-0 text-violet-soft" aria-hidden="true" />
            <p>
              <strong className="font-medium text-snow">Mensaje enviado.</strong> Gracias por escribir: revisaré tu
              proyecto y te responderé al correo que indicaste.
            </p>
          </div>
        ) : null}
        {!emailEnabled && handedOff && briefUrl ? (
          <StatusWithWhatsapp tone="info" href={briefUrl} cta="Abrir WhatsApp de nuevo">
            <strong className="font-medium text-snow">Se abrió WhatsApp con tu mensaje.</strong> Para que me llegue,
            pulsa enviar en el chat. Si no se abrió, usa este botón. Tus datos siguen en el formulario.
          </StatusWithWhatsapp>
        ) : null}
        {!pending && state.status === "unavailable" ? (
          <StatusWithWhatsapp tone="info" href={briefUrl ?? undefined}>
            <strong className="font-medium text-snow">Tu mensaje no se ha enviado:</strong> el servicio de correo
            todavía no está habilitado. Tus datos siguen en el formulario. Puedes escribirme por WhatsApp.
          </StatusWithWhatsapp>
        ) : null}
        {!pending && state.status === "error" ? (
          <StatusWithWhatsapp tone="error" href={briefUrl ?? undefined}>
            <strong className="font-medium text-snow">No se pudo enviar el mensaje.</strong> Tus datos siguen en el
            formulario: inténtalo de nuevo en unos minutos o envíamelo por WhatsApp, ya redactado.
          </StatusWithWhatsapp>
        ) : null}
      </div>

    </form>
  );
}

type StatusWithWhatsappProps = {
  tone: "info" | "error";
  children: ReactNode;
  /** Enlace wa.me con el mensaje del formulario; sin él, se usa el mensaje inicial. */
  href?: string;
  cta?: string;
};

function StatusWithWhatsapp({ tone, children, href, cta }: StatusWithWhatsappProps) {
  const Icon = tone === "error" ? CircleAlert : Info;
  return (
    <div
      className={cn(
        "flex gap-3 rounded-xl border p-4 text-sm leading-relaxed text-snow/90",
        tone === "error" ? "border-[#f87171]/40 bg-[#f87171]/10" : "border-azure/30 bg-azure/[0.07]",
      )}
    >
      <Icon
        className={cn("mt-0.5 size-4 shrink-0", tone === "error" ? "text-[#fca5a5]" : "text-azure")}
        aria-hidden="true"
      />
      <div>
        <p>{children}</p>
        <WhatsappLink href={href} className="mt-4 min-h-11 w-full sm:w-auto">
          {cta ?? (href ? "Enviar este mensaje por WhatsApp" : "Escribir por WhatsApp")}
        </WhatsappLink>
      </div>
    </div>
  );
}
