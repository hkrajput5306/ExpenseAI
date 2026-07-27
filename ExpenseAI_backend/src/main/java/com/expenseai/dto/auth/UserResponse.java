package com.expenseai.dto.auth;

import com.expenseai.enums.Role;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserResponse {

    private Long id;

    private String fullName;

    private String email;

    private Double currentBalance;

    private Role role;

}