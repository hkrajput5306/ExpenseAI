import {
  Edit,
  Trash2,
  IndianRupee
} from "lucide-react";

function IncomeTable({

  income,
  loading,
  onEdit,
  onDelete

}) {

  const formatCurrency = (amount) => {

      return new Intl.NumberFormat(
          "en-IN",
          {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 2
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

  if (loading) {

      return (

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 shadow-md">

              <div className="flex justify-center">

                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>

              </div>

          </div>

      );

  }

  if (!income || income.length === 0) {

      return (

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center shadow-md">

              <IndianRupee
                  size={50}
                  className="mx-auto text-slate-300"
              />

              <h2 className="mt-4 text-2xl font-bold text-slate-200">

                  No Income Found

              </h2>

              <p className="mt-2 text-slate-400">

                  Add your first income to start tracking your earnings.

              </p>

          </div>

      );

  }

  return (

      <div className="overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 shadow-md">

          <div className="overflow-x-auto">

              <table className="min-w-full">

                  <thead className="bg-slate-800">

                      <tr>

                          <th className="px-6 py-4 text-left font-semibold text-slate-200">

                              Title

                          </th>

                          <th className="px-6 py-4 text-left font-semibold text-slate-200">

                              Category

                          </th>

                          <th className="px-6 py-4 text-left font-semibold text-slate-200">

                              Amount

                          </th>

                          <th className="px-6 py-4 text-left font-semibold text-slate-200">

                              Date

                          </th>

                          <th className="px-6 py-4 text-left font-semibold text-slate-200">

                              Description

                          </th>

                          <th className="px-6 py-4 text-center font-semibold text-slate-200">

                              Actions

                          </th>

                      </tr>

                  </thead>

                  <tbody>

                      {

                          income.map((item) => (

                              <tr
                                  key={item.id}
                                  className="border-t border-slate-700 transition hover:bg-slate-800"
                              >

                                  <td className="px-6 py-5 font-semibold text-white">

                                      {item.title}

                                  </td>

                                  <td className="px-6 py-5">

                                      <span className="rounded-full bg-blue-500/15 px-3 py-1 text-sm font-medium text-blue-400">

                                          {item.category}

                                      </span>

                                  </td>

                                  <td className="px-6 py-5 font-semibold text-green-400">

                                      {formatCurrency(item.amount)}

                                  </td>

                                  <td className="px-6 py-5 text-slate-400">

                                      {formatDate(item.incomeDate)}

                                  </td>

                                  <td className="max-w-xs truncate px-6 py-5 text-slate-400">

                                      {item.description || "-"}

                                  </td>

                                  <td className="px-6 py-5">

                                      <div className="flex justify-center gap-3">

                                          <button

                                              onClick={() => onEdit(item)}

                                              className="rounded-lg bg-amber-500/15 p-2 text-amber-400 transition hover:bg-amber-500/25"

                                          >

                                              <Edit size={18} />

                                          </button>

                                          <button

                                              onClick={() => onDelete(item.id)}

                                              className="rounded-lg bg-red-500/15 p-2 text-red-400 transition hover:bg-red-500/20"

                                          >

                                              <Trash2 size={18} />

                                          </button>

                                      </div>

                                  </td>

                              </tr>

                          ))

                      }

                  </tbody>

              </table>

          </div>

      </div>

  );

}

export default IncomeTable;