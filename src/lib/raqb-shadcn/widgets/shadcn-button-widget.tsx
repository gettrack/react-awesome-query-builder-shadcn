'use client';

import { Button } from "@/components/ui/button";
import type { ButtonProps } from "@react-awesome-query-builder/ui";

type ButtonType = "addRule" | "addGroup" | "delRule" | "delGroup" | "addSubRuleSimple" | "addSubRule" | "addSubGroup" | "delRuleGroup";

type ButtonVariant = "default" | "secondary" | "destructive";

const variantMap: Readonly<Record<ButtonType, ButtonVariant>> = Object.freeze({
    "addRule": "default",
    "addGroup": "default",
    "delRule": "destructive",
    "delGroup": "destructive",
    "addSubRuleSimple": "secondary",
    "addSubRule": "secondary",
    "addSubGroup": "secondary",
    "delRuleGroup": "destructive"
});

export function ShadcnButtonWidget({ label, onClick, type }: ButtonProps) {

    return (
        <Button onClick={onClick} variant={variantMap[type]}>
            {label}
        </Button>
    );
}
