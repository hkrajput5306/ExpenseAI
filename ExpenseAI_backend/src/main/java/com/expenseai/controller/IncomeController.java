package com.expenseai.controller;

import com.expenseai.dto.income.CreateIncomeRequest;
import com.expenseai.dto.income.IncomeResponse;
import com.expenseai.dto.income.UpdateIncomeRequest;
import com.expenseai.service.IncomeService;
import com.expenseai.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/income")
@RequiredArgsConstructor
public class IncomeController {

    private final IncomeService incomeService;

    @PostMapping
    public ResponseEntity<ApiResponse<IncomeResponse>> addIncome(
            @Valid @RequestBody CreateIncomeRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        IncomeResponse response = incomeService.addIncome(request, userDetails);

        return ResponseEntity.ok(
                ApiResponse.<IncomeResponse>builder()
                        .success(true)
                        .message("Income added successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<IncomeResponse>>> getAllIncome(
            @AuthenticationPrincipal UserDetails userDetails) {

        List<IncomeResponse> response =
                incomeService.getAllIncome(userDetails);

        return ResponseEntity.ok(
                ApiResponse.<List<IncomeResponse>>builder()
                        .success(true)
                        .message("Income fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<IncomeResponse>> getIncomeById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        IncomeResponse response =
                incomeService.getIncomeById(id, userDetails);

        return ResponseEntity.ok(
                ApiResponse.<IncomeResponse>builder()
                        .success(true)
                        .message("Income fetched successfully.")
                        .data(response)
                        .build()
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<IncomeResponse>> updateIncome(
            @PathVariable Long id,
            @Valid @RequestBody UpdateIncomeRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {

        IncomeResponse response =
                incomeService.updateIncome(id, request, userDetails);

        return ResponseEntity.ok(
                ApiResponse.<IncomeResponse>builder()
                        .success(true)
                        .message("Income updated successfully.")
                        .data(response)
                        .build()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteIncome(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {

        incomeService.deleteIncome(id, userDetails);

        return ResponseEntity.ok(
                ApiResponse.<Void>builder()
                        .success(true)
                        .message("Income deleted successfully.")
                        .data(null)
                        .build()
        );
    }
}