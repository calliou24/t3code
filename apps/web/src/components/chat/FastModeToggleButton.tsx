import { memo } from "react";
import { ZapIcon } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "~/lib/utils";

export const FastModeToggleButton = memo(function FastModeToggleButton(props: {
  enabled: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <Button
      type="button"
      size="icon-sm"
      variant="ghost"
      aria-label={props.enabled ? "Disable fast mode" : "Enable fast mode"}
      aria-pressed={props.enabled}
      title={props.enabled ? "Fast mode on" : "Fast mode off"}
      className={cn(
        "shrink-0 rounded-full text-muted-foreground/70 hover:text-foreground/80",
        props.enabled &&
          "bg-amber-500/12 text-amber-700 hover:bg-amber-500/18 hover:text-amber-800 dark:bg-amber-400/12 dark:text-amber-200 dark:hover:bg-amber-400/18 dark:hover:text-amber-100",
        props.className,
      )}
      onClick={props.onToggle}
    >
      <ZapIcon className="size-3.5" />
    </Button>
  );
});
