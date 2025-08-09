import type { NumberWidgetProps } from "@react-awesome-query-builder/ui";
import { Input } from "@/components/ui/input";

export function ShadcnNumberWidget({ setValue, value, min, max, placeholder }: NumberWidgetProps) {
    return (
        <Input
            type="number"
            value={value?.toString()}
            min={min}
            max={max}
            placeholder={placeholder}
            onChange={(e) => setValue(Number(e.target.value))}
        />
    );
}