package com.expenseai.dto.analytics;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinancialHealthResponse {

    private String healthStatus;

    private Double financialScore;

    private Double savingsRate;

    private String recommendation;
}