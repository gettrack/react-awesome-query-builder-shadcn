'use client';

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import type { ConjsProps } from "@react-awesome-query-builder/ui";

export function ShadcnSliderWidget({ setConjunction, conjunctionOptions, selectedConjunction, setNot, showNot, not }: ConjsProps) {
    return (
        <div className="flex rounded z-10">
            {
                showNot &&
                <button className={cn("px-2 border-border border border-r-0 rounded-md rounded-r-none", not ? "bg-destructive text-white" : "text-destructive bg-white")} onClick={() => setNot(!not)}>Not</button>
            }
            <ToggleGroup value={selectedConjunction} onValueChange={(e) => setConjunction(e)} variant="outline" type="single" className="rounded-MD">
                {
                    Object.entries(conjunctionOptions || {}).map(([value, { label }]) => (
                        <ToggleGroupItem key={value} value={value} aria-label={`Toggle ${label}`} className="!rounded-l-none bg-background">
                            {label}
                        </ToggleGroupItem>
                    ))
                }
            </ToggleGroup>
        </div>
    )
}