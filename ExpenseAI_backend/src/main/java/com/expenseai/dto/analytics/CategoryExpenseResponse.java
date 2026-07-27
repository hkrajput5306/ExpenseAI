package com.expenseai.dto.analytics;

import com.expenseai.enums.ExpenseCategory;
import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryExpenseResponse {

    private ExpenseCategory category;

    private Double amount;

}