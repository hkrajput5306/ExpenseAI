package com.expenseai.ai.service;

import com.expenseai.ai.dto.FinancialSummary;
import com.expenseai.ai.prompt.PromptTemplate;
import com.expenseai.ai.util.AIConstants;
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

        return AIConstants.SYSTEM_ROLE + "\n\n" + userPrompt;
    }

}