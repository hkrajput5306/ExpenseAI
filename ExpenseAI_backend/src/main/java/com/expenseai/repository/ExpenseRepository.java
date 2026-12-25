package com.expenseai.repository;

import com.expenseai.entity.Expense;
import com.expenseai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {


    // All expenses (for history/reports)
    List<Expense> findByUser(User user);



    // Specific expense of logged-in user
    Optional<Expense> findByIdAndUser(Long id, User user);



    // Current month expenses for dashboard
    @Query("""
            SELECT e
            FROM Expense e
            WHERE e.user = :user
            AND e.expenseDate BETWEEN :startDate AND :endDate
            ORDER BY e.expenseDate DESC
            """)
    List<Expense> findCurrentMonthExpenses(
            User user,
            LocalDate startDate,
            LocalDate endDate
    );



    // Monthly total expense
    @Query("""
            SELECT COALESCE(SUM(e.amount),0)
            FROM Expense e
            WHERE e.user = :user
            AND YEAR(e.expenseDate)=:year
            AND MONTH(e.expenseDate)=:month
            """)
    Double getTotalExpenseByMonth(
            User user,
            Integer year,
            Integer month
    );

}