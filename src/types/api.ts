export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
  error?: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total?: number;
  total_records?: number;
  total_pages: number;
  has_next?: boolean;
  has_prev?: boolean;
}

export type ApiFailureReason =
  | "not_configured"
  | "network"
  | "timeout"
  | "not_found"
  | "server_error"
  | "bad_response";

export type ApiResult<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      reason: ApiFailureReason;
      status?: number;
      message: string;
    };

