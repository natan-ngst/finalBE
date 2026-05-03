package com.example.demo.controller;

import com.example.demo.dto.TransactionRequest;
import com.example.demo.entity.Transaction;
import com.example.demo.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {

   @Autowired
    private TransactionService transactionService;



    @PostMapping
    public Transaction create(@RequestBody TransactionRequest request) {
        return transactionService.create(request);
    }

    @GetMapping
    public List<Transaction> getAll() {
        return transactionService.getAll();
    }
}