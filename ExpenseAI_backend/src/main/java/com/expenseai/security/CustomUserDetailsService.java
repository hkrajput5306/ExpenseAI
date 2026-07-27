package com.expenseai.security;

import com.expenseai.entity.User;
import com.expenseai.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {


    private final UserRepository repository;



    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {


        return repository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found"
                        )
                );

    }

}