import * as React from "react"
import { cn } from "@/lib/utils"
import {
  composeRenderProps,
  Input as InputPrimitive,
} from "react-aria-components"

function Input({
  className,
  type,
  ...props
}: React.ComponentProps<typeof InputPrimitive>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={composeRenderProps(className, (className) =>
        cn(
          "h-9 w-full min-w-0 rounded-md border border-input bg-card px-2.5 text-base tabular-nums transition-[border-color,box-shadow] duration-150 ease-out outline-none placeholder:text-muted-foreground hover:border-foreground/60 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:hover:border-destructive focus-visible:aria-invalid:ring-destructive md:text-sm",
          className
        )
      )}
      {...props}
    />
  )
}

export { Input }
