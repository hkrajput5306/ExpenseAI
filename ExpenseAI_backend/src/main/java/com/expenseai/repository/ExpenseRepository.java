package com.expenseai.repository;

import com.expenseai.entity.Expense;
import com.expenseai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUser(User user);

    Optional<Expense> findByIdAndUser(Long id, User user);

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