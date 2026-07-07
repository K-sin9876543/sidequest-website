"use client";

import { useActionState, useEffect } from "react";
import { usePostHog } from "posthog-js/react";
import { initialFormState, type FormActionState } from "@/lib/forms";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select";
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

type SimpleFormProps = {
  fields: FormField[];
  submitLabel: string;
  action: (prevState: FormActionState, formData: FormData) => Promise<FormActionState>;
  formName: string;
};

export default function SimpleForm({ fields, submitLabel, action, formName }: SimpleFormProps) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const posthog = usePostHog();

  useEffect(() => {
    if (state.status === "success") {
      posthog?.capture("form_submitted", { form: formName });
    }
  }, [state.status, formName, posthog]);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-sq-green/30 bg-sq-green/10 p-6 text-center">
        <p className="font-display text-xl text-sq-white">You&apos;re in.</p>
        <p className="mt-2 text-sm text-sq-silver">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
          <label htmlFor={field.name} className="mb-1.5 block text-sm font-medium text-sq-silver">
            {field.label}
            {field.required && <span className="text-sq-blue"> *</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              required={field.required}
              placeholder={field.placeholder}
              rows={4}
              className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-sq-white placeholder:text-sq-silver/50 focus:border-sq-blue focus:outline-none"
            />
          ) : field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              required={field.required}
              defaultValue=""
              className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-sq-white focus:border-sq-blue focus:outline-none"
            >
              <option value="" disabled>
                Select an option
              </option>
              {field.options?.map((opt) => (
                <option key={opt} value={opt} className="bg-sq-charcoal">
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type ?? "text"}
              required={field.required}
              placeholder={field.placeholder}
              className="w-full rounded-lg border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-sq-white placeholder:text-sq-silver/50 focus:border-sq-blue focus:outline-none"
            />
          )}
        </div>
      ))}

      {state.status === "error" && (
        <p className="sm:col-span-2 text-sm text-red-400">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="sm:col-span-2 mt-2 inline-flex items-center justify-center rounded-full bg-sq-blue px-6 py-3 text-sm font-semibold text-sq-white transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}
