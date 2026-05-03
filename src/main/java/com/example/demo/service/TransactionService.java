package com.example.demo.service;

import com.example.demo.dto.TransactionRequest;
import com.example.demo.entity.Product;
import com.example.demo.entity.Transaction;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private ProductRepository productRepository;

    public Transaction create(TransactionRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Transaction transaction = new Transaction();

        if (request.getType().equalsIgnoreCase("OUT")) {

            if (product.getStock() < request.getQuantity()) {
                throw new RuntimeException("Stock not enough");
            }

            product.setStock(product.getStock() - request.getQuantity());

        } else if (request.getType().equalsIgnoreCase("IN")) {

            product.setStock(product.getStock() + request.getQuantity());

        } else {
            throw new RuntimeException("Invalid transaction type");
        }

        productRepository.save(product);

        transaction.setProduct(product);
        transaction.setQuantity(request.getQuantity());
        transaction.setType(request.getType());

        if (request.getDate() != null && !request.getDate().isEmpty()) {
            transaction.setDate(LocalDate.parse(request.getDate()));
        } else {
            transaction.setDate(LocalDate.now());
        }

        return transactionRepository.save(transaction);
    }

    // 🔥 TAMBAHKAN INI
    public List<Transaction> getAll() {
        return transactionRepository.findAll();
    }
}