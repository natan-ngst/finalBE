package com.example.demo.service;

import com.example.demo.dto.AuthRequest;
import com.example.demo.entity.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtService jwtService;

    public String register(AuthRequest req) {
        User user = new User();
        user.setUsername(req.username);
        user.setPassword(req.password);

        userRepository.save(user);

        return "Register success";
    }

    public String login(AuthRequest req) {
        User user = userRepository.findByUsername(req.username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(req.password)) {
            throw new RuntimeException("Wrong password");
        }

        return jwtService.generateToken(user.getUsername());
    }
}