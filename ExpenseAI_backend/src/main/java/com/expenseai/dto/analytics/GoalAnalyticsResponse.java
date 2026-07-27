package com.expenseai.dto.analytics;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GoalAnalyticsResponse {

    private Integer activeGoals;

    private Integer completedGoals;

    private Double totalTargetAmount;

    private Double totalSavedAmount;

    private Double completionPercentage;
}