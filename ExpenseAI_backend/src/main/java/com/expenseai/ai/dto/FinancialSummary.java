package com.expenseai.ai.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FinancialSummary {

    private Double totalIncome;

    private Double totalExpense;

    private Double totalBudget;

    private Double totalSavings;

    private String highestExpenseCategory;

    private Double highestExpenseAmount;

    private Integer activeGoals;

    private Integer completedGoals;

}