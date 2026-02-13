"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./button";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { useTranslations } from "next-intl";

export default function LightDarkToggle({ className }: { className?: string }) {
  const t = useTranslations("lightDarkTitle")
  const { setTheme, resolvedTheme } = useTheme();
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        className={className}
        onClick={() => {
          setTheme(resolvedTheme === "light" ? "dark" : "light");
        }}
      >
        <Button variant="outline">
          <SunIcon className="block dark:hidden" />
          <MoonIcon className="hidden dark:block" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span className="hidden dark:inline">{t("enableLight")}</span>
        <span className="inline dark:hidden">{t("enableDark")}</span>
      </TooltipContent>
    </Tooltip>
  );
}
