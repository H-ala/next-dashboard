import { Separator } from "@/components/ui/separator";
import MenuTitle from "./menu-title";
import MenuItem from "./menu-item";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import LightDarkToggle from "@/components/ui/light-dark-toggle";
import { cn } from "@/lib/utils";
import { useTranslations, useLocale } from "next-intl";
import LangSwitcher from "@/components/ui/lang-switcher";

export default function MainMenu({ className }: { className?: string }) {
  const locale = useLocale()
  const t = useTranslations("dashboard.menu");
  return (
    <nav className={cn("flex flex-col md:bg-muted p-4", className)}>
      <header className="hidden md:block">
        <MenuTitle />
      </header>
      <Separator className="hidden md:block my-4" />
      <ul className="grow">
        <MenuItem href="/dashboard">{t("items.dashboard")}</MenuItem>
        <MenuItem href="/dashboard/teams">{t("items.teams")}</MenuItem>
        <MenuItem href="/dashboard/employees">{t("items.employees")}</MenuItem>
        <MenuItem href="/dashboard/account">{t("items.account")}</MenuItem>
        <MenuItem href="/dashboard/settings">{t("items.settings")}</MenuItem>
      </ul>
      <Separator className="md:hidden mt-4 mb-3" />
      <footer className="flex gap-2 items-center">
        <Avatar>
          <AvatarFallback className="bg-violet-300 dark:bg-violet-800">
            {locale === "en" ? "HA" : "حع"}
          </AvatarFallback>
        </Avatar>
        <Link href="/" className="hover:underline">
          {locale === "en" ? "Logout" : "خروج"}
        </Link>
        <div className="flex gap-1 ms-auto">
          <LightDarkToggle />
          <LangSwitcher />
        </div>
      </footer>
    </nav>
  );
}
