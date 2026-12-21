
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    const mounted = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    const options = [
        { value: "light", label: "Light", icon: Sun },
        { value: "dark", label: "Dark", icon: Moon },
        { value: "system", label: "System", icon: Monitor },
    ] as const;

    if (!mounted) {
        return (
            <Button
                variant="outline"
                size="icon"
                disabled
                aria-label="Change theme"
            >
                <Monitor className="size-4" />
            </Button>
        );
    }

    return (
        <div className="flex items-center gap-1 rounded-lg border bg-card p-1">
            {options.map(({ value, label, icon: Icon }) => (
                <Button
                    key={value}
                    type="button"
                    variant={theme === value ? "default" : "ghost"}
                    size="icon"
                    onClick={() => setTheme(value)}
                    aria-label={`Switch to ${label} theme`}
                    aria-pressed={theme === value}
                    title={label}
                >
                    <Icon className="size-4" />
                </Button>
            ))}
            <span className="sr-only">Current theme: {theme}</span>
        </div>
    );
}
