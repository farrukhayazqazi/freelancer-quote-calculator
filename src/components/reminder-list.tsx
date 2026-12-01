import { useId } from "react";
import { Check, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Reminder } from "@/quote/quote";

export interface ReminderListProps {
  /** "Often forgotten:" or "Often overlooked:"; also names the group for screen readers. */
  leadIn: string;
  reminders: Reminder[];
  onAdd: (label: string) => void;
}

/**
 * A muted lead-in followed by one chip per Reminder, wrapping as one line of text would.
 * An unavailable Reminder shows a tick, can't be activated, and is announced as "already added".
 */
export function ReminderList({ leadIn, reminders, onAdd }: ReminderListProps) {
  const leadInId = useId();
  return (
    <div role="group" aria-labelledby={leadInId} className="-ml-2 flex flex-wrap items-center gap-y-0.5">
      {/* Pulled left by the chips' own padding, which the lead-in repeats, so wrapped chips line up with it. */}
      <span id={leadInId} className="px-2 text-helper text-muted-foreground">
        {leadIn}
      </span>
      {reminders.map((reminder) => (
        <Button
          key={reminder.label}
          variant="ghost"
          isDisabled={!reminder.isAvailable}
          onPress={() => onAdd(reminder.label)}
          className="px-2 font-normal"
        >
          {reminder.isAvailable ? (
            <Plus aria-hidden="true" />
          ) : (
            <Check aria-hidden="true" />
          )}
          {reminder.label}
          {!reminder.isAvailable && <span className="sr-only">, already added</span>}
        </Button>
      ))}
    </div>
  );
}
