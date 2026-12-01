import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

import { TextField } from "@/components/text-field";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger } from "@/components/ui/tooltip";
import { NAME_MAX_LENGTH } from "@/quote/quote";

interface EntryField {
  value: string;
  /** The message to show, or null; the screen decides when (see *When errors are shown*). */
  errorMessage: string | null;
  onChange: (value: string) => void;
  onBlur: () => void;
  /** Set only on the field that should take focus when this row is first added. */
  autoFocus: boolean;
}

export interface EntryRowProps {
  /** "Task 2" or "Expense 1": names the row's group and its Remove button. */
  rowLabel: string;
  /** The trimmed name for the Remove button's accessible name; null when the name is empty. */
  displayName: string | null;
  /**
   * The first row's labels double as the list's column heads from sm. Later rows keep
   * their labels for screen readers but hide them there, so the list reads as one table.
   */
  isFirst: boolean;
  name: EntryField;
  /** "Hours" or "Amount". */
  valueLabel: string;
  value: EntryField;
  onRemove: () => void;
}

/**
 * One Task or Expense row: Name, Hours/Amount and an icon-only Remove, in that tab order.
 *
 * The fields' wrappers are `contents`, so their label, input and error sit on this row's grid:
 * - from sm: labels (row 1), inputs and Remove (row 2), then each error on its own line, as
 *   wide as Name plus Hours, so a long message never wraps inside the narrow Hours column;
 * - below sm: Name, then a compact Hours/Amount beside Remove, each followed by its own error.
 * Must be rendered inside a list.
 */
export function EntryRow({ rowLabel, displayName, isFirst, name, valueLabel, value, onRemove }: EntryRowProps) {
  const headClass = cn("mb-1.5 text-helper text-muted-foreground", !isFirst && "sm:sr-only");
  return (
    // The group sits inside the <li> so the list keeps its list items for screen readers.
    <li>
      <div role="group" aria-label={rowLabel} className="grid grid-cols-entry-compact gap-x-2 sm:grid-cols-entry">
        <TextField
          label="Name"
          value={name.value}
          maxLength={NAME_MAX_LENGTH}
          autoFocus={name.autoFocus}
          onChange={name.onChange}
          onBlur={name.onBlur}
          errorMessage={name.errorMessage}
          className="contents"
          slotClassNames={{
            label: cn(headClass, "col-span-3 row-start-1 sm:col-span-1"),
            input: "col-span-3 row-start-2 sm:col-span-1",
            error: "col-span-3 row-start-3 mt-1.5 sm:col-span-2",
          }}
        />
        <TextField
          label={valueLabel}
          value={value.value}
          inputMode="decimal"
          autoFocus={value.autoFocus}
          onChange={value.onChange}
          onBlur={value.onBlur}
          errorMessage={value.errorMessage}
          className="contents"
          slotClassNames={{
            label: cn(headClass, "col-start-1 row-start-4 mt-3 sm:col-start-2 sm:row-start-1 sm:mt-0 sm:text-right"),
            input: "col-start-1 row-start-5 text-right sm:col-start-2 sm:row-start-2",
            error: "col-span-3 row-start-6 mt-1.5 sm:col-span-2 sm:row-start-4 sm:text-right",
          }}
        />
        <TooltipTrigger delay={400}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={displayName === null ? `Remove ${rowLabel}` : `Remove ${rowLabel}: ${displayName}`}
            onPress={onRemove}
            data-remove-entry
            className="col-start-2 row-start-5 text-muted-foreground hover:text-destructive pointer-coarse:w-auto pointer-coarse:px-2.5 sm:col-start-3 sm:row-start-2"
          >
            <Trash2 aria-hidden="true" />
            {/* Touch screens get no tooltip, so they see the word too. */}
            <span className="hidden pointer-coarse:inline">Remove</span>
          </Button>
          <Tooltip>Remove {rowLabel}</Tooltip>
        </TooltipTrigger>
      </div>
    </li>
  );
}
