package com.expenseai.dto.analytics;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BudgetAnalyticsResponse {

    private Double budget;

    private Double spent;

    private Double remaining;

    private Double utilizationPercentage;
}