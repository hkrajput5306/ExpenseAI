package com.expenseai.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AIRequest {

    @NotBlank(message = "Question cannot be empty")
    private String question;

}