package com.expenseai.dto.analytics;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalyticsResponse {


    private Double totalIncome;


    private Double totalExpense;


    private Double totalSavings;


    private Double totalBudget;


    private Double remainingBudget;


    private Double budgetUsagePercentage;



    private List<MonthlyExpenseResponse> monthlyTrend;


    private List<CategoryExpenseResponse> expenseCategoryBreakdown;


    private List<IncomeSourceResponse> incomeSourceBreakdown;


}