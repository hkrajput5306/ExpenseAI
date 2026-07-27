package com.expenseai.ai.prompt;

public class PromptTemplate {

    private PromptTemplate() {
    }

    public static final String USER_PROMPT = """
            Financial Summary

            Total Income : %s

            Total Expense : %s

            Total Budget : %s

            Total Savings : %s

            Highest Expense Category : %s

            Highest Expense Amount : %s

            Active Goals : %s

            Completed Goals : %s

            User Question :

            %s
            """;

}