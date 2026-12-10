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
