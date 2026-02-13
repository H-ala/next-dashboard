"use client";

import { Pie, PieChart, Sector, PieSectorShapeProps, Tooltip } from "recharts";

import { useTranslations, useLocale } from "next-intl";
import { toFarsiDigits } from "@/lib/utils";

const colors = ["#84cc16", "#3b82f6", "#f97316"];

const MyCustomPie = (props: PieSectorShapeProps) => (
  <Sector {...props} fill={colors[props.index % colors.length]} />
);

export default function TeamDistributionChart() {
  const locale = useLocale();
  const t = useTranslations(
    "dashboard.teamsTabContent.teamDistribution.content.chart",
  );

  const data = [
    {
      name: t("delta"),
      value: 55,
    },
    {
      name: t("alpha"),
      value: 34,
    },
    {
      name: t("canary"),
      value: 11,
    },
  ];

  return (
    <PieChart
      style={{
        width: "100%",
        maxWidth: "150px",
        aspectRatio: 1,
        margin: "auto",
      }}
      responsive
    >
      <Tooltip
        formatter={(value, name) => {
          const formatted =
            locale === "en" ? value : toFarsiDigits(value as number | string);
          return [formatted, name];
        }}
        labelClassName="font-bold"
        wrapperClassName="dark:[&_.recharts-tooltip-item]:!text-white !text-sm dark:!bg-black dark:!border-border rounded-md"
      />
      <Pie
        data={data}
        labelLine={false}
        fill="#8884d8"
        dataKey="value"
        shape={MyCustomPie}
      />
    </PieChart>
  );
}
