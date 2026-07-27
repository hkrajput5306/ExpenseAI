import {
  ArrowDownCircle,
  ArrowUpCircle
} from "lucide-react";

function RecentTransactions({ transactions }) {

  const formatCurrency = (amount) => {

      return new Intl.NumberFormat(
          "en-IN",
          {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0
          }
      ).format(amount ?? 0);

  };

  const formatDate = (date) => {

      if (!date) return "-";

      return new Date(date).toLocaleDateString(
          "en-IN",
          {
              day: "2-digit",
              month: "short",
              year: "numeric"
          }
      );

  };

  return (

      <div className="rounded-2xl bg-slate-900 p-6 shadow-md">

          <div className="mb-6 flex items-center justify-between">

              <h2 className="text-xl font-bold text-white">

                  Recent Transactions

              </h2>

              <span className="text-sm text-slate-400">

                  {transactions?.length ?? 0} Transactions

              </span>

          </div>

          {

              !transactions ||

              transactions.length === 0 ? (

                  <div className="py-10 text-center text-slate-400">

                      No recent transactions found.

                  </div>

              ) : (

                  <div className="space-y-4">

                      {

                          transactions.map((transaction, index) => (

                              <div

                                  key={index}

                                  className="flex items-center justify-between rounded-xl border border-slate-700 p-4 transition hover:bg-slate-800"

                              >

                                  <div className="flex items-center gap-4">

                                      <div

                                          className={`rounded-full p-3

                                          ${

                                              transaction.type === "INCOME"

                                              ? "bg-green-500/15 text-green-400"

                                              : "bg-red-500/15 text-red-400"

                                          }`}

                                      >

                                          {

                                              transaction.type === "INCOME"

                                                  ?

                                                  <ArrowUpCircle size={22} />

                                                  :

                                                  <ArrowDownCircle size={22} />

                                          }

                                      </div>

                                      <div>

                                          <h3 className="font-semibold text-white">

                                              {transaction.title}

                                          </h3>

                                          <p className="text-sm text-slate-400">

                                              {formatDate(transaction.date)}

                                          </p>

                                      </div>

                                  </div>

                                  <h3

                                      className={`text-lg font-bold

                                      ${

                                          transaction.type === "INCOME"

                                          ?

                                          "text-green-400"

                                          :

                                          "text-red-400"

                                      }`}

                                  >

                                      {

                                          transaction.type === "INCOME"

                                              ?

                                              "+ "

                                              :

                                              "- "

                                      }

                                      {formatCurrency(transaction.amount)}

                                  </h3>

                              </div>

                          ))

                      }

                  </div>

              )

          }

      </div>

  );

}

export default RecentTransactions;