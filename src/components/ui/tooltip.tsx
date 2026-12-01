import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from "react-aria-components"

/**
 * The trigger must be a React Aria focusable component such as the shadcn
 * Button: it connects to the tooltip through React Aria context. The generated
 * <Focusable> wrapper is removed because it needs a forwarded ref, which the
 * shadcn wrappers drop on React 18 (CLAUDE.md, "Focus after adding").
 */
function TooltipTrigger({
  delay = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipTriggerPrimitive>) {
  return (
    <TooltipTriggerPrimitive data-slot="tooltip-trigger" delay={delay} {...props}>
      {children}
    </TooltipTriggerPrimitive>
  )
}

/** Supplementary text only: a plain ink label, no arrow, fading in 200ms and out 150ms. */
function Tooltip({
  className,
  placement = "top",
  offset = 6,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof TooltipPrimitive>,
  "children" | "className"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <TooltipPrimitive
      data-slot="tooltip-content"
      placement={placement}
      offset={offset}
      className={cn(
        "z-50 max-w-xs rounded-sm bg-foreground px-2 py-1 text-helper text-background data-entering:animate-in data-entering:fade-in-0 data-entering:duration-200 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-150",
        className
      )}
      {...props}
    >
      {children}
    </TooltipPrimitive>
  )
}

export { Tooltip, TooltipTrigger }
