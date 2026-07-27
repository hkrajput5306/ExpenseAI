package com.expenseai.dto.budget;

import com.expenseai.enums.BudgetStatus;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class BudgetResponse {

    private Long id;

    private Integer month;

    private Integer year;

    private Double budgetAmount;

    private Double totalExpense;

    private Double remainingBudget;

    private Double usagePercentage;

    private BudgetStatus status;

}
