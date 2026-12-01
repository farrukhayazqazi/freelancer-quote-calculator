import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  FieldError,
  Text,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from "react-aria-components";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface TextFieldProps
  extends Omit<AriaTextFieldProps, "children" | "className" | "isInvalid" | "validationBehavior"> {
  /** Visible label; may include sr-only text that completes the field's accessible name. */
  label: ReactNode;
  /** Helper text under the field; also read by screen readers. */
  description?: string;
  /** Placeholder for the default Input (an InputGroup child sets its own). */
  placeholder?: string;
  /**
   * The message to show under the field, or null for none. The Quote module
   * supplies the words; the screen decides when a message is shown.
   */
  errorMessage: string | null;
  /** The control. Defaults to a plain Input; pass an InputGroup for affixes. */
  children?: ReactNode;
  className?: string;
  /**
   * Per-part classes, for a parent grid that places the label, control and error
   * itself (the field's own wrapper is then `contents`).
   */
  slotClassNames?: { label?: string; input?: string; error?: string };
}

/**
 * A labelled text field. React Aria links the label, description and error to
 * the input (aria-describedby, aria-invalid), so the error is announced with
 * the field without being an alert.
 */
export function TextField({
  label,
  description,
  placeholder,
  errorMessage,
  children,
  className,
  slotClassNames,
  ...props
}: TextFieldProps) {
  return (
    <AriaTextField
      {...props}
      isInvalid={errorMessage !== null}
      validationBehavior="aria"
      className={cn("flex min-w-0 flex-col gap-1.5", className)}
    >
      <Label className={slotClassNames?.label}>{label}</Label>
      {children ?? <Input placeholder={placeholder} className={slotClassNames?.input} />}
      {description && (
        <Text slot="description" className="text-helper text-muted-foreground">
          {description}
        </Text>
      )}
      <FieldError className={cn("text-helper font-medium text-destructive", slotClassNames?.error)}>
        {errorMessage}
      </FieldError>
    </AriaTextField>
  );
}
