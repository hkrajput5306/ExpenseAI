package com.expenseai.service;


import com.expenseai.dashboard.repository.DashboardExpenseRepository;
import com.expenseai.dashboard.repository.DashboardIncomeRepository;

import com.expenseai.dto.analytics.AnalyticsResponse;
import com.expenseai.dto.analytics.CategoryExpenseResponse;
import com.expenseai.dto.analytics.IncomeSourceResponse;
import com.expenseai.dto.analytics.MonthlyExpenseResponse;

import com.expenseai.entity.Budget;
import com.expenseai.entity.User;

import com.expenseai.repository.BudgetRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;


import java.time.LocalDate;
import java.time.Month;

import java.util.*;



@Service
@RequiredArgsConstructor
public class AnalyticsService {



    private final DashboardIncomeRepository incomeRepository;

    private final DashboardExpenseRepository expenseRepository;

    private final BudgetRepository budgetRepository;




    public AnalyticsResponse getAnalytics(User user) {



        LocalDate today = LocalDate.now();


        int year = today.getYear();

        int month = today.getMonthValue();




        // =========================
        // TOTAL INCOME / EXPENSE
        // =========================


        Double totalIncome =
                incomeRepository.getTotalIncome(user);


        Double totalExpense =
                expenseRepository.getTotalExpense(user);



        if(totalIncome == null)
            totalIncome = 0.0;


        if(totalExpense == null)
            totalExpense = 0.0;




        Double totalSavings =
                totalIncome - totalExpense;






        // =========================
        // BUDGET ANALYTICS
        // =========================


        Budget budget =
                budgetRepository
                        .findByUserAndMonthAndYear(
                                user,
                                month,
                                year
                        )
                        .orElse(null);



        Double totalBudget =
                budget == null
                        ? 0.0
                        : budget.getBudgetAmount();




        Double currentMonthExpense =
                expenseRepository.getCurrentMonthExpense(
                        user,
                        year,
                        month
                );



        if(currentMonthExpense == null)
            currentMonthExpense = 0.0;




        Double remainingBudget =
                totalBudget - currentMonthExpense;




        Double budgetUsagePercentage = 0.0;


        if(totalBudget > 0){

            budgetUsagePercentage =
                    (currentMonthExpense / totalBudget) * 100;

        }






        // =========================
        // MONTHLY TREND
        // =========================


        Map<String, MonthlyExpenseResponse> monthlyMap =
                new LinkedHashMap<>();



        for(Month m : Month.values()){


            monthlyMap.put(
                    m.name().substring(0,3),

                    MonthlyExpenseResponse.builder()

                            .month(
                                    m.name()
                                            .substring(0,3)
                            )

                            .income(0.0)

                            .expense(0.0)

                            .build()
            );


        }





        List<Object[]> incomeData =
                incomeRepository.getMonthlyIncome(
                        user,
                        year
                );



        for(Object[] row : incomeData){


            int monthNumber =
                    ((Number)row[0]).intValue();



            String monthName =
                    Month.of(monthNumber)
                            .name()
                            .substring(0,3);



            monthlyMap
                    .get(monthName)
                    .setIncome(
                            ((Number)row[1])
                                    .doubleValue()
                    );


        }





        List<Object[]> expenseData =
                expenseRepository.getMonthlyExpense(
                        user,
                        year
                );



        for(Object[] row : expenseData){


            int monthNumber =
                    ((Number)row[0]).intValue();



            String monthName =
                    Month.of(monthNumber)
                            .name()
                            .substring(0,3);



            monthlyMap
                    .get(monthName)
                    .setExpense(
                            ((Number)row[1])
                                    .doubleValue()
                    );

        }





        List<MonthlyExpenseResponse> monthlyTrend =
                new ArrayList<>(
                        monthlyMap.values()
                );








        // =========================
        // EXPENSE CATEGORY
        // =========================


        List<CategoryExpenseResponse> categoryData =
                expenseRepository
                        .getExpenseCategoryBreakdown(user)
                        .stream()

                        .map(row ->

                                CategoryExpenseResponse.builder()

                                        .category(
                                                (com.expenseai.enums.ExpenseCategory)row[0]
                                        )

                                        .amount(
                                                ((Number)row[1])
                                                        .doubleValue()
                                        )

                                        .build()

                        )

                        .toList();








        // =========================
        // INCOME SOURCE
        // =========================


        List<IncomeSourceResponse> incomeSourceData =
                incomeRepository
                        .getIncomeSourceBreakdown(user)

                        .stream()

                        .map(row ->

                                IncomeSourceResponse.builder()

                                        .source(
                                                row[0].toString()
                                        )

                                        .amount(
                                                ((Number)row[1])
                                                        .doubleValue()
                                        )

                                        .build()

                        )

                        .toList();








        return AnalyticsResponse.builder()


                .totalIncome(totalIncome)

                .totalExpense(totalExpense)

                .totalSavings(totalSavings)


                .totalBudget(totalBudget)

                .remainingBudget(remainingBudget)

                .budgetUsagePercentage(
                        budgetUsagePercentage
                )


                .monthlyTrend(monthlyTrend)

                .expenseCategoryBreakdown(categoryData)

                .incomeSourceBreakdown(incomeSourceData)


                .build();

    }

}