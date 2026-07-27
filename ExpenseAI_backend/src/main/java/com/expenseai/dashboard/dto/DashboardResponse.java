package com.expenseai.dashboard.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {

    // Overall Summary
    private Double totalIncome;

    private Double totalExpense;

    private Double currentBalance;

    private Double currentMonthBudget;

    private Double remainingBudget;

    private Double budgetUsagePercentage;

    private Integer totalTransactions;

    // Charts
    private List<MonthlyTrendResponse> monthlyTrend;

    private List<CategoryExpenseResponse> expenseCategoryBreakdown;

    private List<IncomeSourceResponse> incomeSourceBreakdown;

    // Recent Activity
    private List<RecentTransactionResponse> recentTransactions;

    // AI Insights
    private List<InsightCardResponse> insights;

}