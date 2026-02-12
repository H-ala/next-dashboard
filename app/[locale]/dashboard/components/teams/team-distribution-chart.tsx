"use client";

import {
  Pie,
  PieChart,
  Sector,
  PieSectorShapeProps,
  PieLabelRenderProps,
  Tooltip,
} from "recharts";

const data = [
  {
    name: "Delta",
    value: 55,
  },
  {
    name: "Alpha",
    value: 34,
  },
  {
    name: "Canary",
    value: 11,
  },
];

const colors = ["#84cc16", "#3b82f6", "#f97316"];

const MyCustomPie = (props: PieSectorShapeProps) => (
  <Sector {...props} fill={colors[props.index % colors.length]} />
);

export default function TeamDistributionChart() {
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
