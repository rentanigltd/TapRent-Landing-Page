import { getApiBaseUrl } from "@/src/lib/config/env";
import type { ApiEnvelope, ApiResult } from "@/src/types/api";

interface FetchOptions {
  params?: Record<string, string | number | boolean | undefined | null>;
  revalidateSeconds?: number;
  timeoutMs?: number;
}

export async function publicApiGet<T>(
  path: string,
  options: FetchOptions = {}
): Promise<ApiResult<T>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return {
      ok: false,
      reason: "not_configured",
      message:
        "Live property listings are not connected yet. Configure NEXT_PUBLIC_API_URL to load real listings from the TapRent backend.",
    };
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${baseUrl}${normalizedPath}`);

  if (options.params) {
    for (const [key, value] of Object.entries(options.params)) {
      if (value !== undefined && value !== null && String(value).trim() !== "") {
        url.searchParams.set(key, String(value).trim());
      }
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 8000);

  try {
    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
      next:
        typeof options.revalidateSeconds === "number"
          ? { revalidate: options.revalidateSeconds }
          : undefined,
    });

    clearTimeout(timeout);

    if (response.status === 404) {
      return {
        ok: false,
        reason: "not_found",
        status: 404,
        message: "The requested record could not be found.",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        reason: "server_error",
        status: response.status,
        message: `Unable to load data right now (HTTP ${response.status}).`,
      };
    }

    const json = (await response.json()) as ApiEnvelope<T>;
    if (!json || typeof json !== "object" || json.success === false) {
      return {
        ok: false,
        reason: "bad_response",
        message:
          json?.error || json?.message || "Unexpected response from the server.",
      };
    }

    return {
      ok: true,
      data: json.data,
    };
  } catch (err) {
    clearTimeout(timeout);
    if (err instanceof Error && err.name === "AbortError") {
      return {
        ok: false,
        reason: "timeout",
        message: "The request took too long to respond. Please try again.",
      };
    }
    return {
      ok: false,
      reason: "network",
      message:
        "We could not reach the listing service right now. Please check your connection and try again.",
    };
  }
}

