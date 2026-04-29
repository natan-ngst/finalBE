package com.example.demo.service;

import com.example.demo.entity.Product;
import com.example.demo.entity.Transaction;
import com.example.demo.repository.ProductRepository;
import com.example.demo.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private ProductRepository productRepository;

    public Transaction create(Transaction transaction) {
        System.out.println("TYPE MASUK: " + transaction.getType());

        Product product = productRepository.findById(transaction.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // VALIDASI STOCK
        if (transaction.getType().equalsIgnoreCase("OUT")) {

    if (product.getStock() < transaction.getQuantity()) {
        throw new RuntimeException("Stock not enough");
    }

    product.setStock(product.getStock() - transaction.getQuantity());

} else if (transaction.getType().equalsIgnoreCase("IN")) {

    product.setStock(product.getStock() + transaction.getQuantity());

} else {
    throw new RuntimeException("Invalid transaction type");
}

        productRepository.save(product);

        return transactionRepository.save(transaction);
    }

    public List<Transaction> getAll() {
        return transactionRepository.findAll();
    }
}