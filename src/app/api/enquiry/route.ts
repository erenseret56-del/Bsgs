/**
 * Admission enquiry endpoint.
 *
 * TODO: connect to a real destination before launch — e.g. send an email
 * (Resend / SMTP), save to a database or forward to a Google Sheet / CRM.
 * For now it validates the payload and logs it on the server.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const enquiry = {
    parentName: str("parentName"),
    studentName: str("studentName"),
    phone: str("phone"),
    classInterested: str("classInterested"),
  };

  const valid =
    enquiry.parentName.length >= 2 &&
    enquiry.parentName.length <= 120 &&
    enquiry.studentName.length >= 2 &&
    enquiry.studentName.length <= 120 &&
    /^[+]?[\d\s-]{7,15}$/.test(enquiry.phone) &&
    enquiry.classInterested.length > 0 &&
    enquiry.classInterested.length <= 40;

  if (!valid) {
    return Response.json({ ok: false, error: "Invalid enquiry" }, { status: 422 });
  }

  console.info("[enquiry] new admission enquiry", enquiry);
  return Response.json({ ok: true });
}
