package com.expenseai.ai.service;


import com.expenseai.ai.dto.*;
import com.expenseai.entity.User;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;


@Service
@RequiredArgsConstructor
public class AIService {


    private final WebClient webClient;

    private final FinancialAnalysisService financialAnalysisService;

    private final PromptBuilderService promptBuilderService;



    @Value("${groq.model}")
    private String model;




    public AIResponse askQuestion(
            User user,
            AIRequest request
    ) {


        try {


            FinancialSummary summary =
                    financialAnalysisService.generateSummary(user);



            String prompt =
                    promptBuilderService.buildPrompt(
                            summary,
                            request.getQuestion()
                    );




            GroqRequest groqRequest =
                    GroqRequest.builder()

                            .model(model)

                            .messages(
                                    List.of(
                                            new Message(
                                                    "user",
                                                    prompt
                                            )
                                    )
                            )

                            .temperature(0.7)

                            .max_tokens(1024)

                            .build();





            GroqResponse response =
                    webClient

                            .post()

                            .uri("/chat/completions")

                            .bodyValue(groqRequest)

                            .retrieve()


                            .onStatus(

                                    status -> status.isError(),

                                    clientResponse ->

                                            clientResponse
                                                    .bodyToMono(String.class)

                                                    .map(error ->

                                                            new RuntimeException(
                                                                    "Groq API Error : "
                                                                            + error
                                                            )

                                                    )

                            )


                            .bodyToMono(GroqResponse.class)

                            .block();







            if(response == null) {

                return new AIResponse(
                        "Sorry, I could not generate a response."
                );

            }





            if(response.getChoices() == null
                    || response.getChoices().isEmpty()) {


                return new AIResponse(
                        "Sorry, no response generated."
                );

            }






            String answer =
                    response
                            .getChoices()
                            .get(0)
                            .getMessage()
                            .getContent();





            return new AIResponse(answer);




        }
        catch(Exception e) {


            e.printStackTrace();


            return new AIResponse(

                    "AI service error: "
                            + e.getMessage()

            );

        }


    }

}