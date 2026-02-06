"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    name: "Jan",
    office: 82,
    wfh: 44,
  },
  {
    name: "Feb",
    office: 80,
    wfh: 40,
  },
  {
    name: "Mar",
    office: 83,
    wfh: 42,
  },
  {
    name: "Apr",
    office: 50,
    wfh: 50,
  },
  {
    name: "May",
    office: 40,
    wfh: 60,
  },
  {
    name: "Jun",
    office: 60,
    wfh: 40,
  },
  {
    name: "Jul",
    office: 55,
    wfh: 55,
  },
  {
    name: "Aug",
    office: 49,
    wfh: 61,
  },
  {
    name: "Sep",
    office: 44,
    wfh: 70,
  },
  {
    name: "Oct",
    office: 40,
    wfh: 40,
  },
  {
    name: "Nov",
    office: 50,
    wfh: 50,
  },
  {
    name: "Dec",
    office: 50,
    wfh: 50,
  },
];

export default function WorkLocationTrends() {
  return (
    <BarChart
      style={{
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
      <YAxis width="auto" stroke="#888" fontSize={12} />
      <Tooltip
        separator=": "
        formatter={(value, name) => {
          if (name === "wfh") return [value, "Work from home"];
          if (name === "office") return [value, "Work from office"];

          return [value, name];
        }}
        labelClassName="font-bold"
        wrapperClassName="!text-sm dark:!bg-black dark:!border-border rounded-md"
      />
      <Legend
        verticalAlign="bottom"
        align="center"
        layout="horizontal"
        iconType="circle"
        formatter={(value) => {
          if (value === "wfh") return "Work from home  "; // extra spaces
          if (value === "office") return "Work from office  ";
          return value;
        }}
      />
      <Bar dataKey="office" stackId="a" fill="#7f22fe" />
      <Bar dataKey="wfh" stackId="a" fill="#6b7280" radius={[4, 4, 0, 0]} />
    </BarChart>
  );
}
