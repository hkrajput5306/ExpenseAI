package com.expenseai.controller;

import com.expenseai.dto.goal.AddMoneyRequest;
import com.expenseai.dto.goal.CreateGoalRequest;
import com.expenseai.dto.goal.GoalResponse;
import com.expenseai.dto.goal.UpdateGoalRequest;
import com.expenseai.service.GoalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/goals")
@RequiredArgsConstructor
public class GoalController {

    private final GoalService goalService;

    @PostMapping
    public GoalResponse createGoal(
            @Valid @RequestBody CreateGoalRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return goalService.createGoal(request, userDetails);
    }

    @GetMapping
    public List<GoalResponse> getAllGoals(
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return goalService.getAllGoals(userDetails);
    }

    @GetMapping("/{id}")
    public GoalResponse getGoal(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return goalService.getGoal(id, userDetails);
    }

    @PutMapping("/{id}")
    public GoalResponse updateGoal(
            @PathVariable Long id,
            @Valid @RequestBody UpdateGoalRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return goalService.updateGoal(id, request, userDetails);
    }

    @DeleteMapping("/{id}")
    public void deleteGoal(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        goalService.deleteGoal(id, userDetails);
    }

    @PatchMapping("/{id}/add-money")
    public GoalResponse addMoney(
            @PathVariable Long id,
            @Valid @RequestBody AddMoneyRequest request,
            @AuthenticationPrincipal UserDetails userDetails
    ) {
        return goalService.addMoney(id, request, userDetails);
    }
}

