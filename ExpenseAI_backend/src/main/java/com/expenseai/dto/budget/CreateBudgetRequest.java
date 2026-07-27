package com.expenseai.dto.budget;

import jakarta.validation.constraints.*;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateBudgetRequest {

    @Min(1)
    @Max(12)
    private Integer month;

    @Min(2024)
    private Integer year;

    @Positive
    private Double budgetAmount;

}