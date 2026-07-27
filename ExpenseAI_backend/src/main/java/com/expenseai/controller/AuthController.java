package com.expenseai.controller;

import com.expenseai.dto.auth.AuthResponse;
import com.expenseai.dto.auth.LoginRequest;
import com.expenseai.dto.auth.RegisterRequest;
import com.expenseai.service.AuthService;
import com.expenseai.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(

            @Valid @RequestBody RegisterRequest request) {

        AuthResponse response = authService.register(request);

        return ResponseEntity.ok(

                ApiResponse.<AuthResponse>builder()

                        .success(true)

                        .message("Registration Successful")

                        .data(response)

                        .build()
        );
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(

            @Valid @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(

                ApiResponse.<AuthResponse>builder()

                        .success(true)

                        .message("Login Successful")

                        .data(response)

                        .build()
        );
    }

}