const FORMS_APPS_SCRIPT_URL = process.env.FORMS_APPS_SCRIPT_URL;

const ALLOWED_FIELDS = new Set([
  "formType",
  "name",
  "phone",
  "email",
  "childName",
  "childAge",
  "service",
  "preferredDate",
  "preferredTime",
  "message",
  "feedbackRole",
  "feedback",
  "website",
]);

const ALLOWED_FORM_TYPES = new Set(["Appointment", "Enquiry", "Feedback"]);

export async function POST(request: Request) {
  try {
    const payload: unknown = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return Response.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 },
      );
    }

    const entries = Object.entries(payload);
    if (entries.length > ALLOWED_FIELDS.size) {
      return Response.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 },
      );
    }

    const params = new URLSearchParams();
    for (const [key, value] of entries) {
      if (!ALLOWED_FIELDS.has(key) || typeof value !== "string") {
        return Response.json(
          { success: false, message: "Invalid form submission." },
          { status: 400 },
        );
      }
      if (value.length > 3000 || value.includes("\u0000")) {
        return Response.json(
          { success: false, message: "One or more fields are invalid." },
          { status: 400 },
        );
      }
      params.set(key, value.trim());
    }

    const formType = params.get("formType") ?? "";
    const name = params.get("name") ?? "";
    const phone = params.get("phone") ?? "";
    const email = params.get("email") ?? "";
    const honeyPot = params.get("website") ?? "";

    if (honeyPot) {
      return Response.json({ success: true });
    }
    if (!ALLOWED_FORM_TYPES.has(formType) || name.length < 2 || name.length > 100) {
      return Response.json(
        { success: false, message: "Please provide valid required information." },
        { status: 400 },
      );
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (
      formType !== "Feedback" &&
      !/^[6-9]\d{9}$/.test(phoneDigits) &&
      !/^91[6-9]\d{9}$/.test(phoneDigits)
    ) {
      return Response.json(
        { success: false, message: "Please provide a valid Indian phone number." },
        { status: 400 },
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (!FORMS_APPS_SCRIPT_URL && process.env.FORMS_TEST_MODE === "true") {
      return Response.json({
        success: true,
        testMode: true,
        message: "Test submission accepted. No external form service was called.",
      });
    }

    if (!FORMS_APPS_SCRIPT_URL) {
      return Response.json(
        { success: false, message: "The form service is not configured." },
        { status: 503 },
      );
    }

    const upstream = await fetch(FORMS_APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: params.toString(),
      cache: "no-store",
      redirect: "follow",
    });

    const result: unknown = await upstream.json();
    if (!upstream.ok || !result || typeof result !== "object" || !("success" in result) || result.success !== true) {
      const message =
        result && typeof result === "object" && "message" in result && typeof result.message === "string"
          ? result.message
          : "The form service could not save your submission.";
      return Response.json({ success: false, message }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      {
        success: false,
        message: "We could not submit your form right now. Please try again.",
      },
      { status: 502 },
    );
  }
}