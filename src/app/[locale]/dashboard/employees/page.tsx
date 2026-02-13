"use client";

import { setTimeout } from "timers/promises";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { createColumns, type Employee } from "./columns";
import cm from "@/assets/images/cm.jpg";
import tf from "@/assets/images/tf.jpg";
import rl from "@/assets/images/rl.jpg";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import EmployeesPageLoading from "./employees-loading";

export default function EmployeesPage() {
  const t = useTranslations("dashboard.employees");
  const columns = createColumns(t);
  const [isLoading, setIsLoading] = useState(true);

  const employees: Employee[] = [
    {
      id: 1,
      firstName: t("employeesData.one.firstName"),
      lastName: t("employeesData.one.lastName"),
      teamName: t("employeesData.one.teamName"),
      isTeamLeader: true,
      avatar: cm.src,
    },
    {
      id: 2,
      firstName: t("employeesData.two.firstName"),
      lastName: t("employeesData.two.lastName"),
      teamName: t("employeesData.two.teamName"),
      isTeamLeader: false,
    },
    {
      id: 3,
      firstName: t("employeesData.three.firstName"),
      lastName: t("employeesData.three.lastName"),
      teamName: t("employeesData.three.teamName"),
      isTeamLeader: false,
    },
    {
      id: 4,
      firstName: t("employeesData.four.firstName"),
      lastName: t("employeesData.four.lastName"),
      teamName: t("employeesData.four.teamName"),
      isTeamLeader: true,
      avatar: tf.src,
    },
    {
      id: 5,
      firstName: t("employeesData.five.firstName"),
      lastName: t("employeesData.five.lastName"),
      teamName: t("employeesData.five.teamName"),
      isTeamLeader: false,
    },
    {
      id: 6,
      firstName: t("employeesData.six.firstName"),
      lastName: t("employeesData.six.lastName"),
      teamName: t("employeesData.six.teamName"),
      isTeamLeader: false,
    },
    {
      id: 7,
      firstName: t("employeesData.seven.firstName"),
      lastName: t("employeesData.seven.lastName"),
      teamName: t("employeesData.seven.teamName"),
      isTeamLeader: true,
    },
    {
      id: 8,
      firstName: t("employeesData.eight.firstName"),
      lastName: t("employeesData.eight.lastName"),
      teamName: t("employeesData.eight.teamName"),
      isTeamLeader: false,
      avatar: rl.src,
    },
    {
      id: 9,
      firstName: t("employeesData.nine.firstName"),
      lastName: t("employeesData.nine.lastName"),
      teamName: t("employeesData.nine.teamName"),
      isTeamLeader: false,
    },
  ];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <EmployeesPageLoading />;
  } else {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable data={employees} columns={columns} />
        </CardContent>
      </Card>
    );
  }
}
