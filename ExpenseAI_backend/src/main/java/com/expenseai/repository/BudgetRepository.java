package com.expenseai.repository;

import com.expenseai.entity.Budget;
import com.expenseai.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    Optional<Budget> findByUserAndMonthAndYear(
            User user,
            Integer month,
            Integer year
    );

    List<Budget> findByUser(User user);

}