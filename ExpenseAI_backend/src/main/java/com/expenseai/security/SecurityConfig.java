package com.expenseai.security;

import lombok.RequiredArgsConstructor;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpStatus;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;

import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;

import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.core.userdetails.UserDetailsService;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;

import java.util.List;


@Configuration
@RequiredArgsConstructor
public class SecurityConfig {


    private final JwtFilter jwtFilter;

    private final UserDetailsService userDetailsService;



    @Bean
    public PasswordEncoder passwordEncoder(){

        return new BCryptPasswordEncoder();

    }



    @Bean
    public AuthenticationProvider authenticationProvider(){

        DaoAuthenticationProvider provider =
                new DaoAuthenticationProvider();


        provider.setUserDetailsService(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder());


        return provider;

    }



    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration
    ) throws Exception {


        return configuration.getAuthenticationManager();

    }



    @Bean
    public AuthenticationEntryPoint authenticationEntryPoint(){


        return (request, response, authException) -> {


            response.setStatus(
                    HttpStatus.UNAUTHORIZED.value()
            );


            response.setContentType(
                    "application/json"
            );


            response.getWriter().write(
                    """
                    {
                        "success": false,
                        "message": "Invalid email or password"
                    }
                    """
            );


        };

    }




    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {


        http

                .csrf(csrf -> csrf.disable())


                .cors(cors -> cors.configurationSource(request -> {


                    CorsConfiguration configuration =
                            new CorsConfiguration();


                    configuration.setAllowedOrigins(
                            List.of("*")
                    );


                    configuration.setAllowedMethods(
                            List.of(
                                    "GET",
                                    "POST",
                                    "PUT",
                                    "DELETE",
                                    "PATCH",
                                    "OPTIONS"
                            )
                    );


                    configuration.setAllowedHeaders(
                            List.of("*")
                    );


                    return configuration;


                }))


                .sessionManagement(session ->

                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )

                )


                .authenticationProvider(
                        authenticationProvider()
                )


                .authorizeHttpRequests(auth -> auth


                        .requestMatchers(
                                "/api/auth/**",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**"
                        )

                        .permitAll()


                        .anyRequest()

                        .authenticated()

                )


                .exceptionHandling(exception ->

                        exception.authenticationEntryPoint(
                                authenticationEntryPoint()
                        )

                )


                .addFilterBefore(
                        jwtFilter,
                        UsernamePasswordAuthenticationFilter.class
                );



        return http.build();

    }

}