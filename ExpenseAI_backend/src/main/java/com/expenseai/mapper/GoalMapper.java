package com.expenseai.mapper;

import com.expenseai.dto.goal.GoalResponse;
import com.expenseai.entity.Goal;
import org.springframework.stereotype.Component;

@Component
public class GoalMapper {

    public GoalResponse toResponse(Goal goal) {

        double progress = 0.0;

        if (goal.getTargetAmount() != null && goal.getTargetAmount() > 0) {
            progress = (goal.getSavedAmount() / goal.getTargetAmount()) * 100;
        }

        return GoalResponse.builder()
                .id(goal.getId())
                .title(goal.getTitle())
                .description(goal.getDescription())
                .targetAmount(goal.getTargetAmount())
                .savedAmount(goal.getSavedAmount())
                .progressPercentage(progress)
                .targetDate(goal.getTargetDate())
                .completed(goal.getCompleted())
                .build();
    }
}