package com.expenseai.dto.income;

import com.expenseai.enums.IncomeCategory;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class CreateIncomeRequest {

    @NotBlank
    private String title;

    private String description;

    @Positive
    private Double amount;

    @NotNull
    private IncomeCategory category;

    @NotNull
    private LocalDate incomeDate;
}