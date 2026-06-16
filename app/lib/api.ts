import { Result } from "./definitions";

export class ApiError<T> extends Error {
  status: number;
  statusText: string;
  data: Result<T> | null;

  constructor(status: number, statusText: string, data: Result<T> | null) {
    super(`HTTP Error ${status}: ${statusText}`);

    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
    this.data = data;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export type QueryValue = string | number | boolean | null | undefined;

export type QueryParams = Record<string, QueryValue>;

export type RequestBody =
  | FormData
  | URLSearchParams
  | Blob
  | ArrayBuffer
  | ArrayBufferView
  | object
  | string
  | null
  | undefined;

export interface RequestConfig extends Omit<RequestInit, "method" | "body"> {
  params?: QueryParams;
  baseUrl?: string;
}

const DEFAULT_BASE_URL = "https://localhost:44354/";

function resolveUrl(
  endpoint: string,
  baseUrl: string = DEFAULT_BASE_URL,
): string {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;

  const normalizedEndpoint = endpoint.startsWith("/")
    ? endpoint.slice(1)
    : endpoint;

  return `${normalizedBase}${normalizedEndpoint}`;
}

function buildUrl(
  endpoint: string,
  params?: QueryParams,
  baseUrl?: string,
): string {
  const url = new URL(resolveUrl(endpoint, baseUrl));

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  return url.toString();
}

function preparePayload(
  data: RequestBody,
  headers?: HeadersInit,
): {
  body: BodyInit | undefined;
  headers: Headers;
} {
  const requestHeaders = new Headers(headers);

  if (data === undefined || data === null) {
    return {
      body: undefined,
      headers: requestHeaders,
    };
  }

  if (data instanceof FormData) {
    return {
      body: data,
      headers: requestHeaders,
    };
  }

  if (data instanceof URLSearchParams) {
    if (!requestHeaders.has("Content-Type")) {
      requestHeaders.set("Content-Type", "application/x-www-form-urlencoded");
    }

    return {
      body: data,
      headers: requestHeaders,
    };
  }

  if (
    data instanceof Blob ||
    data instanceof ArrayBuffer ||
    ArrayBuffer.isView(data)
  ) {
    return {
      body: data as BodyInit,
      headers: requestHeaders,
    };
  }

  if (typeof data === "object") {
    if (!requestHeaders.has("Content-Type")) {
      requestHeaders.set("Content-Type", "application/json");
    }

    return {
      body: JSON.stringify(data),
      headers: requestHeaders,
    };
  }

  return {
    body: data,
    headers: requestHeaders,
  };
}

async function parseResponse<T>(response: Response): Promise<Result<T>> {
  let result: Result<T> | null = null;

  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    const text = await response.text();

    result = text ? (JSON.parse(text) as Result<T>) : null;
  } else {
    const text = await response.text();

    result = {
      success: response.ok,
      resultCode: response.status.toString(),
      message: text || response.statusText,
      messageTitle: response.statusText,
      data: null,
    };
  }

  if (!response.ok) {
    throw new ApiError<T>(response.status, response.statusText, result);
  }

  return result as Result<T>;
}

async function request<T>(
  method: string,
  endpoint: string,
  data?: RequestBody,
  config: RequestConfig = {},
): Promise<Result<T>> {
  const { params, baseUrl, headers = {}, ...restConfig } = config;

  const url = buildUrl(endpoint, params, baseUrl);

  const payload =
    method === "GET" || method === "DELETE"
      ? {
          body: undefined,
          headers: new Headers(headers),
        }
      : preparePayload(data, headers);

  const response = await fetch(url, {
    method,
    headers: payload.headers,
    body: payload.body,
    ...restConfig,
  });

  return parseResponse<T>(response);
}

export const api = {
  get<T>(endpoint: string, params?: QueryParams, config?: RequestConfig) {
    return request<T>("GET", endpoint, undefined, {
      ...config,
      params,
    });
  },

  post<T, D extends RequestBody>(
    endpoint: string,
    data: D,
    config?: RequestConfig,
  ) {
    return request<T>("POST", endpoint, data, config);
  },

  put<T, D extends RequestBody>(
    endpoint: string,
    data: D,
    config?: RequestConfig,
  ) {
    return request<T>("PUT", endpoint, data, config);
  },

  patch<T, D extends RequestBody>(
    endpoint: string,
    data: D,
    config?: RequestConfig,
  ) {
    return request<T>("PATCH", endpoint, data, config);
  },

  delete<T>(endpoint: string, params?: QueryParams, config?: RequestConfig) {
    return request<T>("DELETE", endpoint, undefined, {
      ...config,
      params,
    });
  },
};
