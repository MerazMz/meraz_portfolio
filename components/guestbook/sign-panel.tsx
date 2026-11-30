import { useEffect, useState, type FormEvent } from "react";
import { getProviders, signIn, signOut, useSession } from "next-auth/react";
import { Loader2 } from "lucide-react";
import { MESSAGE_MAX, type GuestbookEntry } from "@/lib/guestbook";
import { cn } from "@/utils";
import { Avatar } from "./avatar";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.94l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06L5.84 9.9C6.71 7.3 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

type Props = {
  mine: GuestbookEntry | undefined;
  onSign: (message: string) => Promise<void>;
  onRemove: () => Promise<void>;
};

export function SignPanel({ mine, onSign, onRemove }: Props) {
  const { data: session, status } = useSession();
  const [googleReady, setGoogleReady] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState<"sign" | "remove" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getProviders()
      .then((p) => setGoogleReady(Boolean(p?.google)))
      .catch(() => setGoogleReady(false));
  }, []);

  useEffect(() => {
    if (mine) setMessage(mine.message);
  }, [mine]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy("sign");
    try {
      await onSign(message);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setError(null);
    setBusy("remove");
    try {
      await onRemove();
      setMessage("");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const left = MESSAGE_MAX - message.length;

  return (
    <div className="flex min-h-[19rem] w-full flex-col rounded-[22px] border border-white/[0.09] bg-[#0a0a0a] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-7">
      <h2 className="font-outfit text-[1.6rem] font-bold leading-[1.05] tracking-tight text-fg">
        Leave your
        <span className="block font-nyght font-normal italic text-fg-3">Signature!</span>
      </h2>

      {status === "authenticated" && session.user ? (
        <form onSubmit={submit} className="mt-5 flex flex-1 flex-col">
          <div className="flex items-center gap-3">
            <Avatar name={session.user.name ?? "You"} src={session.user.image ?? null} className="size-8" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-outfit text-sm font-medium text-fg">{session.user.name}</p>
              <button
                type="button"
                onClick={() => signOut({ redirect: false })}
                className="font-outfit text-xs text-fg-3 transition-colors fine:hover:text-fg"
              >
                Sign out
              </button>
            </div>
          </div>

          <label htmlFor="guestbook-message" className="sr-only">
            Your message
          </label>
          <textarea
            id="guestbook-message"
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MESSAGE_MAX))}
            placeholder="Say something nice…"
            rows={3}
            className="mt-4 w-full flex-1 resize-none rounded-[14px] border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 font-outfit text-sm leading-relaxed text-fg outline-none transition-colors placeholder:text-fg-3 focus:border-white/25"
            data-lenis-prevent=""
          />
          <div className="mt-2 flex items-center justify-between font-outfit text-[11px] text-fg-3">
            <span role="status" aria-live="polite" className={cn(error && "text-red-400", saved && "text-success")}>
              {error ?? (saved ? "Signed. Thank you!" : mine ? "You can edit your signature anytime." : "")}
            </span>
            <span className={cn("tabular-nums", left < 20 && "text-orange-400")}>{left}</span>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={busy !== null || !message.trim()}
              className="press inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white font-outfit text-sm font-semibold text-black transition-opacity disabled:opacity-50"
            >
              {busy === "sign" ? <Loader2 className="size-4 animate-spin" /> : null}
              {mine ? "Update signature" : "Sign guestbook"}
            </button>
            {mine ? (
              <button
                type="button"
                onClick={remove}
                disabled={busy !== null}
                className="press inline-flex h-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-4 font-outfit text-sm text-fg-2 transition-colors fine:hover:text-fg disabled:opacity-50"
              >
                {busy === "remove" ? <Loader2 className="size-4 animate-spin" /> : "Remove"}
              </button>
            ) : null}
          </div>
        </form>
      ) : (
        <div className="mt-5 flex flex-1 flex-col">
          <p className="max-w-[17rem] font-outfit text-[13px] leading-relaxed text-fg-3">
            Sign in to leave your mark and let me know you stopped by.
          </p>
          <div className="mt-auto pt-10">
            <button
              type="button"
              onClick={() => signIn("google")}
              disabled={status === "loading" || !googleReady}
              className="press inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-white font-outfit text-sm font-semibold text-black transition-opacity disabled:opacity-60"
            >
              {status === "loading" || googleReady === null ? <Loader2 className="size-4 animate-spin" /> : <GoogleIcon />}
              Google
            </button>
            <p className="mt-5 text-center font-outfit text-[10px] leading-snug text-fg-3/80">
              {googleReady === false
                ? "Sign-in is being set up. Check back soon."
                : "Your name and photo will appear with your signature."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
