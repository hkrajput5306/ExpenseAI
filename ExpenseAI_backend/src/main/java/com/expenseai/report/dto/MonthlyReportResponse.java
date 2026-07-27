package com.expenseai.report.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyReportResponse {

    private String month;

    private Integer year;

    private Double totalIncome;

    private Double totalExpense;

    private Double budget;

    private Double savings;

    private Double budgetRemaining;
}