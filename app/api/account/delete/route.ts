import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/src/lib/config/env";

interface BackendAuthResponse {
  success?: boolean;
  message?: string;
  error?: string;
  data?: {
    access_token?: string;
    token?: string;
  };
}

interface BackendDeleteResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: unknown;
      password?: unknown;
      reason?: unknown;
    };

    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const reason = typeof body.reason === "string" ? body.reason.trim() : "";

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Your TapRent account email and password are required to delete your account.",
        },
        { status: 400 }
      );
    }

    const apiBaseUrl = getApiBaseUrl();
    if (!apiBaseUrl) {
      return NextResponse.json(
        {
          success: false,
          error: "Account deletion service is not configured. Please contact support@usetaprent.com.",
        },
        { status: 503 }
      );
    }

    // 1. Authenticate credentials server-side to obtain a short-lived Bearer token
    const loginRes = await fetch(`${apiBaseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    const loginJson = (await loginRes.json().catch(() => ({}))) as BackendAuthResponse;
    const accessToken = loginJson.data?.access_token || loginJson.data?.token;

    if (!loginRes.ok || !accessToken) {
      return NextResponse.json(
        {
          success: false,
          error:
            loginJson.error ||
            loginJson.message ||
            "Invalid email or password. Please verify your TapRent credentials.",
        },
        { status: loginRes.status >= 400 ? loginRes.status : 401 }
      );
    }

    // 2. Permanently delete account & revoke all sessions via DELETE /user/account
    const deletePayload: { password: string; reason?: string } = { password };
    if (reason) {
      deletePayload.reason = reason;
    }

    const deleteRes = await fetch(`${apiBaseUrl}/user/account`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(deletePayload),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    const deleteJson = (await deleteRes.json().catch(() => ({}))) as BackendDeleteResponse;

    if (!deleteRes.ok || deleteJson.success === false) {
      return NextResponse.json(
        {
          success: false,
          error:
            deleteJson.error ||
            deleteJson.message ||
            "Unable to delete account at this time. Please try again or contact support.",
        },
        { status: deleteRes.status >= 400 ? deleteRes.status : 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          deleteJson.message ||
          "Account successfully deleted and all sessions revoked",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process account deletion right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

