import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const COLORS = [
  "#16A34A",
  "#2563EB",
  "#9333EA",
  "#EA580C",
  "#0891B2",
  "#DC2626",
  "#0F766E",
  "#F59E0B"
];

function IncomeSourceChart({ data }) {

  const chartData = data ?? [];

  const formatCurrency = (value) => {

      return new Intl.NumberFormat(
          "en-IN",
          {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0
          }
      ).format(value);

  };

  return (

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-black/20">

          <div className="mb-6">

              <h2 className="text-xl font-bold text-white">

                  Income Sources

              </h2>

              <p className="mt-1 text-sm text-slate-400">

                  Income distribution by source

              </p>

          </div>

          <ResponsiveContainer
              width="100%"
              height={350}
          >

              <PieChart>

                  <Pie

                      data={chartData}

                      dataKey="amount"

                      nameKey="source"

                      innerRadius={65}

                      outerRadius={120}

                      paddingAngle={3}

                  >

                      {

                          chartData.map((entry, index) => (

                              <Cell

                                  key={index}

                                  fill={
                                      COLORS[
                                          index % COLORS.length
                                      ]
                                  }

                              />

                          ))

                      }

                  </Pie>

                  <Tooltip

                      contentStyle={{
                          backgroundColor: "#0f172a",
                          border: "1px solid #334155",
                          borderRadius: "12px",
                          color: "#fff"
                      }}

                      labelStyle={{ color: "#e2e8f0" }}

                      itemStyle={{ color: "#e2e8f0" }}

                      formatter={(value) =>

                          formatCurrency(value)

                      }

                  />

                  <Legend

                      wrapperStyle={{ color: "#94a3b8", fontSize: 13 }}

                  />

              </PieChart>

          </ResponsiveContainer>

      </div>

  );

}

export default IncomeSourceChart;