"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState({
    totalTasks: 0,
    doneTasks: 0,
    openTasks: 0,
    capa: 0,
  });

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.error(err));
  }, []);

  const tasksData = [
    {
      name: "Done",
      value: data.doneTasks,
    },
    {
      name: "Open",
      value: data.openTasks,
    },
  ];

  const pieData = [
    {
      name: "Done",
      value: data.doneTasks,
    },
    {
      name: "Open",
      value: data.openTasks,
    },
  ];

  const COLORS = ["#22c55e", "#f97316"];

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-6">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

            <div className="flex items-center gap-4">

              <Image
                src="/images/logo.png"
                alt="Company Logo"
                width={70}
                height={70}
              />

              <div>
                <h1 className="text-4xl font-bold text-slate-800">
                  QC TEAM DASHBOARD
                </h1>

                <p className="text-slate-500 mt-1">
                  Quality Control Department
                </p>
              </div>

            </div>

            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-semibold">
              Connected
            </div>

          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">

          <h2 className="text-xl font-bold mb-4">
            Filters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

            <input
              type="date"
              className="border rounded-xl p-3"
            />

            <input
              type="date"
              className="border rounded-xl p-3"
            />

            <select className="border rounded-xl p-3">
              <option>All Departments</option>
              <option>Receiving</option>
              <option>Inventory</option>
              <option>Shipping</option>
              <option>Warehouse</option>
            </select>

            <select className="border rounded-xl p-3">
              <option>All Status</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

          </div>

        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">
              Total Tasks
            </p>

            <h2 className="text-5xl font-bold text-blue-600 mt-3">
              {data.totalTasks}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">
              Done Tasks
            </p>

            <h2 className="text-5xl font-bold text-green-600 mt-3">
              {data.doneTasks}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">
              Open Tasks
            </p>

            <h2 className="text-5xl font-bold text-orange-500 mt-3">
              {data.openTasks}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <p className="text-gray-500">
              Open CAPA
            </p>

            <h2 className="text-5xl font-bold text-red-500 mt-3">
              {data.capa}
            </h2>
          </div>

        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <h3 className="text-xl font-bold mb-4">
              Tasks Status
            </h3>

            <div className="h-[300px]">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart data={tasksData}>

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    fill="#2563eb"
                    radius={[8, 8, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">

            <h3 className="text-xl font-bold mb-4">
              Completion Ratio
            </h3>

            <div className="h-[300px]">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">

          <div className="flex justify-between items-center mb-4">

            <h3 className="text-xl font-bold">
              Recent Tasks
            </h3>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">
              Export
            </button>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>
                <tr className="border-b">

                  <th className="text-left p-3">
                    Task
                  </th>

                  <th className="text-left p-3">
                    Department
                  </th>

                  <th className="text-left p-3">
                    Status
                  </th>

                  <th className="text-left p-3">
                    Date
                  </th>

                </tr>
              </thead>

              <tbody>

                <tr>

                  <td className="p-3">
                    Waiting Excel Integration
                  </td>

                  <td className="p-3">
                    QC
                  </td>

                  <td className="p-3 text-orange-500">
                    Pending
                  </td>

                  <td className="p-3">
                    --
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </main>
  );
}