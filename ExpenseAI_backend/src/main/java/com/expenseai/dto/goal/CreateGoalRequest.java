package com.expenseai.dto.goal;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateGoalRequest {

    @NotBlank
    private String title;

    private String description;

    @NotNull
    private Double targetAmount;

    @Future
    private LocalDate targetDate;
}