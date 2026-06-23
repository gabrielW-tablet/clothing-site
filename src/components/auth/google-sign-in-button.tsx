"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

type GoogleSignInButtonProps = {
  mode?: "signin" | "signup";
  callbackUrl?: string;
  className?: string;
};

type OAuthSetup = {
  googleRedirectUri: string;
  googleRedirectUris: string[];
  googleJavaScriptOrigins: string[];
  googleConsoleUrl: string;
};

export function GoogleSignInButton({
  mode = "signin",
  callbackUrl: callbackOverride,
  className,
}: GoogleSignInButtonProps) {
  const searchParams = useSearchParams();
  const [available, setAvailable] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [setup, setSetup] = useState<OAuthSetup | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const authError = searchParams.get("error");
  const showRedirectHelp =
    authError === "OAuthSignin" ||
    authError === "Callback" ||
    authError === "Configuration";

  useEffect(() => {
    fetch("/api/auth/providers")
      .then((res) => res.json())
      .then((providers) => setAvailable(Boolean(providers.google)))
      .catch(() => setAvailable(false));

    fetch("/api/auth/oauth-setup")
      .then((res) => res.json())
      .then((data) => setSetup(data))
      .catch(() => setSetup(null));
  }, []);

  const callbackUrl =
    callbackOverride ||
    searchParams.get("callbackUrl") ||
    (mode === "signup" ? "/profile" : "/");

  const handleGoogleSignIn = async () => {
    if (!available) return;
    setLoading(true);
    await signIn("google", { callbackUrl });
  };

  const copyText = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };

  if (available === null) {
    return (
      <div className={`h-12 w-full border border-page-dark/30 bg-surface animate-pulse ${className ?? ""}`} aria-hidden />
    );
  }

  if (!available) {
    return (
      <div className={`rounded border border-page-dark/40 bg-surface px-4 py-3 text-xs text-luxury-muted text-center ${className ?? ""}`}>
        <p className="font-medium text-luxury-black mb-1">Google Sign-In</p>
        <p>
          Add <span className="font-medium">GOOGLE_CLIENT_ID</span> and{" "}
          <span className="font-medium">GOOGLE_CLIENT_SECRET</span> to your{" "}
          <span className="font-medium">.env</span> file, then restart the server.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      {showRedirectHelp && setup && (
        <GoogleAccessBlockedHelp setup={setup} copied={copied} onCopy={copyText} />
      )}

      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 border border-page-dark/50 bg-surface-elevated px-4 py-3 text-sm font-medium transition-colors hover:border-gold hover:bg-surface disabled:opacity-60"
      >
        <GoogleIcon />
        {loading ? "Connecting..." : "Continue with Google"}
      </button>

      <p className="mt-2 text-center text-[11px] text-luxury-muted">
        Use <strong className="text-luxury-black">http://localhost:3000</strong> in your browser (not an IP address).
      </p>
    </div>
  );
}

function GoogleAccessBlockedHelp({
  setup,
  copied,
  onCopy,
}: {
  setup: OAuthSetup;
  copied: string | null;
  onCopy: (text: string) => void;
}) {
  return (
    <div className="mb-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-950">
      <p className="font-semibold mb-1">Access blocked — Error 400: redirect_uri_mismatch</p>
      <p className="mb-3">
        Fix in{" "}
        <a
          href={setup.googleConsoleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium underline"
        >
          Google Cloud Console
        </a>{" "}
        → your OAuth client → add <strong>all</strong> of these:
      </p>

      <p className="font-medium mb-1">Authorized JavaScript origins:</p>
      <ul className="mb-3 space-y-1">
        {setup.googleJavaScriptOrigins.map((origin) => (
          <li key={origin} className="flex items-center gap-2">
            <code className="flex-1 break-all rounded bg-white px-2 py-0.5 border border-red-200">{origin}</code>
            <button type="button" onClick={() => onCopy(origin)} className="shrink-0 text-[10px] underline">
              {copied === origin ? "Copied" : "Copy"}
            </button>
          </li>
        ))}
      </ul>

      <p className="font-medium mb-1">Authorized redirect URIs:</p>
      <ul className="space-y-1">
        {setup.googleRedirectUris.map((uri) => (
          <li key={uri} className="flex items-center gap-2">
            <code className="flex-1 break-all rounded bg-white px-2 py-0.5 border border-red-200">{uri}</code>
            <button type="button" onClick={() => onCopy(uri)} className="shrink-0 text-[10px] underline">
              {copied === uri ? "Copied" : "Copy"}
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-3 text-red-800">Click Save in Google Console, wait 2–5 minutes, then try again.</p>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.56 2.95-2.23 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
