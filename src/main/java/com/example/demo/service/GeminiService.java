package com.example.demo.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import org.json.JSONObject;
import org.json.JSONArray;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final String URL =
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=";

    public String ask(String prompt) {

    System.out.println("=== GEMINI DEBUG ===");
    System.out.println("API KEY: " + apiKey);
    System.out.println("FULL URL: " + URL + apiKey);

    RestTemplate restTemplate = new RestTemplate();

    

    String body = """
    {
      "contents": [{
        "parts": [{
          "text": "%s"
        }]
      }]
    }
    """.formatted(prompt);

    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_JSON);

    HttpEntity<String> entity = new HttpEntity<>(body, headers);

    try {
        ResponseEntity<String> response =
                restTemplate.exchange(URL + apiKey, HttpMethod.POST, entity, String.class);

        String res = response.getBody();

if (res == null || res.isEmpty()) {
    return "AI Error: Empty response from Gemini";
}

System.out.println("RESPONSE: " + res);

JSONObject json = new JSONObject(res);

if (!json.has("candidates")) {
    return "AI Error (no candidates): " + res;
}

        JSONArray candidates = json.getJSONArray("candidates");

        return candidates
                .getJSONObject(0)
                .getJSONObject("content")
                .getJSONArray("parts")
                .getJSONObject(0)
                .getString("text");

    } catch (HttpClientErrorException e) {
        System.out.println("HTTP ERROR BODY: " + e.getResponseBodyAsString());
        return "AI HTTP Error: " + e.getResponseBodyAsString();

    } catch (Exception e) {
        e.printStackTrace();
        return "AI Service Error: " + e.getMessage();
    }
}
}