import {
  AlertTriangle,
  CheckCircle,
  Info
} from "lucide-react";

function InsightCards({ insights }) {

  if (!insights || insights.length === 0) {

      return (

          <div className="rounded-2xl bg-slate-900 p-6 shadow-md">

              <h2 className="mb-6 text-xl font-bold text-white">

                  AI Insights

              </h2>

              <div className="rounded-xl border border-slate-700 border-dashed border-slate-700 p-8 text-center text-slate-400">

                  No insights available.

              </div>

          </div>

      );

  }

  const getSeverityConfig = (severity) => {

      switch (severity?.toUpperCase()) {

          case "HIGH":

              return {
                  icon: AlertTriangle,
                  bg: "bg-red-500/10",
                  border: "border-red-500/30",
                  iconBg: "bg-red-500/15",
                  iconColor: "text-red-400",
                  title: "text-red-400"
              };

          case "MEDIUM":

              return {
                  icon: Info,
                  bg: "bg-yellow-500/10",
                  border: "border-yellow-500/30",
                  iconBg: "bg-yellow-500/15",
                  iconColor: "text-yellow-400",
                  title: "text-yellow-400"
              };

          default:

              return {
                  icon: CheckCircle,
                  bg: "bg-green-500/10",
                  border: "border-green-500/30",
                  iconBg: "bg-green-500/15",
                  iconColor: "text-green-400",
                  title: "text-green-400"
              };

      }

  };

  return (

      <div className="rounded-2xl bg-slate-900 p-6 shadow-md">

          <h2 className="mb-6 text-xl font-bold text-white">

              AI Insights

          </h2>

          <div className="space-y-4">

              {

                  insights.map((insight, index) => {

                      const config = getSeverityConfig(
                          insight.severity
                      );

                      const Icon = config.icon;

                      return (

                          <div

                              key={index}

                              className={`flex gap-4 rounded-xl border border-slate-700 p-4 ${config.bg} ${config.border}`}

                          >

                              <div

                                  className={`flex h-12 w-12 items-center justify-center rounded-full ${config.iconBg}`}

                              >

                                  <Icon

                                      size={24}

                                      className={config.iconColor}

                                  />

                              </div>

                              <div className="flex-1">

                                  <h3

                                      className={`font-semibold ${config.title}`}

                                  >

                                      {insight.title}

                                  </h3>

                                  <p className="mt-1 text-sm text-slate-400">

                                      {insight.description}

                                  </p>

                              </div>

                          </div>

                      );

                  })

              }

          </div>

      </div>

  );

}

export default InsightCards;