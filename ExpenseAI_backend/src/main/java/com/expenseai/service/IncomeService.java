package com.expenseai.service;

import com.expenseai.dto.income.CreateIncomeRequest;
import com.expenseai.dto.income.IncomeResponse;
import com.expenseai.dto.income.UpdateIncomeRequest;
import com.expenseai.entity.Income;
import com.expenseai.entity.User;
import com.expenseai.exception.ResourceNotFoundException;
import com.expenseai.mapper.IncomeMapper;
import com.expenseai.repository.IncomeRepository;
import com.expenseai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepository incomeRepository;
    private final UserRepository userRepository;
    private final IncomeMapper incomeMapper;

    public IncomeResponse addIncome(CreateIncomeRequest request,
                                    UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Income income = Income.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .amount(request.getAmount())
                .category(request.getCategory())
                .incomeDate(request.getIncomeDate())
                .user(user)
                .build();

        incomeRepository.save(income);

        user.setCurrentBalance(user.getCurrentBalance() + request.getAmount());
        userRepository.save(user);

        return incomeMapper.toResponse(income);
    }

    public List<IncomeResponse> getAllIncome(UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return incomeRepository.findByUser(user)
                .stream()
                .map(incomeMapper::toResponse)
                .toList();
    }

    public IncomeResponse getIncomeById(Long id,
                                        UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Income income = incomeRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Income not found"));

        return incomeMapper.toResponse(income);
    }

    public IncomeResponse updateIncome(Long id,
                                       UpdateIncomeRequest request,
                                       UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Income income = incomeRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Income not found"));

        // Remove old amount from balance
        user.setCurrentBalance(user.getCurrentBalance() - income.getAmount());

        // Update income details
        income.setTitle(request.getTitle());
        income.setDescription(request.getDescription());
        income.setAmount(request.getAmount());
        income.setCategory(request.getCategory());
        income.setIncomeDate(request.getIncomeDate());

        // Add new amount to balance
        user.setCurrentBalance(user.getCurrentBalance() + request.getAmount());

        incomeRepository.save(income);
        userRepository.save(user);

        return incomeMapper.toResponse(income);
    }

    public void deleteIncome(Long id,
                             UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Income income = incomeRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Income not found"));

        // Update balance
        user.setCurrentBalance(user.getCurrentBalance() - income.getAmount());

        userRepository.save(user);
        incomeRepository.delete(income);
    }
}