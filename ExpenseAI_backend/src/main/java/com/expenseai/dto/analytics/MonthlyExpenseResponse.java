package com.expenseai.dto.analytics;


import lombok.*;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MonthlyExpenseResponse {


    private String month;


    private Double income;


    private Double expense;


}