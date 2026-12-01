import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Dialog as AlertDialogPrimitive,
  DialogTrigger as AlertDialogTriggerPrimitive,
  Heading,
  ModalOverlay as ModalOverlayPrimitive,
  Modal as ModalPrimitive,
  type DialogTriggerProps as AlertDialogTriggerPrimitiveProps,
  type ModalOverlayProps as ModalOverlayPrimitiveProps,
} from "react-aria-components"

import { Button } from "@/components/ui/button"

function AlertDialogTrigger({ ...props }: AlertDialogTriggerPrimitiveProps) {
  return (
    <AlertDialogTriggerPrimitive data-slot="alert-dialog-trigger" {...props} />
  )
}

/**
 * The overlay centres the dialog and keeps a 16px margin at phone widths. Enters
 * in 200ms, leaves in 150ms; prefers-reduced-motion shortens both (styles.css).
 */
function AlertDialog({
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: Omit<ModalOverlayPrimitiveProps, "className" | "children"> &
  Pick<React.ComponentProps<typeof ModalPrimitive>, "isDismissable"> & {
    className?: string
    children: React.ReactNode
    /** The id of the AlertDialogDescription, so the text is read when the dialog opens. */
    "aria-describedby"?: string
  }) {
  return (
    <ModalOverlayPrimitive
      data-slot="alert-dialog-overlay"
      className="fixed inset-0 isolate z-50 flex items-center justify-center bg-foreground/30 p-4 data-entering:animate-in data-entering:fade-in-0 data-entering:duration-200 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-150"
      {...props}
    >
      <ModalPrimitive
        data-slot="alert-dialog-content"
        className={cn(
          "w-full max-w-md rounded-md border border-border bg-popover text-popover-foreground shadow-lg outline-none data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-entering:duration-200 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95 data-exiting:duration-150",
          className
        )}
      >
        <AlertDialogPrimitive
          data-slot="alert-dialog"
          role="alertdialog"
          aria-describedby={ariaDescribedBy}
          className="flex flex-col gap-6 p-6 outline-none"
        >
          {children}
        </AlertDialogPrimitive>
      </ModalPrimitive>
    </ModalOverlayPrimitive>
  )
}

function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  )
}

function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

function AlertDialogTitle({
  className,
  ...props
}: Omit<React.ComponentProps<typeof Heading>, "slot">) {
  return (
    <Heading
      slot="title"
      data-slot="alert-dialog-title"
      className={cn("text-base font-semibold", className)}
      {...props}
    />
  )
}

function AlertDialogDescription({
  className,
  ...props
}: Omit<React.ComponentProps<"p">, "slot">) {
  return (
    <p
      data-slot="alert-dialog-description"
      className={cn("text-pretty text-secondary-foreground", className)}
      {...props}
    />
  )
}

function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      slot="close"
      data-slot="alert-dialog-action"
      className={cn(className)}
      {...props}
    />
  )
}

function AlertDialogCancel({
  className,
  variant = "outline",
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      slot="close"
      data-slot="alert-dialog-cancel"
      className={cn(className)}
      variant={variant}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
}
