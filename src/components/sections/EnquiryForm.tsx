"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { classOptions } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"parentName" | "studentName" | "phone" | "classInterested", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const get = (k: string) => String(data.get(k) ?? "").trim();
  if (get("parentName").length < 2) errors.parentName = "Please enter the parent's name.";
  if (get("studentName").length < 2) errors.studentName = "Please enter the student's name.";
  if (!/^[+]?[\d\s-]{7,15}$/.test(get("phone"))) errors.phone = "Please enter a valid phone number.";
  if (!get("classInterested")) errors.classInterested = "Please select a class.";
  return errors;
}

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center py-10 text-center">
        <CheckCircle2 className="size-14 text-gold" strokeWidth={1.5} aria-hidden />
        <h3 className="mt-5 font-serif text-3xl font-semibold text-navy">Thank you!</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
          Your enquiry has been received. Our admissions team will get in touch with you soon.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-8">
          Submit another enquiry
        </button>
      </div>
    );
  }

  const fieldError = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-xs text-red-700">
        {errors[name]}
      </p>
    ) : null;

  const aria = (name: keyof Errors) => ({
    "aria-invalid": Boolean(errors[name]) || undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <label htmlFor="parentName" className="mb-1.5 block text-sm font-medium text-navy">
          Parent Name <span className="text-gold">*</span>
        </label>
        <input id="parentName" name="parentName" autoComplete="name" required className="field" placeholder="Full name" {...aria("parentName")} />
        {fieldError("parentName")}
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="studentName" className="mb-1.5 block text-sm font-medium text-navy">
          Student Name <span className="text-gold">*</span>
        </label>
        <input id="studentName" name="studentName" required className="field" placeholder="Child's full name" {...aria("studentName")} />
        {fieldError("studentName")}
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
          Phone Number <span className="text-gold">*</span>
        </label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" placeholder="Mobile number" {...aria("phone")} />
        {fieldError("phone")}
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="classInterested" className="mb-1.5 block text-sm font-medium text-navy">
          Class Interested In <span className="text-gold">*</span>
        </label>
        <select id="classInterested" name="classInterested" required defaultValue="" className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23102C54%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" {...aria("classInterested")}>
          <option value="" disabled>
            Select a class
          </option>
          {classOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {fieldError("classInterested")}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "submitting"} className="btn-primary w-full py-4 disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Submit Enquiry <Send className="size-4" aria-hidden />
            </>
          )}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-3 text-center text-sm text-red-700">
            Something went wrong. Please try again in a moment.
          </p>
        )}
        <p className="mt-4 text-center text-xs text-ink/45">
          We respect your privacy. Your details are used only to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
