import type { SwitchProps } from "@react-awesome-query-builder/ui";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent, SelectGroup } from "@/components/ui/select";

export function ShadcnBooleanWidget({ setValue, value }: SwitchProps) {
    return (
        <Select
            onValueChange={(value) => setValue(value === "true" ? true : false)}
        >
            <SelectTrigger value={value ? "true" : "false"} className="w-[180px]">
                <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="true">
                        True
                    </SelectItem>
                    <SelectItem value="false">
                        False
                    </SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}