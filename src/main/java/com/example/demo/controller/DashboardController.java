package com.example.demo.controller;

import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public Map<String, Object> getDashboard() {

        var products = productRepository.findAll();

        int totalProduct = products.size();
        int totalStock = products.stream().mapToInt(p -> p.getStock()).sum();
        long lowStock = products.stream().filter(p -> p.getStock() < 20).count();

        List<Map<String, Object>> chart = new ArrayList<>();
        for (var p : products) {
            Map<String, Object> item = new HashMap<>();
            item.put("name", p.getName());
            item.put("stock", p.getStock());
            chart.add(item);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("totalProduct", totalProduct);
        result.put("totalStock", totalStock);
        result.put("lowStock", lowStock);
        result.put("chart", chart);

        return result;
    }
}