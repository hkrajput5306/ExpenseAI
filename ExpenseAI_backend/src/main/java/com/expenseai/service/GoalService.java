package com.expenseai.service;

import com.expenseai.dto.goal.AddMoneyRequest;
import com.expenseai.dto.goal.CreateGoalRequest;
import com.expenseai.dto.goal.GoalResponse;
import com.expenseai.dto.goal.UpdateGoalRequest;
import com.expenseai.entity.Goal;
import com.expenseai.entity.User;
import com.expenseai.exception.ResourceNotFoundException;
import com.expenseai.mapper.GoalMapper;
import com.expenseai.repository.GoalRepository;
import com.expenseai.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GoalService {

    private final GoalRepository goalRepository;
    private final UserRepository userRepository;
    private final GoalMapper goalMapper;

    public GoalResponse createGoal(CreateGoalRequest request,
                                   UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Goal goal = Goal.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .targetAmount(request.getTargetAmount())
                .savedAmount(0.0)
                .targetDate(request.getTargetDate())
                .completed(false)
                .user(user)
                .build();

        goalRepository.save(goal);

        return goalMapper.toResponse(goal);
    }

    public List<GoalResponse> getAllGoals(UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        return goalRepository.findByUser(user)
                .stream()
                .map(goalMapper::toResponse)
                .toList();
    }

    public GoalResponse getGoal(Long id,
                                UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Goal goal = goalRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found"));

        return goalMapper.toResponse(goal);
    }


    public GoalResponse updateGoal(Long id,
                                   UpdateGoalRequest request,
                                   UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Goal goal = goalRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found"));

        goal.setTitle(request.getTitle());
        goal.setDescription(request.getDescription());
        goal.setTargetAmount(request.getTargetAmount());
        goal.setTargetDate(request.getTargetDate());

        if (request.getSavedAmount() != null) {
            goal.setSavedAmount(request.getSavedAmount());
        }

        if (goal.getSavedAmount() >= goal.getTargetAmount()) {
            goal.setCompleted(true);
        } else {
            goal.setCompleted(false);
        }

        goalRepository.save(goal);

        return goalMapper.toResponse(goal);
    }

    public void deleteGoal(Long id,
                           UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Goal goal = goalRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found"));

        goalRepository.delete(goal);
    }

    public GoalResponse addMoney(Long id,
                                 AddMoneyRequest request,
                                 UserDetails userDetails) {

        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Goal goal = goalRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new ResourceNotFoundException("Goal not found"));

        goal.setSavedAmount(goal.getSavedAmount() + request.getAmount());

        if (goal.getSavedAmount() >= goal.getTargetAmount()) {
            goal.setSavedAmount(goal.getTargetAmount());
            goal.setCompleted(true);
        } else {
            goal.setCompleted(false);
        }

        goalRepository.save(goal);

        return goalMapper.toResponse(goal);
    }

}