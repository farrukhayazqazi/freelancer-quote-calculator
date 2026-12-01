import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Button as ButtonPrimitive,
  composeRenderProps,
  ListBoxItem as ListBoxItemPrimitive,
  ListBox as ListBoxPrimitive,
  Popover as PopoverPrimitive,
  Select as SelectPrimitive,
  SelectValue as SelectValuePrimitive,
  type SelectProps,
  type SelectValueProps,
} from "react-aria-components"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

function Select<T extends object, M extends "single" | "multiple" = "single">({
  className,
  ...props
}: SelectProps<T, M>) {
  return (
    <SelectPrimitive
      data-slot="select"
      className={cn("w-fit", className)}
      {...props}
    />
  )
}

function SelectValue<T extends object>({
  className,
  ...props
}: SelectValueProps<T>) {
  return (
    <SelectValuePrimitive
      data-slot="select-value"
      className={cn(
        "flex-1 truncate text-left data-placeholder:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/** Looks and focuses like an Input: 1px border plus a 1px ring, a 2px outline in all. */
function SelectTrigger({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ButtonPrimitive>, "children"> & {
  children?: React.ReactNode
}) {
  return (
    <ButtonPrimitive
      data-slot="select-trigger"
      className={cn(
        "flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-card pr-2 pl-2.5 text-sm whitespace-nowrap transition-[border-color,box-shadow] duration-150 ease-out outline-none hover:border-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 aria-expanded:border-ring",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon aria-hidden="true" className="pointer-events-none size-4 shrink-0 text-muted-foreground" />
    </ButtonPrimitive>
  )
}

function SelectContent({
  className,
  children,
  placement = "bottom start",
  offset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof PopoverPrimitive>,
  "className" | "children"
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <PopoverPrimitive
      data-slot="select-content"
      placement={placement}
      offset={offset}
      className={cn(
        "isolate z-50 w-(--trigger-width) min-w-36 origin-(--trigger-anchor-point) overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md data-entering:animate-in data-entering:fade-in-0 data-entering:duration-200 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-150",
        className
      )}
      {...props}
    >
      <ListBoxPrimitive data-slot="select-list" className="outline-none">
        {children}
      </ListBoxPrimitive>
    </PopoverPrimitive>
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ListBoxItemPrimitive>) {
  return (
    <ListBoxItemPrimitive
      data-slot="select-item"
      textValue={typeof children === "string" ? children : undefined}
      className={cn(
        "relative flex h-9 w-full cursor-pointer items-center rounded-sm pr-8 pl-2 text-sm outline-none select-none data-disabled:opacity-50 data-focused:bg-muted data-selected:font-medium",
        className
      )}
      {...props}
    >
      {composeRenderProps(children, (children, { isSelected }) => (
        <>
          <span className="flex-1 truncate">{children}</span>
          {isSelected && (
            <CheckIcon aria-hidden="true" className="pointer-events-none absolute right-2 size-4 text-primary" />
          )}
        </>
      ))}
    </ListBoxItemPrimitive>
  )
}

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
