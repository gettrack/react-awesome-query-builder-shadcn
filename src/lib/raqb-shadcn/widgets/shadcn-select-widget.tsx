import type { SelectWidgetProps } from "@react-awesome-query-builder/ui";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent, SelectGroup } from "@/components/ui/select";

export function ShadcnSelectWidget({ value, setValue, listValues, placeholder }: SelectWidgetProps) {
    return (
        <Select
            value={value as string}
            onValueChange={setValue}
        >
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {
                        (listValues as { value: string; title: string }[] | undefined)?.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                                {item.title}
                            </SelectItem>
                        ))
                    }
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}