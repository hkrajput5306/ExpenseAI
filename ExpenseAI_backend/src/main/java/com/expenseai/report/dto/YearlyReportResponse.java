package com.expenseai.report.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class YearlyReportResponse {

    private Integer year;

    private Double totalIncome;

    private Double totalExpense;

    private Double totalSavings;

    private Double averageMonthlyIncome;

    private Double averageMonthlyExpense;

    private String highestExpenseMonth;
}