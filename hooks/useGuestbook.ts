import { useCallback, useEffect, useState } from "react";
import { withWelcome, type GuestbookEntry, type GuestbookResponse } from "@/lib/guestbook";

type State = { entries: GuestbookEntry[]; count: number; configured: boolean; loading: boolean };

/** Guestbook entries plus sign / remove actions that refresh the list from the server's reply. */
export function useGuestbook() {
  const [state, setState] = useState<State>({ entries: withWelcome([]), count: 0, configured: true, loading: true });

  const apply = (data: GuestbookResponse) =>
    setState({ entries: withWelcome(data.entries), count: data.count, configured: data.configured, loading: false });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/guestbook", { signal: controller.signal })
      .then((r) => r.json())
      .then(apply)
      .catch(() => setState((s) => ({ ...s, loading: false })));
    return () => controller.abort();
  }, []);

  const send = useCallback(async (method: "POST" | "DELETE", message?: string) => {
    const res = await fetch("/api/guestbook", {
      method,
      headers: { "Content-Type": "application/json" },
      body: message === undefined ? undefined : JSON.stringify({ message }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Something went wrong.");
    apply(data);
  }, []);

  const sign = useCallback((message: string) => send("POST", message), [send]);
  const remove = useCallback(() => send("DELETE"), [send]);

  return { ...state, sign, remove };
}
