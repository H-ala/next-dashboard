import { Button } from "@/components/ui/button";
import { PersonStandingIcon } from "lucide-react";
import Link from "next/link";
import {useTranslations, useLocale} from 'next-intl';

export default function LandingPage() {
  const t = useTranslations('index');
  const locale = useLocale()
  return (
    <>
      <h1 className="flex items-center gap-2 rtl:font-poppins">
        <PersonStandingIcon size={50} className="text-violet-500" />
        {t('title')}
      </h1>
      <p className="text-center">{t('description')}</p>
      <div className="flex gap-2 items-center">
        <Button asChild>
            <Link href="/login">{t('login')}</Link>
        </Button>
        <small>{locale === "en" ? "or" : "یا"}</small>
        <Button variant="outline" asChild>
            <Link href="/sign-up">{t('signup')}</Link>
        </Button>
      </div>
      <Button asChild variant="ghost">
        <Link href="/dashboard">{t('dashboard')}</Link>
      </Button>
    </>
  );
}
