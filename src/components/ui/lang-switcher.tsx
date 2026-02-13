"use client";

import { useRouter, usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "./button";
import { cn } from "@/lib/utils";

export default function LangSwitcher({ className }: { className?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const switchLocale = (newLocale: string) => {
    // Replace current locale prefix with new one
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        className={cn(className, "rtl:font-poppins")}
        onClick={() =>
          locale === "en" ? switchLocale("fa") : switchLocale("en")
        }
      >
        <Button variant="outline">
          <span>{locale === "en" ? "EN" : "FA"}</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <span>
          {locale === "en" ? " Switch to Farsi " : " تغییر به انگلیسی"}
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
