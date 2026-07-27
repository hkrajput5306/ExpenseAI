package com.expenseai.ai.service;

import com.expenseai.ai.dto.FinancialSummary;
import com.expenseai.entity.Budget;
import com.expenseai.entity.Expense;
import com.expenseai.entity.Goal;
import com.expenseai.entity.Income;
import com.expenseai.entity.User;
import com.expenseai.enums.ExpenseCategory;
import com.expenseai.repository.BudgetRepository;
import com.expenseai.repository.ExpenseRepository;
import com.expenseai.repository.GoalRepository;
import com.expenseai.repository.IncomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FinancialAnalysisService {

    private final IncomeRepository incomeRepository;
    private final ExpenseRepository expenseRepository;
    private final BudgetRepository budgetRepository;
    private final GoalRepository goalRepository;

    public FinancialSummary generateSummary(User user) {

        List<Income> incomes = incomeRepository.findByUser(user);
        List<Expense> expenses = expenseRepository.findByUser(user);
        List<Goal> goals = goalRepository.findByUser(user);

        double totalIncome = incomes.stream()
                .mapToDouble(Income::getAmount)
                .sum();

        double totalExpense = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        LocalDate today = LocalDate.now();

        Optional<Budget> budget = budgetRepository.findByUserAndMonthAndYear(
                user,
                today.getMonthValue(),
                today.getYear()
        );

        double totalBudget = budget
                .map(Budget::getBudgetAmount)
                .orElse(0.0);

        double totalSavings = totalIncome - totalExpense;

        int activeGoals = (int) goals.stream()
                .filter(goal -> !Boolean.TRUE.equals(goal.getCompleted()))
                .count();

        int completedGoals = (int) goals.stream()
                .filter(goal -> Boolean.TRUE.equals(goal.getCompleted()))
                .count();

        Map<ExpenseCategory, Double> categoryWiseExpense = expenses.stream()
                .collect(Collectors.groupingBy(
                        Expense::getCategory,
                        Collectors.summingDouble(Expense::getAmount)
                ));

        String highestCategory = "N/A";
        double highestAmount = 0.0;

        if (!categoryWiseExpense.isEmpty()) {

            Map.Entry<ExpenseCategory, Double> highest = categoryWiseExpense.entrySet()
                    .stream()
                    .max(Map.Entry.comparingByValue())
                    .orElse(null);

            if (highest != null) {
                highestCategory = highest.getKey().name();
                highestAmount = highest.getValue();
            }
        }

        return FinancialSummary.builder()
                .totalIncome(totalIncome)
                .totalExpense(totalExpense)
                .totalBudget(totalBudget)
                .totalSavings(totalSavings)
                .highestExpenseCategory(highestCategory)
                .highestExpenseAmount(highestAmount)
                .activeGoals(activeGoals)
                .completedGoals(completedGoals)
                .build();
    }
}