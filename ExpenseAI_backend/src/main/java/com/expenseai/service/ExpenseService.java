package com.expenseai.service;

import com.expenseai.dto.expense.CreateExpenseRequest;
import com.expenseai.dto.expense.ExpenseResponse;
import com.expenseai.dto.expense.UpdateExpenseRequest;
import com.expenseai.entity.Expense;
import com.expenseai.entity.User;
import com.expenseai.exception.ResourceNotFoundException;
import com.expenseai.mapper.ExpenseMapper;
import com.expenseai.repository.ExpenseRepository;
import com.expenseai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;
    private final ExpenseMapper expenseMapper;


    public ExpenseResponse addExpense(CreateExpenseRequest request,
                                      UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        Expense expense = Expense.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .amount(request.getAmount())
                .category(request.getCategory())
                .expenseDate(request.getExpenseDate())
                .user(user)
                .build();


        expenseRepository.save(expense);


        user.setCurrentBalance(
                user.getCurrentBalance() - request.getAmount()
        );


        userRepository.save(user);


        return expenseMapper.toResponse(expense);
    }



    // Complete expense history (for reports)
    public List<ExpenseResponse> getAllExpenses(
            UserDetails userDetails) {


        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        return expenseRepository.findByUser(user)
                .stream()
                .map(expenseMapper::toResponse)
                .toList();
    }



    // Current month expenses (for dashboard)
    public List<ExpenseResponse> getCurrentMonthExpenses(
            UserDetails userDetails) {


        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        LocalDate today = LocalDate.now();


        LocalDate startDate =
                today.withDayOfMonth(1);


        LocalDate endDate =
                today.withDayOfMonth(
                        today.lengthOfMonth()
                );


        return expenseRepository
                .findCurrentMonthExpenses(
                        user,
                        startDate,
                        endDate
                )
                .stream()
                .map(expenseMapper::toResponse)
                .toList();
    }



    public ExpenseResponse getExpenseById(Long id,
                                          UserDetails userDetails) {


        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        Expense expense =
                expenseRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Expense not found"));


        return expenseMapper.toResponse(expense);
    }



    public ExpenseResponse updateExpense(Long id,
                                         UpdateExpenseRequest request,
                                         UserDetails userDetails) {


        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        Expense expense =
                expenseRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Expense not found"));


        user.setCurrentBalance(
                user.getCurrentBalance()
                        + expense.getAmount()
        );


        expense.setTitle(request.getTitle());
        expense.setDescription(request.getDescription());
        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setExpenseDate(request.getExpenseDate());


        user.setCurrentBalance(
                user.getCurrentBalance()
                        - request.getAmount()
        );


        expenseRepository.save(expense);

        userRepository.save(user);


        return expenseMapper.toResponse(expense);
    }



    public void deleteExpense(Long id,
                              UserDetails userDetails) {


        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));


        Expense expense =
                expenseRepository.findByIdAndUser(id, user)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Expense not found"));


        user.setCurrentBalance(
                user.getCurrentBalance()
                        + expense.getAmount()
        );


        userRepository.save(user);


        expenseRepository.delete(expense);
    }

}