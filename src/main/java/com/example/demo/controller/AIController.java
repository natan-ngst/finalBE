package com.example.demo.controller;

import com.example.demo.repository.ProductRepository;
import com.example.demo.service.GeminiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")
public class AIController {

    @Autowired
    private GeminiService geminiService;

    @Autowired
    private ProductRepository productRepository;

    

    @PostMapping("/chat")
    public String chat(@RequestBody String question) {

        var products = productRepository.findAll();

        StringBuilder data = new StringBuilder();
        for (var p : products) {
            data.append("Nama: ").append(p.getName())
                .append(", Stock: ").append(p.getStock())
                .append("\n");
        }

        String prompt = """
Kamu adalah AI inventory analyst.

Data produk:
%s

Tugas kamu:
1. Sebutkan produk dengan stok paling sedikit
2. Rekomendasikan produk yang harus direstock (stok < 50)
3. Berikan alasan singkat

Jawab dengan rapi dan jelas.
""".formatted(data.toString());

        return geminiService.ask(prompt);
    }
}