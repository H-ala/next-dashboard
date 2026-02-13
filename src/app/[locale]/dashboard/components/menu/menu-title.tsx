import { PersonStandingIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function MenuTitle() {
  const t = useTranslations("dashboard.menu");
  return (
    <Link href="/">
      <h4 className="flex items-center">
        <PersonStandingIcon size={40} className="text-primary" /> {t("title")}
      </h4>
    </Link>
  );
}
