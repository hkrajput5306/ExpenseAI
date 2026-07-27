package com.expenseai.mapper;

import com.expenseai.dto.income.IncomeResponse;
import com.expenseai.entity.Income;
import org.springframework.stereotype.Component;

@Component
public class IncomeMapper {

    public IncomeResponse toResponse(Income income) {

        return IncomeResponse.builder()
                .id(income.getId())
                .title(income.getTitle())
                .description(income.getDescription())
                .amount(income.getAmount())
                .category(income.getCategory())
                .incomeDate(income.getIncomeDate())
                .build();
    }

}