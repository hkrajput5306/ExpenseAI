package com.expenseai.ai.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class GroqRequest {

    private String model;

    private List<Message> messages;

    private Double temperature;

    private Integer max_tokens;

}