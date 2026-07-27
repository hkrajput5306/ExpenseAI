import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

function MonthlyTrendChart({ data }) {

  const chartData = data ?? [];

  const formatCurrency = (value) => {

      return new Intl.NumberFormat("en-IN", {
          notation: "compact",
          compactDisplay: "short"
      }).format(value);

  };

  return (

    <div className="overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-lg shadow-black/20">

          <div className="mb-6">

              <h2 className="text-xl font-bold text-white">

                  Monthly Income vs Expense

              </h2>

              <p className="mt-1 text-sm text-slate-400">

                  Financial trend throughout the current year

              </p>

          </div>

          <ResponsiveContainer

    width="90%"

    height={300}


>

<BarChart

data={chartData}

margin={{
    top: 10,
    right: 0,
    left: -25,
    bottom: 0
}}

>

                  <CartesianGrid

                      strokeDasharray="3 3"

                      stroke="#1e293b"

                  />

<XAxis

dataKey="month"

stroke="#334155"

interval={0}

tick={{ 
    fill:"#94a3b8",
    fontSize:10
}}

/>

                  <YAxis

                      tickFormatter={formatCurrency}

                      stroke="#334155"

                      tick={{ fill: "#94a3b8", fontSize: 12 }}

                  />

                  <Tooltip

                      contentStyle={{
                          backgroundColor: "#0f172a",
                          border: "1px solid #334155",
                          borderRadius: "12px",
                          color: "#fff"
                      }}

                      labelStyle={{ color: "#e2e8f0" }}

                      itemStyle={{ color: "#e2e8f0" }}

                      cursor={{ fill: "rgba(148, 163, 184, 0.08)" }}

                      formatter={(value) =>

                          new Intl.NumberFormat(
                              "en-IN",
                              {
                                  style: "currency",
                                  currency: "INR"
                              }
                          ).format(value)
                      }

                  />

<Legend

wrapperStyle={{
    color:"#94a3b8",
    fontSize:11,
    width:"100%"
}}

/>

<Bar

dataKey="income"

name="Income"

barSize={18}

radius={[6, 6, 0, 0]}

fill="#16a34a"

/>

<Bar

dataKey="expense"

name="Expense"

barSize={18}

radius={[6, 6, 0, 0]}

fill="#dc2626"

/>

              </BarChart>

          </ResponsiveContainer>

      </div>

  );

}

export default MonthlyTrendChart;