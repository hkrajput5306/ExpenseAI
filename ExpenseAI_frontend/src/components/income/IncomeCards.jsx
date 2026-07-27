import {
  Wallet,
  IndianRupee,
  TrendingUp,
  Layers3
} from "lucide-react";

function IncomeCards({ income }) {

  const totalIncome = income.reduce(
      (sum, item) => sum + item.amount,
      0
  );

  const highestIncome =
      income.length > 0
          ? Math.max(...income.map(i => i.amount))
          : 0;

  const averageIncome =
      income.length > 0
          ? totalIncome / income.length
          : 0;

  const formatCurrency = (value) =>
      new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0
      }).format(value);

  const cards = [
      {
          title: "Total Income",
          value: formatCurrency(totalIncome),
          icon: Wallet,
          color: "bg-green-500"
      },
      {
          title: "Income Records",
          value: income.length,
          icon: Layers3,
          color: "bg-blue-500"
      },
      {
          title: "Highest Income",
          value: formatCurrency(highestIncome),
          icon: TrendingUp,
          color: "bg-purple-500"
      },
      {
          title: "Average Income",
          value: formatCurrency(averageIncome),
          icon: IndianRupee,
          color: "bg-orange-500"
      }
  ];

  return (

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">

          {

              cards.map((card) => {

                  const Icon = card.icon;

                  return (

                      <div
                          key={card.title}
                          className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-md"
                      >

                          <div className="flex items-center justify-between">

                              <div>

                                  <p className="text-sm text-slate-400">

                                      {card.title}

                                  </p>

                                  <h2 className="mt-3 text-2xl font-bold text-white">

                                      {card.value}

                                  </h2>

                              </div>

                              <div
                                  className={`${card.color} rounded-xl p-3 text-white`}
                              >

                                  <Icon size={26} />

                              </div>

                          </div>

                      </div>

                  );

              })

          }

      </div>

  );

}

export default IncomeCards;