package com.expenseai.dashboard.repository;

import com.expenseai.entity.Income;
import com.expenseai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface DashboardIncomeRepository extends JpaRepository<Income, Long> {

    // Total Income
    @Query("""
            SELECT COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user = :user
            """)
    Double getTotalIncome(User user);

    // Today's Income
    @Query("""
            SELECT COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user = :user
            AND i.incomeDate = :today
            """)
    Double getTodayIncome(User user, LocalDate today);

    // Current Month Income
    @Query("""
            SELECT COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user = :user
            AND YEAR(i.incomeDate) = :year
            AND MONTH(i.incomeDate) = :month
            """)
    Double getCurrentMonthIncome(
            User user,
            Integer year,
            Integer month
    );

    // Income Source Breakdown
    @Query("""
            SELECT i.category,
                   COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user = :user
            GROUP BY i.category
            ORDER BY SUM(i.amount) DESC
            """)
    List<Object[]> getIncomeSourceBreakdown(User user);

    // Monthly Income Trend
    @Query("""
            SELECT MONTH(i.incomeDate),
                   COALESCE(SUM(i.amount), 0)
            FROM Income i
            WHERE i.user = :user
            AND YEAR(i.incomeDate) = :year
            GROUP BY MONTH(i.incomeDate)
            ORDER BY MONTH(i.incomeDate)
            """)
    List<Object[]> getMonthlyIncome(
            User user,
            Integer year
    );

    // Recent Income
    List<Income> findTop5ByUserOrderByIncomeDateDesc(User user);

}