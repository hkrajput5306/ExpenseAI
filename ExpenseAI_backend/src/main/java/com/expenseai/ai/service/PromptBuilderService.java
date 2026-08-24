package com.expenseai.ai.service;

import com.expenseai.ai.dto.FinancialSummary;
import com.expenseai.ai.prompt.PromptTemplate;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PromptBuilderService {

    public String buildPrompt(FinancialSummary summary, String question) {

        String userPrompt = String.format(
                PromptTemplate.USER_PROMPT,

                summary.getTotalIncome(),
                summary.getTotalExpense(),
                summary.getTotalBudget(),
                summary.getTotalSavings(),
                summary.getHighestExpenseCategory(),
                summary.getHighestExpenseAmount(),
                summary.getActiveGoals(),
                summary.getCompletedGoals(),
                question
        );

        String responseInstructions = """

                IMPORTANT RESPONSE FORMAT:
                Answer the user's question in ONE short, simple paragraph only.

                Do NOT use:
                - headings
                - bullet points
                - numbered lists
                - tables
                - checklists
                - multiple sections
                - markdown formatting

                Write like a normal human conversation. Keep the answer between 50 and 100 words. Give only the most relevant information needed to answer the user's question. Do not provide detailed analysis, long explanations, multiple recommendations, or unnecessary calculations unless the user specifically asks for them.

                The final response must be a single paragraph with no line breaks.
                """;

        return userPrompt + responseInstructions;
    }
}