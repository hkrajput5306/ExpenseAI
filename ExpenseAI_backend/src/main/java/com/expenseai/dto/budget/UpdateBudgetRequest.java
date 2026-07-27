package com.expenseai.dto.budget;

import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateBudgetRequest {

    @Positive
    private Double budgetAmount;

}