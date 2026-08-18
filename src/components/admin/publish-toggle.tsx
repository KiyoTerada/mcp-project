"use client";

import { useTransition } from "react";
import { Toggle } from "@/components/ui/toggle";

interface PublishToggleProps {
  published: boolean;
  onToggle: (published: boolean) => Promise<void>;
}

export function PublishToggle({ published, onToggle }: PublishToggleProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <span className="flex items-center gap-2">
      <Toggle
        checked={published}
        disabled={isPending}
        onChange={(val) => startTransition(() => onToggle(val))}
      />
      <span className={`hidden sm:inline text-xs font-medium ${published ? "text-indigo-600" : "text-slate-400"}`}>
        {published ? "公開中" : "非公開"}
      </span>
    </span>
  );
}
