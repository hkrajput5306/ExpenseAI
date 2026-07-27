package com.expenseai.dto.income;

import com.expenseai.enums.IncomeCategory;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;

@Getter
@Builder
public class IncomeResponse {

    private Long id;

    private String title;

    private String description;

    private Double amount;

    private IncomeCategory category;

    private LocalDate incomeDate;
}