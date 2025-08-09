import { Input } from "@/components/ui/input";
import type { TextWidgetProps } from "@react-awesome-query-builder/ui";

export function ShadcnTextWidget({ value, setValue, placeholder }: TextWidgetProps) {
  return <Input value={value ?? ""} onChange={e => setValue(e.target.value)} placeholder={placeholder} />;
}
