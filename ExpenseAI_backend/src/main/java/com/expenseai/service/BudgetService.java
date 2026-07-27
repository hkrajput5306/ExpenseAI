package com.expenseai.service;

import com.expenseai.dto.budget.*;
import com.expenseai.entity.Budget;
import com.expenseai.entity.User;
import com.expenseai.exception.ResourceNotFoundException;
import com.expenseai.mapper.BudgetMapper;
import com.expenseai.repository.BudgetRepository;
import com.expenseai.repository.ExpenseRepository;
import com.expenseai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;
    private final BudgetMapper budgetMapper;

    public BudgetResponse createBudget(
            CreateBudgetRequest request,
            UserDetails userDetails){

        User user=userRepository.findByEmail(
                        userDetails.getUsername())
                .orElseThrow(()->
                        new ResourceNotFoundException("User not found"));

        if(budgetRepository.findByUserAndMonthAndYear(
                user,
                request.getMonth(),
                request.getYear()).isPresent()){

            throw new RuntimeException("Budget already exists");
        }

        Budget budget=Budget.builder()
                .month(request.getMonth())
                .year(request.getYear())
                .budgetAmount(request.getBudgetAmount())
                .user(user)
                .build();

        budgetRepository.save(budget);

        Double totalExpense=
                expenseRepository.getTotalExpenseByMonth(
                        user,
                        request.getYear(),
                        request.getMonth());

        return budgetMapper.toResponse(
                budget,
                totalExpense);

    }

    public BudgetResponse getCurrentBudget(
            UserDetails userDetails){

        User user=userRepository.findByEmail(
                        userDetails.getUsername())
                .orElseThrow(()->
                        new ResourceNotFoundException("User not found"));

        LocalDate now=LocalDate.now();

        Budget budget=budgetRepository
                .findByUserAndMonthAndYear(
                        user,
                        now.getMonthValue(),
                        now.getYear())
                .orElseThrow(()->
                        new ResourceNotFoundException("Budget not found"));

        Double totalExpense=
                expenseRepository.getTotalExpenseByMonth(
                        user,
                        now.getYear(),
                        now.getMonthValue());

        return budgetMapper.toResponse(
                budget,
                totalExpense);

    }

    public BudgetResponse getBudget(
            Integer year,
            Integer month,
            UserDetails userDetails){

        User user=userRepository.findByEmail(
                        userDetails.getUsername())
                .orElseThrow(()->
                        new ResourceNotFoundException("User not found"));

        Budget budget=budgetRepository
                .findByUserAndMonthAndYear(
                        user,
                        month,
                        year)
                .orElseThrow(()->
                        new ResourceNotFoundException("Budget not found"));

        Double totalExpense=
                expenseRepository.getTotalExpenseByMonth(
                        user,
                        year,
                        month);

        return budgetMapper.toResponse(
                budget,
                totalExpense);

    }

    public BudgetResponse updateBudget(
            Long id,
            UpdateBudgetRequest request,
            UserDetails userDetails){

        User user=userRepository.findByEmail(
                        userDetails.getUsername())
                .orElseThrow(()->
                        new ResourceNotFoundException("User not found"));

        Budget budget=budgetRepository.findById(id)
                .orElseThrow(()->
                        new ResourceNotFoundException("Budget not found"));

        if(!budget.getUser().getId().equals(user.getId())){
            throw new RuntimeException("Unauthorized");
        }

        budget.setBudgetAmount(request.getBudgetAmount());

        budgetRepository.save(budget);

        Double totalExpense=
                expenseRepository.getTotalExpenseByMonth(
                        user,
                        budget.getYear(),
                        budget.getMonth());

        return budgetMapper.toResponse(
                budget,
                totalExpense);

    }

}