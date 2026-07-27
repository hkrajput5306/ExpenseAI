package com.expenseai.repository;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import com.expenseai.entity.Income;
import com.expenseai.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface IncomeRepository extends JpaRepository<Income, Long> {

    // For IncomeService
    List<Income> findByUser(User user);

    // For pagination (keep if you need it)
    Page<Income> findByUser(User user, Pageable pageable);

    Optional<Income> findByIdAndUser(Long id, User user);

    @Query("""
       SELECT COALESCE(SUM(i.amount), 0)
       FROM Income i
       WHERE i.user = :user
       AND i.incomeDate BETWEEN :startDate AND :endDate
       """)
    Double sumAmountByUserAndIncomeDateBetween(
            @Param("user") User user,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}