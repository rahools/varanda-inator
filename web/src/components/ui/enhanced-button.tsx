import * as Preact from "preact";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "preact/compat";
import { Check, X } from "lucide-react";

import { cn } from "@/lib/utils";

export type SubmitButtonState = "idle" | "loading" | "success" | "error";

export interface SubmitButtonProps
  extends Omit<Preact.JSX.HTMLAttributes<HTMLButtonElement>, "ref"> {
  showIcons?: boolean;
  className?: string;
  secondary?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
}

export interface SubmitButtonHandle {
  setLoading: (callback?: () => void) => void;
  setSuccess: (callback?: () => void) => void;
  setError: (callback?: () => void) => void;
  reset: (callback?: () => void) => void;
}

export const SubmitButton = forwardRef<SubmitButtonHandle, SubmitButtonProps>(
  function SubmitButton(
    {
      children,
      showIcons = true,
      className,
      secondary = false,
      type = "submit",
      onClick,
      ...props
    },
    ref,
  ) {
    const [state, setState] = useState<SubmitButtonState>("idle");
    const callbackRef = useRef<(() => void) | undefined>(undefined);

    // Expose imperative methods
    useImperativeHandle(
      ref,
      () => ({
        setLoading: (callback?: () => void) => {
          setState("loading");
          callbackRef.current = callback;
        },
        setSuccess: (callback?: () => void) => {
          setState("success");
          callbackRef.current = callback;
        },
        setError: (callback?: () => void) => {
          setState("error");
          callbackRef.current = callback;
        },
        reset: (callback?: () => void) => {
          setState("idle");
          callbackRef.current = callback;
          // Execute callback immediately since no timeout for reset
          if (callback) callback();
        },
      }),
      [],
    );

    // Auto-reset to idle state after success/error
    useEffect(() => {
      if (state === "success" || state === "error") {
        const timer = setTimeout(() => {
          setState("idle");
          // Execute callback if provided
          if (callbackRef.current) {
            callbackRef.current();
            callbackRef.current = undefined;
          }
        }, 1000);
        return () => clearTimeout(timer);
      }
    }, [state]);

    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
        type={type}
        disabled={state !== "idle"}
        className={cn(
          // Base styles
          "text-primary-foreground relative min-w-[120px] overflow-hidden rounded-md px-5 py-2.5 font-medium",
          "transition-colors duration-300 focus:ring-2 focus:ring-offset-2 focus:outline-none",

          // State-specific styles
          state === "idle" && "bg-primary hover:bg-primary/90",
          state === "loading" && "bg-primary/50",
          state === "idle" &&
            secondary &&
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          state === "loading" &&
            secondary &&
            "bg-secondary/50 text-secondary-foreground",

          // Custom class overrides
          className,

          state === "success" && "bg-green-500/80",
          state === "error" && "bg-red-500/80",
        )}
        {...props}
      >
        {/* Idle state */}
        {state === "idle" && (children ?? "Submit")}

        {/* Loading state with animation */}
        {state === "loading" && (
          <>
            <span className="invisible">Loading</span>
            <span className="absolute inset-0 flex items-center justify-center">
              Loading
            </span>
            <span className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </>
        )}

        {/* Success state with checkmark */}
        {state === "success" && (
          <>
            <span className="invisible">Success</span>
            <span className="absolute inset-0 flex items-center justify-center">
              {showIcons && <Check className="mr-2 h-5 w-5" />}
              Success
            </span>
          </>
        )}

        {/* Error state with X mark */}
        {state === "error" && (
          <>
            <span className="invisible">Error</span>
            <span className="absolute inset-0 flex items-center justify-center">
              {showIcons && <X className="mr-2 h-5 w-5" />}
              Error
            </span>
          </>
        )}
      </button>
    );
  },
);
