"use client";

import {
  AppBrand,
  SettingsMenu,
  TypeButton,
  TypeCheckbox,
  TypeInput,
} from "shared-lib-web";
import { AlertCircle, ChevronRight, Shield } from "lucide-react";
import { useMemo } from "react";
import { useAuthTranslation } from "../hooks/use-auth-translation";
import { authValidation } from "../hooks/validation";
import { useAuthForm } from "./auth.form.ts";

// HTML only — all logic lives in ./auth.form.ts (skill: same basename).
export function AuthForm() {
  const { t } = useAuthTranslation();
  const {
    isPending,
    control,
    submitForm,
    view,
    setView,
    email,
    error,
    setError,
    showPassword,
    setShowPassword,
    showNewPassword,
    setShowNewPassword,
    handleLogin,
    handleForgot,
    handleResetPassword,
    handleVerifyOtp,
  } = useAuthForm();

  const fieldProps = useMemo(
    () => ({
      loginEmail: {
        control,
        name: "email" as const,
        label: t("login.email"),
        type: "email",
        autoComplete: "email",
        placeholder: "admin@astropeace.org",
        disabled: isPending,
        rules: authValidation.email,
        className: "[&_input]:rounded-full",
      },
      loginPassword: {
        control,
        name: "password" as const,
        label: t("login.password"),
        type: showPassword ? "text" : "password",
        autoComplete: "current-password",
        placeholder: "••••••••",
        disabled: isPending,
        rules: authValidation.password,
        className: "[&_input]:rounded-full [&_input]:pr-12",
      },
      rememberMe: {
        control,
        name: "rememberMe" as const,
        label: t("login.remember"),
      },
      forgotEmail: {
        control,
        name: "email" as const,
        label: t("login.email"),
        type: "email",
        autoComplete: "email",
        placeholder: "admin@astropeace.org",
        disabled: isPending,
        rules: authValidation.email,
      },
      resetOtp: {
        control,
        name: "otp" as const,
        label: t("authVerificationCode"),
        type: "text",
        placeholder: "123456",
        disabled: isPending,
        rules: authValidation.otp,
        className: "[&_input]:text-center [&_input]:font-mono",
      },
      newPassword: {
        control,
        name: "newPassword" as const,
        label: t("authNewPassword"),
        type: showNewPassword ? "text" : "password",
        placeholder: t("authPasswordHint"),
        disabled: isPending,
        rules: authValidation.password,
        className: "[&_input]:pr-12",
      },
      loginOtp: {
        control,
        name: "otp" as const,
        label: t("authEnterOtp"),
        type: "text",
        placeholder: "123456",
        disabled: isPending,
        rules: authValidation.otp,
        className: "[&_input]:text-center [&_input]:font-mono",
      },
    }),
    [control, isPending, showNewPassword, showPassword, t],
  );
  const submitButtonProps = useMemo(
    () => ({
      login: {
        type: "submit" as const,
        label: isPending ? t("authSigningIn") : t("login.submit", "Login"),
        icon: "LogIn" as const,
        isLoading: isPending,
        isBlock: true,
        className: "rounded-xl text-sm shadow-lg shadow-primary/20",
      },
      forgot: {
        type: "submit" as const,
        label: t("authSendResetCode"),
        icon: "ArrowRight" as const,
        isLoading: isPending,
        isBlock: true,
      },
      reset: {
        type: "submit" as const,
        label: t("authUpdatePassword"),
        icon: "CheckCircle2" as const,
        isLoading: isPending,
        isBlock: true,
      },
      otp: {
        type: "submit" as const,
        label: t("authVerifyAndContinue"),
        icon: "ArrowRight" as const,
        isLoading: isPending,
        isBlock: true,
      },
    }),
    [isPending, t],
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-base-200 text-base-content">
      <header className="navbar sticky top-0 z-50 bg-white dark:!bg-black text-black dark:text-white shadow-md">
        <div className="container mx-auto w-full px-4 flex items-center justify-between">
          <AppBrand
            className="gap-1"
            nameClassName="text-sm font-bold leading-tight"
          />
          <SettingsMenu showNavigationMode={false} showLayoutChoice={false} />
        </div>
      </header>
      <main className="container mx-auto flex-grow">
        <div className="flex gap-2">
          <div className="flex-grow">
            <main className="container w-full p-1 overflow-y-auto h-[calc(100vh-88px)] flex items-center justify-end bg-auth-light dark:bg-auth-dark">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[url('/world-map.svg')] bg-[length:75%_auto] bg-center bg-no-repeat"
              />
              <div className="card w-[360px] mx-8 bg-base-100 shadow-xl rounded-lg">
                <div
                  className={`ml-auto w-full rounded-lg bg-base-100 px-4 py-4 text-base-content shadow-xl ${
                    view === "login"
                      ? "min-h-[400px] max-w-[360px]"
                      : "max-w-sm"
                  }`}
                >
                  {/* Top Toolbar: Back Button */}
                  {view !== "login" && (
                    <div className="mb-2 flex min-h-4 items-center justify-between gap-3">
                      <TypeButton
                        type="button"
                        action="ghost"
                        size="sm"
                        icon="ChevronLeft"
                        label={t("authBackToSignIn")}
                        onPress={() => {
                          setError("");
                          setView("login");
                        }}
                        className="gap-1.5 text-xs font-semibold text-base-content/60 hover:text-primary"
                      />
                    </div>
                  )}

                  {/* Title / Description */}
                  <div className="mb-6 text-center">
                    <h2
                      className={`font-semibold tracking-tight ${
                        view === "login"
                          ? "text-2xl text-primary"
                          : "text-2xl text-base-content"
                      }`}
                    >
                      {view === "login" && t("login.title", "Sign In")}
                      {view === "forgot" && t("authForgotPassword")}
                      {view === "reset" && t("authResetPassword")}
                      {view === "otp" && t("authVerifyEmail")}
                    </h2>
                    {view !== "login" && (
                      <p className="mt-1 text-sm text-base-content/60">
                        {view === "forgot" && t("authForgotSubtitle")}
                        {view === "reset" && t("authResetSubtitle")}
                        {view === "otp" &&
                          t("authOtpSubtitle", {
                            email: email || t("authYourEmail"),
                          })}
                      </p>
                    )}
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="mb-5 flex items-center gap-3 rounded-xl border border-error/30 bg-error/15 p-3 text-error">
                      <AlertCircle className="h-5 w-5 shrink-0 text-error" />
                      <p className="text-sm font-medium">{error}</p>
                    </div>
                  )}

                  {/* View 1: Sign In */}
                  {view === "login" && (
                    <form
                      className="space-y-4"
                      onSubmit={submitForm(handleLogin)}
                    >
                      <TypeInput {...fieldProps.loginEmail} />

                      <div className="group relative">
                        <TypeInput {...fieldProps.loginPassword} />
                        <TypeButton
                          type="button"
                          action="ghost"
                          size="sm"
                          label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          icon={showPassword ? "EyeOff" : "Eye"}
                          isIconOnly
                          onPress={() => setShowPassword(!showPassword)}
                          className="absolute right-1 top-9 z-10 !h-8 !min-h-8 !w-8 !p-0 text-base-content/60 opacity-0 transition-opacity group-focus-within:opacity-100 focus:opacity-100"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <TypeCheckbox {...fieldProps.rememberMe} />
                        <TypeButton
                          type="button"
                          action="link"
                          label={t("authForgotPasswordLink", "Forgot Password?")}
                          onPress={() => {
                            setError("");
                            setView("forgot");
                          }}
                          className="p-0 text-sm"
                        />
                      </div>

                      <TypeButton {...submitButtonProps.login} />
                    </form>
                  )}

                  {/* View 2: Forgot Password */}
                  {view === "forgot" && (
                    <form
                      className="space-y-4"
                      onSubmit={submitForm(handleForgot)}
                    >
                      <TypeInput {...fieldProps.forgotEmail} />

                      <TypeButton {...submitButtonProps.forgot} />
                    </form>
                  )}

                  {/* View 3: Reset Password with OTP */}
                  {view === "reset" && (
                    <form
                      className="space-y-4"
                      onSubmit={submitForm(handleResetPassword)}
                    >
                      <TypeInput {...fieldProps.resetOtp} />

                      <div className="group relative">
                        <TypeInput {...fieldProps.newPassword} />
                        <TypeButton
                          type="button"
                          action="ghost"
                          size="sm"
                          label={
                            showNewPassword
                              ? "Hide password"
                              : "Show password"
                          }
                          icon={showNewPassword ? "EyeOff" : "Eye"}
                          isIconOnly
                          onPress={() =>
                            setShowNewPassword(!showNewPassword)
                          }
                          className="absolute right-1 top-9 z-10 !h-8 !min-h-8 !w-8 !p-0 text-base-content/60 opacity-0 transition-opacity group-focus-within:opacity-100 focus:opacity-100"
                        />
                      </div>

                      <TypeButton {...submitButtonProps.reset} />
                    </form>
                  )}

                  {/* View 4: OTP Verification */}
                  {view === "otp" && (
                    <form
                      className="space-y-4"
                      onSubmit={submitForm(handleVerifyOtp)}
                    >
                      <TypeInput {...fieldProps.loginOtp} />

                      <TypeButton {...submitButtonProps.otp} />
                    </form>
                  )}

                  {/* Divider */}
                  {/* {view !== "login" && ( */}
                  <div className="mt-8">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-base-300"></div>
                      </div>
                      <div className="relative flex justify-center text-xs">
                        <span className="rounded-full border border-base-300 bg-base-100 px-3 font-medium text-base-content/60">
                          {t("authPlatform")}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* )} */}

                  {/* {view !== "login" && ( */}
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-1 text-sm">
                    <span className="text-base-content/60">
                      {t("authNeedHelp")}{" "}
                    </span>
                    <a
                      href="mailto:support@botnbolt.com"
                      className="group inline-flex items-center gap-1 font-medium text-primary transition-colors hover:underline"
                    >
                      <Shield className="h-4 w-4" />
                      {t("authContactAdmin")}
                      <ChevronRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                  {/* )} */}
                </div>
              </div>
            </main>
          </div>
        </div>
      </main>
    </div>
  );
}
