import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, LockKeyhole } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteFooter, SiteHeader } from "@/components/samrudhi/site-shell";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Administrator Sign-In | Samrudhi Constructions" },
      { name: "description", content: "Secure sign-in for the Samrudhi Constructions administrator area." },
      { property: "og:title", content: "Administrator Sign-In | Samrudhi Constructions" },
      { property: "og:description", content: "Secure access to Samrudhi Constructions enquiry management." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdministratorSignInPage,
});

function AdministratorSignInPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErrorMessage("Those sign-in details could not be verified. Please try again.");
        return;
      }
      await navigate({ to: "/admin/enquiries" });
    } catch {
      setErrorMessage("Sign-in is unavailable right now. Please try again shortly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="bg-muted py-12 sm:py-20">
        <div className="site-container grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:items-center">
          <div>
            <p className="section-kicker">Private access</p>
            <h1 className="display-font mt-3 text-4xl font-semibold leading-tight text-primary sm:text-6xl">Administrator sign-in</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Sign in with an existing administrator account to review customer enquiries and update follow-up status.
            </p>
          </div>
          <form className="border border-border bg-card p-5 shadow-elegant sm:p-7" onSubmit={handleSubmit}>
            <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
              <span className="grid size-10 place-items-center border border-secondary/70 bg-accent text-primary">
                <LockKeyhole aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold text-primary">Sign in</h2>
                <p className="text-xs text-muted-foreground">Administrator access only</p>
              </div>
            </div>
            <label className="mb-4 block">
              <span className="field-label">Email address</span>
              <Input autoComplete="email" maxLength={254} name="email" placeholder="name@example.com" required type="email" />
            </label>
            <label className="block">
              <span className="field-label">Password</span>
              <Input autoComplete="current-password" name="password" required type="password" />
            </label>
            {errorMessage ? <p className="mt-4 text-sm text-destructive" role="alert">{errorMessage}</p> : null}
            <Button className="mt-5 w-full" disabled={isSubmitting} size="lg" type="submit">
              {isSubmitting ? "Signing in…" : "Sign in securely"}
              {isSubmitting ? null : <ArrowRight aria-hidden="true" />}
            </Button>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Access is limited to accounts assigned by Samrudhi Constructions. Public account creation is disabled.
            </p>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}