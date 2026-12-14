const rawBackendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.trim();

function resolveBackendOrigin(): string {
  if (rawBackendUrl) {
    return new URL(rawBackendUrl).origin;
  }
  return process.env.NODE_ENV !== "production" ? "http://localhost:5000" : "";
}

export const backendOrigin = resolveBackendOrigin();

export function portalEventUrl(eventId?: string): string {
  if (!backendOrigin) return "";
  const url = new URL("/home", backendOrigin);
  if (eventId) {
    url.searchParams.set("event", eventId);
  }
  return url.href;
}

export function portalProfileUrl(): string {
  if (!backendOrigin) return "";
  return new URL("/profile.html", backendOrigin).href;
}
