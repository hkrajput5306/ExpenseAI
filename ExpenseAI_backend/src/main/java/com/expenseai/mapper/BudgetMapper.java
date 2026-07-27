package com.expenseai.mapper;

import com.expenseai.dto.budget.BudgetResponse;
import com.expenseai.entity.Budget;
import com.expenseai.enums.BudgetStatus;
import org.springframework.stereotype.Component;

@Component
public class BudgetMapper {

    public BudgetResponse toResponse(
            Budget budget,
            Double totalExpense
    ) {

        double remaining =
                budget.getBudgetAmount() - totalExpense;

        double percentage =
                (totalExpense / budget.getBudgetAmount()) * 100;

        BudgetStatus status;

        if (percentage >= 100) {

            status = BudgetStatus.EXCEEDED;

        } else if (percentage >= 80) {

            status = BudgetStatus.WARNING;

        } else {

            status = BudgetStatus.SAFE;
        }

        return BudgetResponse.builder()
                .id(budget.getId())
                .month(budget.getMonth())
                .year(budget.getYear())
                .budgetAmount(budget.getBudgetAmount())
                .totalExpense(totalExpense)
                .remainingBudget(remaining)
                .usagePercentage(percentage)
                .status(status)
                .build();

    }

}