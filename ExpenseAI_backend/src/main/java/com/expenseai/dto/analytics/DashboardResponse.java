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
public class DashboardResponse {

    private Double totalIncome;

    private Double totalExpense;

    private Double totalBudget;

    private Double totalSavings;

    private Integer activeGoals;

    private Integer completedGoals;

    private String highestExpenseCategory;

    private Double highestExpenseAmount;

    private List<CategoryExpenseResponse> categoryExpenses;

    private List<MonthlyExpenseResponse> monthlyExpenses;
}