import { NextResponse } from "next/server";

const FORM_ENDPOINT =
  "https://ywwxvriolxwuqcwjaluh.supabase.co/functions/v1/form-submit/197a134e-fc08-43c9-9c85-9da89f3c4190";
const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { success: false, error: "Turnstile is not configured." };
  }
  if (!token) {
    return { success: false, error: "Missing Turnstile token." };
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (ip) body.set("remoteip", ip);

  const result = await fetch(SITEVERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const outcome = await result.json();
  if (!outcome?.success) {
    return {
      success: false,
      error: "Turnstile verification failed.",
      codes: outcome?.["error-codes"] || [],
    };
  }
  return { success: true };
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const token =
      formData.get("cf-turnstile-response") ||
      formData.get("turnstile_token") ||
      "";

    const forwarded = request.headers.get("x-forwarded-for") || "";
    const ip = forwarded.split(",")[0].trim() || request.headers.get("x-real-ip") || "";

    const verified = await verifyTurnstile(String(token), ip);
    if (!verified.success) {
      return NextResponse.json(
        { success: false, error: verified.error || "Verification failed." },
        { status: 400 }
      );
    }

    // Don't forward Turnstile fields to the form endpoint
    formData.delete("cf-turnstile-response");
    formData.delete("turnstile_token");

    const upstream = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    });

    let data = null;
    try {
      data = await upstream.json();
    } catch {
      data = null;
    }

    if (!upstream.ok || data?.success === false || data?.success === "false") {
      return NextResponse.json(
        {
          success: false,
          error: data?.error || data?.message || "Submission failed",
        },
        { status: upstream.ok ? 400 : upstream.status }
      );
    }

    return NextResponse.json(data || { success: true, redirect: "/thank-you" });
  } catch {
    return NextResponse.json(
      { success: false, error: "Unable to process the request." },
      { status: 500 }
    );
  }
}
