package com.expenseai.ai.dto;

import lombok.Data;

import java.util.List;

@Data
public class GroqResponse {

    private String id;

    private String object;

    private Long created;

    private String model;

    private List<Choice> choices;

    private Usage usage;

}