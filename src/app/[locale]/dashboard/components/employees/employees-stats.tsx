import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertTriangleIcon,
  BadgeCheckIcon,
  LaptopIcon,
  PartyPopperIcon,
  UserCheck2Icon,
  UserIcon,
  UserRoundXIcon,
} from "lucide-react";
import Link from "next/link";
import cm from "@/assets/images/cm.jpg";
import WorkLocationTrends from "./work-location-trends";

import { useTranslations, useLocale } from "next-intl";
import { toFarsiDigits } from "@/lib/utils";

export default function EmployeesStats() {
  const t = useTranslations("dashboard.employeesTabContent");
  const locale = useLocale();

  const totalEmployees = 100;
  const employeesPresent = 80;
  const employeesPresentPercentage = (employeesPresent / totalEmployees) * 100;

  const [firstName, lastName] = t("employeeOfTheMonth.content").split(" ");
  const fallback = firstName[0].toUpperCase() + lastName[0].toUpperCase();
  return (
    <>
      <div className="grid lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="-mb-2">
            <CardTitle className="text-base ">
              {t("totalEmployees.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-between items-center">
            <div className="flex gap-2">
              <UserIcon />
              <div className="text-5xl font-bold">{locale === "en" ? totalEmployees : toFarsiDigits(totalEmployees)}</div>
            </div>
            <div>
              <Button asChild size="xs" className="py-3.5">
                <Link href="/dashboard/employees">
                  {t("totalEmployees.content")}
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="-mb-2">
            <CardTitle className="text-base ">
              {t("employeesPresent.title")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {employeesPresentPercentage > 75 ? (
                <UserCheck2Icon />
              ) : (
                <UserRoundXIcon />
              )}

              <div className="text-5xl font-bold">{locale === "en" ? employeesPresent : toFarsiDigits(employeesPresent)}</div>
            </div>
          </CardContent>
          <CardFooter>
            {employeesPresentPercentage > 75 && (
              <span className="text-xs text-green-500 flex gap-1 items-center">
                <BadgeCheckIcon />
                {locale === "en" ? employeesPresentPercentage : toFarsiDigits(employeesPresentPercentage)}
                {t("employeesPresent.content")}
              </span>
            )}{" "}
            {employeesPresentPercentage < 75 && (
              <span className="text-xs text-red-500 flex gap-1 items-center">
                <AlertTriangleIcon />
                {locale === "en" ? "Only" : "فقط"} {locale === "en" ? employeesPresentPercentage : toFarsiDigits(employeesPresentPercentage)}
                {t("employeesPresent.content")}
              </span>
            )}
          </CardFooter>
        </Card>
        <Card className="border-violet-500 border">
          {" "}
          <CardHeader className="-mb-2">
            <CardTitle className="text-base ">
              {t("employeeOfTheMonth.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2 items-center">
            <Avatar>
              <AvatarImage src={cm.src} alt="Employee of the month avatar" />
              <AvatarFallback>{fallback}</AvatarFallback>
            </Avatar>
            <span className="text-2xl">{t("employeeOfTheMonth.content")}</span>
          </CardContent>
          <CardFooter className="flex gap-2 items-center text-muted-foreground text-xs mt-auto">
            <PartyPopperIcon className="text-violet-500" />
            <span>{t("employeeOfTheMonth.footer")}</span>
          </CardFooter>
        </Card>
      </div>
      <Card className="my-4">
        <CardHeader>
          <CardTitle className="flex gap-2 items-center text-lg">
            <LaptopIcon />
            <span>{t("employeeWorkLocationTrends.title")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <WorkLocationTrends />
        </CardContent>
      </Card>
    </>
  );
}
