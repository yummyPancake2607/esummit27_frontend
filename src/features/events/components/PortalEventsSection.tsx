"use client";

import { useEffect, useState } from "react";
import { backendOrigin, portalEventUrl, portalProfileUrl } from "@/config/portal";

interface PortalEvent {
  id: string;
  slug?: string;
  name: string;
  club?: string | null;
  description?: string | null;
  price: number;
  paymentTrigger?: string | null;
  isTeamEvent?: boolean;
  minTeamSize?: number | null;
  maxTeamSize?: number | null;
}

function formatPaymentLabel(event: PortalEvent): string {
  if (event.price <= 0) return "Free";
  return event.paymentTrigger === "after_round"
    ? `₹${event.price} · Pay after promotion`
    : `₹${event.price} · Pay at registration`;
}

export function PortalEventsSection() {
  const [events, setEvents] = useState<PortalEvent[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    backendOrigin ? "loading" : "idle",
  );

  useEffect(() => {
    if (!backendOrigin) return;
    let cancelled = false;

    fetch(`${backendOrigin}/api/events`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = (await res.json()) as { data?: { events?: PortalEvent[] } };
        if (!cancelled) {
          setEvents(body.data?.events ?? []);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!backendOrigin) return null;

  const portalHref = portalEventUrl();
  const profileHref = portalProfileUrl();

  return (
    <section aria-labelledby="live-portal-events" className="mt-10 rounded-lg border border-neutral-200 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 id="live-portal-events" className="text-xl font-semibold">
            Registration &amp; Checkout Portal
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Register for live events, apply optional campus ambassador referral codes, and complete checkout in the portal.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <a href={portalHref} className="rounded border border-neutral-900 px-3 py-1.5 font-medium no-underline hover:bg-neutral-100">
            Open Event Portal
          </a>
          <a href={profileHref} className="rounded border border-neutral-300 px-3 py-1.5 no-underline hover:bg-neutral-100">
            My Registrations &amp; Round Payments
          </a>
        </div>
      </div>

      {status === "loading" && (
        <p className="mt-4 text-sm text-neutral-500">Loading live events from portal...</p>
      )}

      {status === "error" && (
        <p className="mt-4 text-sm text-neutral-600">
          Could not load live events right now. You can still open the{" "}
          <a href={portalHref}>registration portal</a> directly.
        </p>
      )}

      {status === "ready" && events.length === 0 && (
        <p className="mt-4 text-sm text-neutral-600">
          No published events in the backend yet. Create one in the admin panel, then reload this page.
        </p>
      )}

      {status === "ready" && events.length > 0 && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {events.map((event) => (
            <li key={event.id} className="flex flex-col justify-between rounded-md border border-neutral-200 p-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{event.name}</h3>
                  <span className="shrink-0 rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-800">
                    {formatPaymentLabel(event)}
                  </span>
                </div>
                {event.club && (
                  <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">{event.club}</p>
                )}
                {event.description && (
                  <p className="mt-2 text-sm text-neutral-700">{event.description}</p>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 text-sm">
                <span className="text-neutral-500">
                  {event.isTeamEvent
                    ? `Team (${event.minTeamSize ?? 2}-${event.maxTeamSize ?? 4})`
                    : "Solo"}
                </span>
                <a href={portalEventUrl(event.id)} className="font-medium">
                  Open Checkout &rarr;
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
