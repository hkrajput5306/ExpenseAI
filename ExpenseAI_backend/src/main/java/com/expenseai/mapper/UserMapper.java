package com.expenseai.mapper;

import com.expenseai.dto.auth.UserResponse;
import com.expenseai.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserResponse toResponse(User user) {

        if (user == null) {
            return null;
        }

        return UserResponse.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .currentBalance(user.getCurrentBalance())
                .role(user.getRole())
                .build();
    }

}