import {
  Wallet,
  TrendingDown,
  PiggyBank,
  Activity,
  BadgeCheck,
} from "lucide-react";

function BudgetCard({ budget }) {

  const formatCurrency = (value) =>
      new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
      }).format(value);

      const statusColor = {
        SAFE: "bg-green-500/15 text-green-400",
        WARNING: "bg-yellow-500/15 text-yellow-400",
        EXCEEDED: "bg-red-500/15 text-red-400",
    };
    
    const statusLabel = {
        SAFE: "Healthy",
        WARNING: "Attention Needed",
        EXCEEDED: "Budget Exceeded",
    };

  const cards = [
      {
          title: "Budget",
          value: formatCurrency(budget.budgetAmount),
          icon: Wallet,
          color: "bg-purple-500",
      },
      {
          title: "Spent",
          value: formatCurrency(budget.totalExpense),
          icon: TrendingDown,
          color: "bg-red-500",
      },
      {
          title: "Remaining",
          value: formatCurrency(budget.remainingBudget),
          icon: PiggyBank,
          color: "bg-green-500",
      },
      {
          title: "Usage",
          value: `${budget.usagePercentage.toFixed(1)}%`,
          icon: Activity,
          color: "bg-blue-500",
      },
  ];

  return (

      <>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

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

          <div className="mt-6 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-md">

              <div className="flex items-center gap-3">

                  <BadgeCheck className="text-purple-400" size={24} />

                  <div>

                      <p className="text-sm text-slate-400">

                          Budget Status

                      </p>

                      <span
    className={`
        mt-2
        inline-flex
        items-center
        justify-center
        rounded-full
        min-w-[110px]
        h-9
        text-base
        font-bold
        whitespace-nowrap
        ${
            statusColor[budget.status] ??
            "bg-slate-800 text-slate-200"
        }
    `}
>
    {budget.status}
</span>

                  </div>

              </div>

          </div>

      </>

  );

}

export default BudgetCard;