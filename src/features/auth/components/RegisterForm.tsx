"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { useAnimatedNavigation } from "@/components/layout/NavigationTransition";
import { getSafeRedirectPath, registerWithCredentials } from "@/features/auth/api/auth";
import { GoogleAuthButton } from "@/features/auth/components/GoogleAuthButton";
import { PasswordField } from "@/features/auth/components/PasswordField";

interface FieldErrors {
  userId?: string;
  password?: string;
  confirmPassword?: string;
}

export function RegisterForm() {
  const router = useRouter();
  const navigate = useAnimatedNavigation();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FieldErrors {
    const errors: FieldErrors = {};
    if (!userId.trim()) {
      errors.userId = "Please enter a User Id.";
    }
    if (!password) {
      errors.password = "Please enter a password.";
    }
    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (password && password !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const errors = validate();
    setFieldErrors(errors);
    if (errors.userId || errors.password || errors.confirmPassword) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await registerWithCredentials({
        userId: userId.trim(),
        password,
        confirmPassword,
      });

      if (result.ok) {
        await navigate(getSafeRedirectPath(result.redirectTo));
        router.refresh();
        return;
      }

      setFormError(result.error ?? "Unable to create account.");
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
          <label htmlFor="register-user-id" className="sr-only">
            User Id
          </label>
          <input
            id="register-user-id"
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
            aria-describedby={fieldErrors.userId ? "register-user-id-error" : undefined}
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#E8DEC8] px-4 py-2.5 text-base font-medium text-neutral-900 placeholder:text-[#7A7466] focus:outline-2 focus:outline-offset-2 focus:outline-[#F2B138] disabled:opacity-60"
          />
          {fieldErrors.userId ? (
            <p id="register-user-id-error" className="text-left text-xs text-red-300">
              {fieldErrors.userId}
            </p>
          ) : null}
        </div>

        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          placeholder="Enter Password"
          autoComplete="new-password"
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

        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Confirm Password"
          autoComplete="new-password"
          value={confirmPassword}
          error={fieldErrors.confirmPassword}
          disabled={isSubmitting}
          onChange={(value) => {
            setConfirmPassword(value);
            if (fieldErrors.confirmPassword) {
              setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }
          }}
        />

        <div className="pt-2 text-center">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full border-0 bg-[#F2B138] px-9 py-2.5 text-base font-bold text-neutral-900 transition hover:bg-[#e5a32b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </Button>
        </div>
      </form>

      <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-white/60">
        <span className="h-px flex-1 bg-white/20" />
        <span>or</span>
        <span className="h-px flex-1 bg-white/20" />
      </div>

      <GoogleAuthButton
        mode="register"
        disabled={isSubmitting}
        onError={setFormError}
      />
    </div>
  );
}
