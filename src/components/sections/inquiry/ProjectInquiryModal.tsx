"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import {
  detectBrowserTimeZoneOption,
  INQUIRY_STEP_FIELDS,
  projectInquirySchema,
  type ProjectInquiryFormValues,
} from "@/lib/project-inquiry-schema";
import { Button } from "@/components/ui/Button";
import {
  ProjectInquiryProgress,
  type InquiryStep,
} from "@/components/sections/inquiry/ProjectInquiryProgress";
import { ProjectInquiryStepOne } from "@/components/sections/inquiry/ProjectInquiryStepOne";
import { ProjectInquiryStepTwo } from "@/components/sections/inquiry/ProjectInquiryStepTwo";
import { ProjectInquiryStepThree } from "@/components/sections/inquiry/ProjectInquiryStepThree";
import { ProjectInquiryStepFour } from "@/components/sections/inquiry/ProjectInquiryStepFour";

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectInquiryModal({
  isOpen,
  onClose,
  returnFocusRef,
}: ProjectInquiryModalProps) {
  const [currentStep, setCurrentStep] = useState<InquiryStep>(1);
  const [submissionState, setSubmissionState] = useState<SubmissionState>({
    status: "idle",
  });
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    setError,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProjectInquiryFormValues>({
    resolver: zodResolver(projectInquirySchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      workEmail: "",
      phoneNumber: "",
      companyName: "",
      currentWebsiteUrl: "",
      services: [],
      projectDescription: "",
      hasCurrentWebsite: "",
      referenceWebsites: "",
      estimatedBudget: "",
      startTimeline: "",
      engagementType: "",
      additionalInfo: "",
      preferredMeetingDate: "",
      preferredMeetingTime: "",
      timeZone: "",
      meetingPlatform: "",
      callTopics: "",
      companyWebsiteHp: "",
      turnstileToken: "",
    },
  });

  // Auto-detect browser timezone once on client mount if user hasn't chosen one yet
  useEffect(() => {
    if (!isOpen) return;
    const currentTz = watch("timeZone");
    if (!currentTz) {
      setValue("timeZone", detectBrowserTimeZoneOption(), {
        shouldDirty: false,
      });
    }
  }, [isOpen, setValue, watch]);

  // Body scroll lock, initial focus, focus trap, and Escape handling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (submissionState.status === "submitting") return;
        if (isDirty && submissionState.status !== "success") {
          setConfirmDiscardOpen(true);
        } else {
          onClose();
        }
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, isDirty, submissionState.status, onClose]);

  // Restore focus to opening trigger when modal closes, and ensure Step 01 on fresh open
  const wasOpenRef = useRef(false);
  useEffect(() => {
    if (!wasOpenRef.current && isOpen) {
      setConfirmDiscardOpen(false);
      if (submissionState.status === "success") {
        reset();
        setSubmissionState({ status: "idle" });
      }
      setCurrentStep(1);
    }
    if (wasOpenRef.current && !isOpen) {
      returnFocusRef.current?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, returnFocusRef, reset, submissionState.status]);

  // Scroll modal body to top on step change
  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [currentStep, submissionState.status]);

  if (!isOpen) return null;

  const requestClose = () => {
    if (submissionState.status === "submitting") return;
    if (isDirty && submissionState.status !== "success") {
      setConfirmDiscardOpen(true);
      return;
    }
    setConfirmDiscardOpen(false);
    onClose();
  };

  const handleDiscardAndClose = () => {
    reset();
    setCurrentStep(1);
    setSubmissionState({ status: "idle" });
    setConfirmDiscardOpen(false);
    onClose();
  };

  const handleNextStep = async () => {
    const fields = INQUIRY_STEP_FIELDS[currentStep];
    const valid = await trigger(fields, { shouldFocus: true });
    if (!valid) return;

    setSubmissionState((prev) =>
      prev.status === "error" ? { status: "idle" } : prev
    );
    setCurrentStep((prev) => (prev < 4 ? ((prev + 1) as InquiryStep) : prev));
  };

  const handlePreviousStep = () => {
    setSubmissionState((prev) =>
      prev.status === "error" ? { status: "idle" } : prev
    );
    setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as InquiryStep) : prev));
  };

  const onSubmit = async (values: ProjectInquiryFormValues) => {
    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          for (const [field, messages] of Object.entries(payload.fieldErrors)) {
            const firstMsg = messages?.[0];
            if (firstMsg && field in values) {
              setError(field as keyof ProjectInquiryFormValues, {
                type: "server",
                message: firstMsg,
              });
            }
          }
        }

        setSubmissionState({
          status: "error",
          message:
            payload?.error ||
            "Your inquiry could not be delivered right now. Please review your details or try again later.",
        });
        return;
      }

      setSubmissionState({ status: "success" });
    } catch {
      setSubmissionState({
        status: "error",
        message:
          "A network error prevented your inquiry from being sent. Your entries have been preserved so you can try again.",
      });
    }
  };

  const handleBackToHomepage = () => {
    reset();
    setCurrentStep(1);
    setSubmissionState({ status: "idle" });
    setConfirmDiscardOpen(false);
    onClose();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-0 backdrop-blur-sm md:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          requestClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        className="flex h-[100dvh] w-full flex-col bg-[var(--bg-surface)] md:h-auto md:max-h-[90vh] md:max-w-[1000px] md:rounded-sm md:border md:border-[var(--border-strong)]"
      >
        {/* Modal Header */}
        <div className="shrink-0 space-y-5 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)] px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
                PROJECT INQUIRY
              </p>
              <h2
                id="inquiry-modal-title"
                className="mt-1 font-display text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl"
              >
                Tell Me About Your Project
              </h2>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={requestClose}
              aria-label="Close project inquiry modal"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {submissionState.status !== "success" && (
            <ProjectInquiryProgress currentStep={currentStep} />
          )}
        </div>

        {/* Unsaved Changes Confirmation Banner */}
        {confirmDiscardOpen && (
          <div
            role="alert"
            className="shrink-0 flex flex-col items-start justify-between gap-3 border-b border-[var(--border-strong)] bg-[#1C1C1C] px-5 py-3.5 sm:flex-row sm:items-center sm:px-8"
          >
            <p className="text-xs text-[var(--text-primary)] sm:text-sm">
              Discard your unfinished inquiry? Entered details will be lost.
            </p>
            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmDiscardOpen(false)}
              >
                Keep Editing
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleDiscardAndClose}
              >
                Discard &amp; Close
              </Button>
            </div>
          </div>
        )}

        {/* Modal Body */}
        {submissionState.status === "success" ? (
          <div
            ref={scrollBodyRef}
            className="flex-1 overflow-y-auto px-5 py-10 sm:px-8 sm:py-14"
          >
            <div
              role="status"
              aria-live="polite"
              className="mx-auto max-w-xl space-y-6"
            >
              <div
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center border border-[var(--status-success)]/50 bg-[var(--status-success)]/10 text-[var(--status-success)]"
              >
                <CheckCircle2 className="h-6 w-6" />
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Thank You for Your Inquiry!
              </h3>

              <div className="space-y-4 text-sm leading-[1.7] text-[var(--text-secondary)] sm:text-base">
                <p>
                  I&apos;ve received your project details. Thank you for taking
                  the time to share your ideas and requirements.
                </p>
                <p>
                  I&apos;ll review your inquiry and get back to you by email to
                  discuss the next steps and confirm your discovery call.
                </p>
                <p>Looking forward to learning more about your project!</p>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleBackToHomepage}
                  className="w-full sm:w-auto"
                >
                  Back to Homepage
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="flex min-h-0 flex-1 flex-col"
          >
            {/* Hidden Honeypot Anti-Spam Input */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="modalCompanyWebsiteHp">
                Leave this field empty
              </label>
              <input
                id="modalCompanyWebsiteHp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("companyWebsiteHp")}
              />
            </div>

            <div
              ref={scrollBodyRef}
              className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
            >
              {currentStep === 1 && (
                <ProjectInquiryStepOne register={register} errors={errors} />
              )}
              {currentStep === 2 && (
                <ProjectInquiryStepTwo
                  register={register}
                  watch={watch}
                  setValue={setValue}
                  errors={errors}
                />
              )}
              {currentStep === 3 && (
                <ProjectInquiryStepThree
                  register={register}
                  watch={watch}
                  setValue={setValue}
                  errors={errors}
                />
              )}
              {currentStep === 4 && (
                <ProjectInquiryStepFour
                  register={register}
                  watch={watch}
                  setValue={setValue}
                  errors={errors}
                />
              )}

              {submissionState.status === "error" && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mt-6 flex items-start gap-3 border border-[var(--status-error)]/50 bg-[var(--status-error)]/10 p-4 text-sm text-[var(--text-primary)]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-error)]"
                    aria-hidden="true"
                  />
                  <p>{submissionState.message}</p>
                </div>
              )}
            </div>

            {/* Sticky Modal Footer Navigation */}
            <div className="shrink-0 flex flex-col-reverse gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="md"
                    onClick={handlePreviousStep}
                    disabled={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    Back
                  </Button>
                )}
              </div>

              <div>
                {currentStep < 4 ? (
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={handleNextStep}
                    className="w-full sm:w-auto"
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={
                      isSubmitting || submissionState.status === "submitting"
                    }
                    className="w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting || submissionState.status === "submitting"
                      ? "Submitting Inquiry..."
                      : "Submit Project Inquiry"}
                  </Button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
