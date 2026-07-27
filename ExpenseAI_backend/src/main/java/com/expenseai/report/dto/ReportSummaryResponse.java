package com.expenseai.report.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReportSummaryResponse {

    private Double totalIncome;

    private Double totalExpense;

    private Double totalBudget;

    private Double totalSavings;

    private Integer activeGoals;

    private Integer completedGoals;

    private Double savingsRate;

    private String financialHealth;
}