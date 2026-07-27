package com.expenseai.dto.goal;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class GoalResponse {

    private Long id;

    private String title;

    private String description;

    private Double targetAmount;

    private Double savedAmount;

    private Double progressPercentage;

    private LocalDate targetDate;

    private Boolean completed;
}