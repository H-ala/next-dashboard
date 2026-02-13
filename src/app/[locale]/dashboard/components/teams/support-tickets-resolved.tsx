"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { useTranslations, useLocale } from "next-intl";
import { toFarsiDigits } from "@/lib/utils";

export default function SupportTicketsResolved() {
  const locale = useLocale();
  const t = useTranslations(
    "dashboard.teamsTabContent.supportTicketsResolved.content.chart",
  );

  const data = [
    {
      name: t("months.1"),
      delta: 40,
      alpha: 24,
      canary: 24,
    },
    {
      name: t("months.2"),
      delta: 30,
      alpha: 13,
      canary: 22,
    },
    {
      name: t("months.3"),
      delta: 20,
      alpha: 58,
      canary: 29,
    },
    {
      name: t("months.4"),
      delta: 14,
      alpha: 30,
      canary: 15,
    },
    {
      name: t("months.5"),
      delta: 29,
      alpha: 28,
      canary: 18,
    },
    {
      name: t("months.6"),
      delta: 19,
      alpha: 19,
      canary: 10,
    },
    {
      name: t("months.7"),
      delta: 34,
      alpha: 24,
      canary: 14,
    },
    {
      name: t("months.8"),
      delta: 21,
      alpha: 20,
      canary: 19,
    },
    {
      name: t("months.9"),
      delta: 49,
      alpha: 43,
      canary: 20,
    },
    {
      name: t("months.10"),
      delta: 43,
      alpha: 55,
      canary: 4,
    },
    {
      name: t("months.11"),
      delta: 39,
      alpha: 40,
      canary: 25,
    },
    {
      name: t("months.12"),
      delta: 34,
      alpha: 43,
      canary: 11,
    },
  ];
  return (
    <LineChart
      style={{
        direction: "ltr",
        width: "100%",
        height: "350px",
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" fontSize={12} stroke="#888" />
      <YAxis
        width="auto"
        fontSize={12}
        stroke="#888"
        tickFormatter={
          locale === "fa" ? (value) => toFarsiDigits(value) : undefined
        }
      />
      <Tooltip
        formatter={(value, name) => {
          const formatted =
            locale === "en" ? value : toFarsiDigits(value as number | string);
          if (name === "delta")
            return [formatted, locale === "en" ? "delta" : "دلتا"];
          if (name === "alpha")
            return [formatted, locale === "en" ? "alpha" : "آلفا"];
          if (name === "canary")
            return [formatted, locale === "en" ? "canary" : "کناری"];
          return [formatted, name];
        }}
        labelClassName="font-bold"
        wrapperClassName="!text-sm dark:!bg-black dark:!border-border rounded-md rtl:text-right"
      />
      <Legend
        // formatter={(value) => <span className="capitalize">{value}</span>}
        formatter={(value) => {
          const legendStyle = {
            marginInlineStart: locale === "fa" ? 5 : 0,
            marginInlineEnd: locale === "fa" ? 0 : 5,
          };
          if (value === "delta")
            return <span style={legendStyle}>{t("delta")}</span>;
          if (value === "alpha")
            return <span style={legendStyle}>{t("alpha")}</span>;
          if (value === "canary")
            return <span style={legendStyle}>{t("canary")}</span>;
          return <span style={legendStyle}>{value}</span>;
        }}
        wrapperStyle={{
          direction: locale === "fa" ? "rtl" : "ltr",
          textAlign: locale === "fa" ? "right" : "left",
        }}
      />
      <Line type="monotone" dataKey="delta" stroke="#84cc16" />
      <Line type="monotone" dataKey="alpha" stroke="#3b82f6" />
      <Line type="monotone" dataKey="canary" stroke="#f97316" />
    </LineChart>
  );
}
