"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAnimatedNavigation } from "@/components/layout/NavigationTransition";
import { getSafeRedirectPath, signInWithCredentials } from "@/features/auth/api/auth";
import { GoogleAuthButton } from "@/features/auth/components/GoogleAuthButton";
import { PasswordField } from "@/features/auth/components/PasswordField";

interface SignInFormProps {
  callbackUrl?: string;
}

interface FieldErrors {
  userId?: string;
  password?: string;
}

export function SignInForm({ callbackUrl }: SignInFormProps) {
  const router = useRouter();
  const navigate = useAnimatedNavigation();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (!userId.trim()) {
      errors.userId = "Please enter your User Id.";
    }
    if (!password) {
      errors.password = "Please enter your password.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const errors = validate();
    setFieldErrors(errors);
    if (errors.userId || errors.password) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await signInWithCredentials({
        userId: userId.trim(),
        password,
      });

      if (result.ok) {
        await navigate(getSafeRedirectPath(result.redirectTo ?? callbackUrl));
        router.refresh();
        return;
      }

      setFormError(result.error ?? "Invalid User Id or password.");
    } catch {
      setFormError("Unable to reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full space-y-5">
      {formError ? (
        <p
          role="alert"
          className="rounded-lg border border-red-400/40 bg-red-950/60 px-3 py-2 text-center text-sm text-red-200"
        >
          {formError}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="sign-in-user-id" className="sr-only">
            User Id
          </label>
          <input
            id="sign-in-user-id"
            name="userId"
            type="text"
            autoComplete="username"
            required
            value={userId}
            onChange={(e) => {
              setUserId(e.target.value);
              if (fieldErrors.userId) {
                setFieldErrors((prev) => ({ ...prev, userId: undefined }));
              }
            }}
            placeholder="User Id"
            aria-invalid={Boolean(fieldErrors.userId)}
            aria-describedby={fieldErrors.userId ? "sign-in-user-id-error" : undefined}
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#E8DEC8] px-4 py-2.5 text-base font-medium text-neutral-900 placeholder:text-[#7A7466] focus:outline-2 focus:outline-offset-2 focus:outline-[#F2B138] disabled:opacity-60"
          />
          {fieldErrors.userId ? (
            <p id="sign-in-user-id-error" className="text-left text-xs text-red-300">
              {fieldErrors.userId}
            </p>
          ) : null}
        </div>

        <PasswordField
          id="sign-in-password"
          name="password"
          label="Password"
          placeholder="Password"
          autoComplete="current-password"
          value={password}
          error={fieldErrors.password}
          disabled={isSubmitting}
          onChange={(value) => {
            setPassword(value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
        />

        <div className="pt-2 text-center">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full border-0 bg-[#F2B138] px-9 py-2.5 text-base font-bold text-neutral-900 transition hover:bg-[#e5a32b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Signing In..." : "Sign In"}
          </Button>
        </div>
      </form>

      <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-white/60">
        <span className="h-px flex-1 bg-white/20" />
        <span>or</span>
        <span className="h-px flex-1 bg-white/20" />
      </div>

      <GoogleAuthButton
        mode="sign-in"
        callbackUrl={callbackUrl}
        disabled={isSubmitting}
        onError={setFormError}
      />
    </div>
  );
}
