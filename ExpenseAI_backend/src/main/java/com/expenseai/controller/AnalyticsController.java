package com.expenseai.controller;


import com.expenseai.dto.analytics.AnalyticsResponse;
import com.expenseai.entity.User;
import com.expenseai.service.AnalyticsService;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {


    private final AnalyticsService analyticsService;



    @GetMapping
    public AnalyticsResponse getAnalytics(

            @AuthenticationPrincipal User user

    ){

        return analyticsService.getAnalytics(user);

    }

}