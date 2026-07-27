package com.expenseai.dto.expense;

import com.expenseai.enums.ExpenseCategory;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
public class ExpenseResponse {

    private Long id;

    private String title;

    private String description;

    private Double amount;

    private ExpenseCategory category;

    private LocalDate expenseDate;

}