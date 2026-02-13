import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ListChecksIcon,
  PieChartIcon,
  StarIcon,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import cm from "@/assets/images/cm.jpg";
import tf from "@/assets/images/tf.jpg";
import rl from "@/assets/images/rl.jpg";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import TeamDistributionChart from "./team-distribution-chart";
import SupportTicketsResolved from "./support-tickets-resolved";

import { useTranslations, useLocale } from "next-intl";
import { toFarsiDigits } from "@/lib/utils";

export default function TeamsStats() {
  const locale = useLocale();
  const t = useTranslations("dashboard.teamsTabContent");

  const teamLeaders = [
    {
      firstName: t("teamLeaders.content.teamLeaders.one.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.one.lastName"),
      avatar: cm,
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.two.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.two.lastName"),
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.three.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.three.lastName"),
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.four.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.four.lastName"),
      avatar: tf,
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.five.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.five.lastName"),
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.six.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.six.lastName"),
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.seven.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.seven.lastName"),
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.eight.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.eight.lastName"),
      avatar: rl,
    },
    {
      firstName: t("teamLeaders.content.teamLeaders.nine.firstName"),
      lastName: t("teamLeaders.content.teamLeaders.nine.lastName"),
    },
  ];

  return (
    <>
      <div className="grid lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="-mb-2">
            <CardTitle className="text-base ">
              {t("totalTeams.title")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-between items-center">
            <div className="flex gap-2">
              <UsersIcon />
              <div className="text-5xl font-bold">
                {locale === "en"
                  ? t("totalTeams.content")
                  : toFarsiDigits(t("totalTeams.content"))}
              </div>
            </div>
            <div>
              <Button asChild size="xs" className="py-3.5">
                <Link href="/dashboard/teams">{t("totalTeams.content2")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="-mb-2">
            <CardTitle className="text-base flex justify-between items-center">
              <span>{t("teamLeaders.title")}</span>
              <StarIcon className="text-yellow-500" />
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {teamLeaders.map((teamLeader) => (
              <Tooltip key={`${teamLeader.firstName}${teamLeader.lastName}`}>
                <TooltipTrigger asChild>
                  <Avatar>
                    {!!teamLeader.avatar && (
                      <AvatarImage
                        src={teamLeader.avatar.src}
                        alt={`${teamLeader.firstName} ${teamLeader.lastName}`}
                      />
                    )}
                    <AvatarFallback>
                      {teamLeader.firstName[0] + teamLeader.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{`${teamLeader.firstName} ${teamLeader.lastName}`}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="-mb-2">
            <CardTitle className="text-base flex justify-between items-center">
              <span>{t("teamDistribution.title")}</span>
              <PieChartIcon />
            </CardTitle>
          </CardHeader>
          <CardContent className="-mb-4">
            <TeamDistributionChart />
          </CardContent>
        </Card>
      </div>
      <Card className="my-4">
        <CardHeader>
          <CardTitle className="flex gap-2 items-center text-lg">
            <ListChecksIcon />
            <span>{t("supportTicketsResolved.title")}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SupportTicketsResolved />
        </CardContent>
      </Card>
    </>
  );
}
