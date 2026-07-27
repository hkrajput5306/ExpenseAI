package com.expenseai.dashboard.controller;

import com.expenseai.dashboard.dto.DashboardResponse;
import com.expenseai.dashboard.service.DashboardService;
import com.expenseai.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public DashboardResponse getDashboard(
            @AuthenticationPrincipal User user
    ) {
        return dashboardService.getDashboard(user);
    }
}