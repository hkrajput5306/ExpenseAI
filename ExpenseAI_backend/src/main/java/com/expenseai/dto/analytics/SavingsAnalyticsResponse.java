package com.expenseai.dto.analytics;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SavingsAnalyticsResponse {

    private Double totalIncome;

    private Double totalExpense;

    private Double totalSavings;

    private Double savingsRate;
}