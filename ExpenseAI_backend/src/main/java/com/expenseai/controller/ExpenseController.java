package com.expenseai.controller;

import com.expenseai.dto.expense.CreateExpenseRequest;
import com.expenseai.dto.expense.ExpenseResponse;
import com.expenseai.dto.expense.UpdateExpenseRequest;
import com.expenseai.service.ExpenseService;
import com.expenseai.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {

    private final ExpenseService expenseService;


    @PostMapping
    public ResponseEntity<ApiResponse<ExpenseResponse>> addExpense(
            @Valid @RequestBody CreateExpenseRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {


        ExpenseResponse response =
                expenseService.addExpense(request, userDetails);


        return ResponseEntity.ok(
                ApiResponse.<ExpenseResponse>builder()
                        .success(true)
                        .message("Expense added successfully.")
                        .data(response)
                        .build()
        );
    }



    // Complete expense history
    // Used for reports and analytics
    @GetMapping
    public ResponseEntity<ApiResponse<List<ExpenseResponse>>> getAllExpenses(
            @AuthenticationPrincipal UserDetails userDetails) {


        List<ExpenseResponse> response =
                expenseService.getAllExpenses(userDetails);


        return ResponseEntity.ok(
                ApiResponse.<List<ExpenseResponse>>builder()
                        .success(true)
                        .message("Expenses fetched successfully.")
                        .data(response)
                        .build()
        );
    }



    // Current month expenses
    // Used for dashboard
    @GetMapping("/current-month")
    public ResponseEntity<ApiResponse<List<ExpenseResponse>>> getCurrentMonthExpenses(
            @AuthenticationPrincipal UserDetails userDetails) {


        List<ExpenseResponse> response =
                expenseService.getCurrentMonthExpenses(userDetails);


        return ResponseEntity.ok(
                ApiResponse.<List<ExpenseResponse>>builder()
                        .success(true)
                        .message("Current month expenses fetched successfully.")
                        .data(response)
                        .build()
        );
    }



    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ExpenseResponse>> getExpenseById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {


        ExpenseResponse response =
                expenseService.getExpenseById(id, userDetails);


        return ResponseEntity.ok(
                ApiResponse.<ExpenseResponse>builder()
                        .success(true)
                        .message("Expense fetched successfully.")
                        .data(response)
                        .build()
        );
    }



    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ExpenseResponse>> updateExpense(
            @PathVariable Long id,
            @Valid @RequestBody UpdateExpenseRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {


        ExpenseResponse response =
                expenseService.updateExpense(id, request, userDetails);


        return ResponseEntity.ok(
                ApiResponse.<ExpenseResponse>builder()
                        .success(true)
                        .message("Expense updated successfully.")
                        .data(response)
                        .build()
        );
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteExpense(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {


        expenseService.deleteExpense(id, userDetails);


        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Expense deleted successfully.")
                        .data(null)
                        .build()
        );
    }

}