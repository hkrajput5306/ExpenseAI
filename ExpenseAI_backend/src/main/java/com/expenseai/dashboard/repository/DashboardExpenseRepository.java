package com.expenseai.dashboard.repository;

import com.expenseai.entity.Expense;
import com.expenseai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface DashboardExpenseRepository extends JpaRepository<Expense, Long> {

    @Query("""
            SELECT COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user = :user
            """)
    Double getTotalExpense(User user);

    @Query("""
            SELECT COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user = :user
            AND e.expenseDate = :today
            """)
    Double getTodayExpense(User user, LocalDate today);

    @Query("""
            SELECT COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user = :user
            AND YEAR(e.expenseDate)=:year
            AND MONTH(e.expenseDate)=:month
            """)
    Double getCurrentMonthExpense(User user, Integer year, Integer month);

    @Query("""
            SELECT e.category,
                   COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user=:user
            GROUP BY e.category
            ORDER BY SUM(e.amount) DESC
            """)
    List<Object[]> getExpenseCategoryBreakdown(User user);

    @Query("""
            SELECT MONTH(e.expenseDate),
                   COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user=:user
            AND YEAR(e.expenseDate)=:year
            GROUP BY MONTH(e.expenseDate)
            ORDER BY MONTH(e.expenseDate)
            """)
    List<Object[]> getMonthlyExpense(User user, Integer year);

    List<Expense> findTop5ByUserOrderByExpenseDateDesc(User user);

    // 👇 Put it here at the end
    @Query("""
            SELECT e.category,
                   SUM(e.amount)
            FROM Expense e
            WHERE e.user=:user
            GROUP BY e.category
            ORDER BY SUM(e.amount) DESC
            """)
    List<Object[]> getHighestExpenseCategories(User user);

}