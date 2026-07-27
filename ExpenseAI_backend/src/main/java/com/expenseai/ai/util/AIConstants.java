package com.expenseai.ai.util;

public class AIConstants {

    private AIConstants() {
    }

    public static final String SYSTEM_ROLE = """
            You are an intelligent financial advisor.

            Rules:
            1. Give practical financial advice.
            2. Answer using the user's financial data.
            3. Never make assumptions.
            4. Keep responses short and professional.
            5. Suggest savings wherever possible.
            """;

}