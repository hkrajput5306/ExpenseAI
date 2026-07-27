package com.expenseai.ai.controller;

import com.expenseai.ai.dto.AIRequest;
import com.expenseai.ai.dto.AIResponse;
import com.expenseai.ai.service.AIService;
import com.expenseai.entity.User;
import com.expenseai.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AIController {

    private final AIService aiService;
    private final UserRepository userRepository;

    @PostMapping("/chat")
    public ResponseEntity<AIResponse> chat(
            @Valid @RequestBody AIRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        AIResponse response = aiService.askQuestion(user, request);

        return ResponseEntity.ok(response);
    }
}