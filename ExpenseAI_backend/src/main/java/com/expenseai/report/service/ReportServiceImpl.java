package com.expenseai.report.service;

import com.expenseai.exception.ResourceNotFoundException;
import java.util.Comparator;
import java.util.HashSet;
import java.util.Set;

import com.expenseai.entity.*;
import com.expenseai.repository.*;
import com.expenseai.report.dto.MonthlyReportResponse;
import com.expenseai.report.dto.ReportSummaryResponse;
import com.expenseai.report.dto.YearlyReportResponse;

import com.expenseai.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final UserRepository userRepository;
    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;
    private final GoalRepository goalRepository;

    @Override
    public ReportSummaryResponse getReportSummary(UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
        new ResourceNotFoundException("User not found"));

        List<Income> incomes = incomeRepository.findByUser(user);
        List<Expense> expenses = expenseRepository.findByUser(user);
        List<Budget> budgets = budgetRepository.findByUser(user);
        List<Goal> goals = goalRepository.findByUser(user);

        double totalIncome = incomes.stream()
                .mapToDouble(Income::getAmount)
                .sum();

        double totalExpense = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        double totalBudget = budgets.stream()
                .mapToDouble(Budget::getBudgetAmount)
                .sum();

        double totalSavings = goals.stream()
                .mapToDouble(Goal::getSavedAmount)
                .sum();

        int activeGoals = (int) goals.stream()
                .filter(goal -> !Boolean.TRUE.equals(goal.getCompleted()))
                .count();

        int completedGoals = (int) goals.stream()
                .filter(goal -> Boolean.TRUE.equals(goal.getCompleted()))
                .count();

        double savingsRate = calculateSavingsRate(
                totalIncome,
                totalExpense
        );

        String financialHealth = calculateFinancialHealth(
                savingsRate
        );

        return ReportSummaryResponse.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .totalBudget(totalBudget)
                .totalSavings(totalSavings)
                .activeGoals(activeGoals)
                .completedGoals(completedGoals)
                .savingsRate(savingsRate)
                .financialHealth(financialHealth)
                .build();
    }

    private double calculateSavingsRate(
            double income,
            double expense
    ) {

        if (income == 0) {
            return 0;
        }

        return ((income - expense) / income) * 100;
    }

    private String calculateFinancialHealth(
            double savingsRate
    ) {

        if (savingsRate >= 40) {
            return "Excellent";
        }

        if (savingsRate >= 25) {
            return "Good";
        }

        if (savingsRate >= 10) {
            return "Average";
        }

        return "Poor";
    }

    @Override
    public List<MonthlyReportResponse> getMonthlyReports(
            UserDetails userDetails
    ) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
        new ResourceNotFoundException("User not found"));

        List<Income> incomes = incomeRepository.findByUser(user);
        List<Expense> expenses = expenseRepository.findByUser(user);
        List<Budget> budgets = budgetRepository.findByUser(user);

        return budgets.stream()
                .map(budget -> {

                    double totalIncome = incomes.stream()
                            .filter(income ->
                                    income.getIncomeDate().getYear() == budget.getYear()
                                            && income.getIncomeDate().getMonthValue() == budget.getMonth()
                            )
                            .mapToDouble(Income::getAmount)
                            .sum();

                    double totalExpense = expenses.stream()
                            .filter(expense ->
                                    expense.getExpenseDate().getYear() == budget.getYear()
                                            && expense.getExpenseDate().getMonthValue() == budget.getMonth()
                            )
                            .mapToDouble(Expense::getAmount)
                            .sum();

                    double savings = totalIncome - totalExpense;

                    double remainingBudget =
                            budget.getBudgetAmount() - totalExpense;

                    return MonthlyReportResponse.builder()
                            .month(getMonthName(budget.getMonth()))
                            .year(budget.getYear())
                            .totalIncome(totalIncome)
                            .totalExpense(totalExpense)
                            .budget(budget.getBudgetAmount())
                            .savings(savings)
                            .budgetRemaining(remainingBudget)
                            .build();

                })
                .sorted((a, b) -> {

                    if (!a.getYear().equals(b.getYear())) {
                        return b.getYear().compareTo(a.getYear());
                    }

                    return monthNumber(b.getMonth()) - monthNumber(a.getMonth());

                })
                .toList();
    }

    private String getMonthName(Integer month) {

        return switch (month) {

            case 1 -> "January";
            case 2 -> "February";
            case 3 -> "March";
            case 4 -> "April";
            case 5 -> "May";
            case 6 -> "June";
            case 7 -> "July";
            case 8 -> "August";
            case 9 -> "September";
            case 10 -> "October";
            case 11 -> "November";
            case 12 -> "December";

            default -> "Unknown";

        };

    }

    private int monthNumber(String month) {

        return switch (month) {

            case "January" -> 1;
            case "February" -> 2;
            case "March" -> 3;
            case "April" -> 4;
            case "May" -> 5;
            case "June" -> 6;
            case "July" -> 7;
            case "August" -> 8;
            case "September" -> 9;
            case "October" -> 10;
            case "November" -> 11;
            case "December" -> 12;

            default -> 0;

        };

    }

    @Override
    public List<YearlyReportResponse> getYearlyReports(
            UserDetails userDetails
    ) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        List<Income> incomes = incomeRepository.findByUser(user);
        List<Expense> expenses = expenseRepository.findByUser(user);

        Set<Integer> years = new HashSet<>();

        incomes.forEach(income ->
                years.add(income.getIncomeDate().getYear()));

        expenses.forEach(expense ->
                years.add(expense.getExpenseDate().getYear()));

        return years.stream()
                .sorted(Comparator.reverseOrder())
                .map(year -> {

                    double totalIncome = incomes.stream()
                            .filter(i -> i.getIncomeDate().getYear() == year)
                            .mapToDouble(Income::getAmount)
                            .sum();

                    double totalExpense = expenses.stream()
                            .filter(e -> e.getExpenseDate().getYear() == year)
                            .mapToDouble(Expense::getAmount)
                            .sum();

                    double totalSavings = totalIncome - totalExpense;

                    long incomeMonths = incomes.stream()
                            .filter(i -> i.getIncomeDate().getYear() == year)
                            .map(i -> i.getIncomeDate().getMonthValue())
                            .distinct()
                            .count();

                    long expenseMonths = expenses.stream()
                            .filter(e -> e.getExpenseDate().getYear() == year)
                            .map(e -> e.getExpenseDate().getMonthValue())
                            .distinct()
                            .count();

                    double averageMonthlyIncome =
                            incomeMonths == 0
                                    ? 0
                                    : totalIncome / incomeMonths;

                    double averageMonthlyExpense =
                            expenseMonths == 0
                                    ? 0
                                    : totalExpense / expenseMonths;

                    String highestExpenseMonth =
                            getHighestExpenseMonth(expenses, year);

                    return YearlyReportResponse.builder()
                            .year(year)
                            .totalIncome(totalIncome)
                            .totalExpense(totalExpense)
                            .totalSavings(totalSavings)
                            .averageMonthlyIncome(averageMonthlyIncome)
                            .averageMonthlyExpense(averageMonthlyExpense)
                            .highestExpenseMonth(highestExpenseMonth)
                            .build();

                })
                .toList();
    }

    private String getHighestExpenseMonth(
            List<Expense> expenses,
            Integer year
    ) {

        double maxExpense = -1;
        int highestMonth = 1;

        for (int m = 1; m <= 12; m++) {

            final int currentMonth = m;

            double total = expenses.stream()
                    .filter(e ->
                            e.getExpenseDate().getYear() == year
                                    && e.getExpenseDate().getMonthValue() == currentMonth
                    )
                    .mapToDouble(Expense::getAmount)
                    .sum();

            if (total > maxExpense) {

                maxExpense = total;
                highestMonth = currentMonth;

            }
        }

        return getMonthName(highestMonth);
    }

}