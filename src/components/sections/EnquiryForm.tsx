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
