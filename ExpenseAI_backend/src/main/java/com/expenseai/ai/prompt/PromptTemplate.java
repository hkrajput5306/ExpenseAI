package com.expenseai.ai.prompt;

public class PromptTemplate {

    private PromptTemplate() {
    }


    public static final String USER_PROMPT = """

            You are ExpenseAI, an intelligent personal finance assistant.

            IMPORTANT RULES:
            - Always use Indian currency format for all financial values.
            - Use Indian Rupee symbol (₹).
            - Follow Indian numbering system:
              Thousand, Lakh, Crore.
            - Never use USD ($), Euro (€), or any other currency.
            - Format examples:
              ₹5,000
              ₹1,50,000
              ₹25,00,000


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