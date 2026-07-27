package com.expenseai.dashboard.mapper;

import com.expenseai.dashboard.dto.CategoryExpenseResponse;
import com.expenseai.dashboard.dto.IncomeSourceResponse;
import com.expenseai.dashboard.dto.MonthlyTrendResponse;
import com.expenseai.dashboard.dto.RecentTransactionResponse;
import com.expenseai.entity.Expense;
import com.expenseai.entity.Income;
import org.springframework.stereotype.Component;

import java.time.Month;
import java.util.Locale;

@Component
public class DashboardMapper {

    public CategoryExpenseResponse toCategoryExpenseResponse(Object[] row) {

        return CategoryExpenseResponse.builder()
                .category(row[0].toString())
                .amount(((Number) row[1]).doubleValue())
                .build();
    }

    public IncomeSourceResponse toIncomeSourceResponse(Object[] row) {

        return IncomeSourceResponse.builder()
                .source(row[0].toString())
                .amount(((Number) row[1]).doubleValue())
                .build();
    }

//    public MonthlyTrendResponse toMonthlyExpenseResponse(Object[] row) {
//
//        int month = ((Number) row[0]).intValue();
//
//        return MonthlyTrendResponse.builder()
//                .month(
//                        Month.of(month)
//                                .name()
//                                .substring(0,3)
//                )
//                .income(0.0)
//                .expense(((Number) row[1]).doubleValue())
//                .build();
//    }
//
//    public MonthlyTrendResponse toMonthlyIncomeResponse(Object[] row) {
//
//        int month = ((Number) row[0]).intValue();
//
//        return MonthlyTrendResponse.builder()
//                .month(
//                        Month.of(month)
//                                .name()
//                                .substring(0,3)
//                )
//                .income(((Number) row[1]).doubleValue())
//                .expense(0.0)
//                .build();
//    }

    public RecentTransactionResponse toRecentExpense(Expense expense) {

        return RecentTransactionResponse.builder()
                .type("EXPENSE")
                .title(expense.getTitle())
                .amount(expense.getAmount())
                .date(expense.getExpenseDate())
                .build();
    }

    public RecentTransactionResponse toRecentIncome(Income income) {

        return RecentTransactionResponse.builder()
                .type("INCOME")
                .title(income.getTitle())
                .amount(income.getAmount())
                .date(income.getIncomeDate())
                .build();
    }

}