import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer
} from "recharts";

function BudgetUsageChart({

  budget,

  remaining,

  percentage

}) {

  const data = [

      {

          name: "Budget",

          value: percentage ?? 0,

          fill: "#2563EB"

      }

  ];

  return (

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-black/20">

          <div className="mb-6">

              <h2 className="text-xl font-bold text-white">

                  Budget Usage

              </h2>

              <p className="text-sm text-slate-400">

                  Current month budget utilization

              </p>

          </div>

          <ResponsiveContainer
              width="100%"
              height={280}
          >

              <RadialBarChart

                  innerRadius="70%"

                  outerRadius="100%"

                  barSize={18}

                  data={data}

                  startAngle={90}

                  endAngle={-270}

              >

                  <PolarAngleAxis

                      type="number"

                      domain={[0, 100]}

                      tick={false}

                  />

                  <RadialBar

                      dataKey="value"

                      cornerRadius={10}

                      background={{ fill: "#1e293b" }}

                  />

              </RadialBarChart>

          </ResponsiveContainer>

          <div className="mt-4 text-center">

              <h2 className="text-3xl font-bold text-blue-400">

                  {(percentage ?? 0).toFixed(1)}%

              </h2>

              <p className="mt-2 text-slate-400">

                  Remaining Budget

              </p>

              <h3 className="mt-2 text-xl font-semibold">

                  ₹{remaining?.toLocaleString()}

              </h3>

          </div>

      </div>

  );

}

export default BudgetUsageChart;