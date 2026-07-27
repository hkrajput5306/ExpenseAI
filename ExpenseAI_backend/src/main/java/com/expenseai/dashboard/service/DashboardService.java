package com.expenseai.dashboard.service;

import com.expenseai.dashboard.dto.IncomeSourceResponse;
import com.expenseai.dashboard.dto.InsightCardResponse;
import com.expenseai.dashboard.dto.RecentTransactionResponse;
import com.expenseai.dashboard.dto.CategoryExpenseResponse;
import com.expenseai.dashboard.dto.DashboardResponse;
import com.expenseai.dashboard.dto.MonthlyTrendResponse;
import com.expenseai.dashboard.mapper.DashboardMapper;
import com.expenseai.dashboard.repository.DashboardExpenseRepository;
import com.expenseai.dashboard.repository.DashboardIncomeRepository;
import com.expenseai.entity.Budget;
import com.expenseai.entity.User;
import com.expenseai.repository.BudgetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Month;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final DashboardExpenseRepository expenseRepository;
    private final DashboardIncomeRepository incomeRepository;
    private final BudgetRepository budgetRepository;
    private final DashboardMapper mapper;

    public DashboardResponse getDashboard(User user) {

        LocalDate today = LocalDate.now();

        int month = today.getMonthValue();
        int year = today.getYear();

        Double totalIncome = incomeRepository.getTotalIncome(user);
        Double totalExpense = expenseRepository.getTotalExpense(user);

        if (totalIncome == null) totalIncome = 0.0;
        if (totalExpense == null) totalExpense = 0.0;

        Double currentBalance = totalIncome - totalExpense;

        Double currentMonthExpense =
                expenseRepository.getCurrentMonthExpense(
                        user,
                        year,
                        month
                );

        if (currentMonthExpense == null)
            currentMonthExpense = 0.0;

        Budget budget = budgetRepository
                .findByUserAndMonthAndYear(
                        user,
                        month,
                        year
                )
                .orElse(null);

        Double currentMonthBudget =
                budget == null ? 0.0 : budget.getBudgetAmount();

        Double remainingBudget =
                currentMonthBudget - currentMonthExpense;

        Double budgetUsagePercentage = 0.0;

        if (currentMonthBudget > 0) {
            budgetUsagePercentage =
                    (currentMonthExpense / currentMonthBudget) * 100.0;
        }

        int totalTransactions =
                expenseRepository.findTop5ByUserOrderByExpenseDateDesc(user).size()
                        +
                        incomeRepository.findTop5ByUserOrderByIncomeDateDesc(user).size();

        /*
         * ===============================================
         * MONTHLY TREND
         * ===============================================
         */

        Map<String, MonthlyTrendResponse> monthlyTrendMap =
                new LinkedHashMap<>();

        for (Month m : Month.values()) {

            monthlyTrendMap.put(
                    m.name().substring(0, 3),
                    MonthlyTrendResponse.builder()
                            .month(m.name().substring(0, 3))
                            .income(0.0)
                            .expense(0.0)
                            .build()
            );
        }

        List<Object[]> monthlyIncome =
                incomeRepository.getMonthlyIncome(user, year);

        for (Object[] row : monthlyIncome) {

            int monthNumber = ((Number) row[0]).intValue();

            String monthName =
                    Month.of(monthNumber)
                            .name()
                            .substring(0, 3);

            MonthlyTrendResponse response =
                    monthlyTrendMap.get(monthName);

            response.setIncome(
                    ((Number) row[1]).doubleValue()
            );
        }

        List<Object[]> monthlyExpense =
                expenseRepository.getMonthlyExpense(user, year);

        for (Object[] row : monthlyExpense) {

            int monthNumber = ((Number) row[0]).intValue();

            String monthName =
                    Month.of(monthNumber)
                            .name()
                            .substring(0, 3);

            MonthlyTrendResponse response =
                    monthlyTrendMap.get(monthName);

            response.setExpense(
                    ((Number) row[1]).doubleValue()
            );
        }

        List<MonthlyTrendResponse> monthlyTrend =
                new ArrayList<>(monthlyTrendMap.values());

        /*
         * ===============================================
         * EXPENSE CATEGORY BREAKDOWN
         * ===============================================
         */

        List<CategoryExpenseResponse> expenseCategoryBreakdown =
                expenseRepository
                        .getExpenseCategoryBreakdown(user)
                        .stream()
                        .map(mapper::toCategoryExpenseResponse)
                        .toList();


        /*
         * ===============================================
         * INCOME SOURCE BREAKDOWN
         * ===============================================
         */

        List<IncomeSourceResponse> incomeSourceBreakdown =
                incomeRepository
                        .getIncomeSourceBreakdown(user)
                        .stream()
                        .map(mapper::toIncomeSourceResponse)
                        .toList();

        /*
         * ===============================================
         * RECENT TRANSACTIONS
         * ===============================================
         */

        List<RecentTransactionResponse> recentTransactions =
                new ArrayList<>();

        for (var expense : expenseRepository.findTop5ByUserOrderByExpenseDateDesc(user)) {
            recentTransactions.add(mapper.toRecentExpense(expense));
        }

        for (var income : incomeRepository.findTop5ByUserOrderByIncomeDateDesc(user)) {
            recentTransactions.add(mapper.toRecentIncome(income));
        }

        recentTransactions.sort(
                (a, b) -> b.getDate().compareTo(a.getDate())
        );

        if (recentTransactions.size() > 5) {
            recentTransactions =
                    recentTransactions.subList(0, 5);
        }

        /*
         * ===============================================
         * INSIGHT CARDS
         * ===============================================
         */

        List<InsightCardResponse> insights =
                new ArrayList<>();

        if (currentMonthBudget > 0) {

            if (budgetUsagePercentage >= 90) {

                insights.add(
                        InsightCardResponse.builder()
                                .title("Budget Alert")
                                .description("You have used more than 90% of your monthly budget.")
                                .severity("HIGH")
                                .build()
                );

            } else if (budgetUsagePercentage >= 70) {

                insights.add(
                        InsightCardResponse.builder()
                                .title("Budget Warning")
                                .description("You have already used over 70% of your budget.")
                                .severity("MEDIUM")
                                .build()
                );

            } else {

                insights.add(
                        InsightCardResponse.builder()
                                .title("Budget Healthy")
                                .description("Your spending is within the planned budget.")
                                .severity("LOW")
                                .build()
                );

            }

        }

        if (totalIncome > 0 && totalExpense > totalIncome) {

            insights.add(
                    InsightCardResponse.builder()
                            .title("Overspending")
                            .description("Your expenses are greater than your total income.")
                            .severity("HIGH")
                            .build()
            );

        }

        if (remainingBudget > 0 && currentMonthBudget > 0) {

            insights.add(
                    InsightCardResponse.builder()
                            .title("Remaining Budget")
                            .description(String.format(
                                    "You still have ₹%.2f remaining this month.",
                                    remainingBudget
                            ))
                            .severity("LOW")
                            .build()
            );

        }

        /*
         * ===============================================
         * BUILD RESPONSE
         * ===============================================
         */

        return DashboardResponse.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .currentBalance(currentBalance)
                .currentMonthBudget(currentMonthBudget)
                .remainingBudget(remainingBudget)
                .budgetUsagePercentage(budgetUsagePercentage)
                .totalTransactions(totalTransactions)
                .monthlyTrend(monthlyTrend)
                .expenseCategoryBreakdown(expenseCategoryBreakdown)
                .incomeSourceBreakdown(incomeSourceBreakdown)
                .recentTransactions(recentTransactions)
                .insights(insights)
                .build();

    }

}