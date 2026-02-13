"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { useTranslations, useLocale } from "next-intl";
import { toFarsiDigits } from "@/lib/utils";

export default function WorkLocationTrends() {
  const locale = useLocale();
  const t = useTranslations(
    "dashboard.employeesTabContent.employeeWorkLocationTrends.content",
  );

  const data = [
    {
      name: t("months.1"),
      office: 82,
      wfh: 44,
    },
    {
      name: t("months.2"),
      office: 80,
      wfh: 40,
    },
    {
      name: t("months.3"),
      office: 83,
      wfh: 42,
    },
    {
      name: t("months.4"),
      office: 50,
      wfh: 50,
    },
    {
      name: t("months.5"),
      office: 40,
      wfh: 60,
    },
    {
      name: t("months.6"),
      office: 60,
      wfh: 40,
    },
    {
      name: t("months.7"),
      office: 55,
      wfh: 55,
    },
    {
      name: t("months.8"),
      office: 49,
      wfh: 61,
    },
    {
      name: t("months.9"),
      office: 44,
      wfh: 70,
    },
    {
      name: t("months.10"),
      office: 40,
      wfh: 40,
    },
    {
      name: t("months.11"),
      office: 50,
      wfh: 50,
    },
    {
      name: t("months.12"),
      office: 50,
      wfh: 50,
    },
  ];

  return (
    <BarChart
      style={{
        direction: "ltr",
        width: "100%",
        height: "350px",
        // maxWidth: "700px",
        // maxHeight: "70vh",
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
      margin={{
        top: 20,
        right: 0,
        left: 0,
        bottom: 5,
      }}
      className="[&_.recharts-tooltip-cursor]:fill-zinc-200 dark:[&_.recharts-tooltip-cursor]:fill-zinc-800"
    >
      {/* <CartesianGrid strokeDasharray="3 3" /> */}
      <XAxis dataKey="name" stroke="#888" fontSize={12} />
      <YAxis
        width="auto"
        stroke="#888"
        fontSize={12}
        tickFormatter={
          locale === "fa" ? (value) => toFarsiDigits(value) : undefined
        }
      />
      <Tooltip
        separator=": "
        formatter={(value, name) => {
          const formatted =
            locale === "en" ? value : toFarsiDigits(value as number | string);
          if (name === "wfh") return [formatted, t("chart.wfh")];
          if (name === "office") return [formatted, t("chart.wfo")];

          return [formatted, name];
        }}
        labelClassName="font-bold"
        wrapperClassName="!text-sm dark:!bg-black dark:!border-border rounded-md rtl:text-right"
      />
      <Legend
        verticalAlign="bottom"
        align="center"
        layout="horizontal"
        iconType="circle"
        formatter={(value) => {
          let label =
            value === "wfh"
              ? t("chart.wfh")
              : value === "office"
                ? t("chart.wfo")
                : value;
          return (
            <span
              style={{
                marginInlineStart: locale === "fa" ? 6 : 0,
                marginInlineEnd: locale === "fa" ? 0 : 6,
              }}
            >
              {label}
            </span>
          );
        }}
        wrapperStyle={{
          direction: locale === "fa" ? "rtl" : "ltr",
          textAlign: locale === "fa" ? "right" : "left",
        }}
      />
      <Bar dataKey="office" stackId="a" fill="#7f22fe" />
      <Bar dataKey="wfh" stackId="a" fill="#6b7280" radius={[4, 4, 0, 0]} />
    </BarChart>
  );
}
