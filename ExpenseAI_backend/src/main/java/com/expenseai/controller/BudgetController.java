package com.expenseai.controller;

import com.expenseai.dto.budget.*;
import com.expenseai.service.BudgetService;
import com.expenseai.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/budgets")
@RequiredArgsConstructor
public class BudgetController {

    private final BudgetService budgetService;

    @PostMapping
    public ResponseEntity<ApiResponse<BudgetResponse>> createBudget(
            @Valid @RequestBody CreateBudgetRequest request,
            @AuthenticationPrincipal UserDetails userDetails){

        return ResponseEntity.ok(
                ApiResponse.<BudgetResponse>builder()
                        .success(true)
                        .message("Budget created successfully.")
                        .data(
                                budgetService.createBudget(
                                        request,
                                        userDetails))
                        .build());
    }

    @GetMapping("/current")
    public ResponseEntity<ApiResponse<BudgetResponse>> currentBudget(
            @AuthenticationPrincipal UserDetails userDetails){

        return ResponseEntity.ok(
                ApiResponse.<BudgetResponse>builder()
                        .success(true)
                        .message("Current Budget")
                        .data(
                                budgetService.getCurrentBudget(
                                        userDetails))
                        .build());
    }

    @GetMapping("/{year}/{month}")
    public ResponseEntity<ApiResponse<BudgetResponse>> budget(
            @PathVariable Integer year,
            @PathVariable Integer month,
            @AuthenticationPrincipal UserDetails userDetails){

        return ResponseEntity.ok(
                ApiResponse.<BudgetResponse>builder()
                        .success(true)
                        .message("Budget fetched successfully.")
                        .data(
                                budgetService.getBudget(
                                        year,
                                        month,
                                        userDetails))
                        .build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<BudgetResponse>> updateBudget(
            @PathVariable Long id,
            @Valid @RequestBody UpdateBudgetRequest request,
            @AuthenticationPrincipal UserDetails userDetails){

        return ResponseEntity.ok(
                ApiResponse.<BudgetResponse>builder()
                        .success(true)
                        .message("Budget updated successfully.")
                        .data(
                                budgetService.updateBudget(
                                        id,
                                        request,
                                        userDetails))
                        .build());
    }

}