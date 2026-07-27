package com.expenseai.dto.expense;

import com.expenseai.enums.ExpenseCategory;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class CreateExpenseRequest {

    @NotBlank
    private String title;

    private String description;

    @Positive
    private Double amount;

    @NotNull
    private ExpenseCategory category;

    @NotNull
    private LocalDate expenseDate;

}