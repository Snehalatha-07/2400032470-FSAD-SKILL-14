package com.auth.controller;

import com.auth.model.User;
import com.auth.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AuthService authService;

    // POST /api/auth/register
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@Valid @RequestBody User user) {
        try {
            User saved = authService.register(user);
            Map<String, Object> resp = new HashMap<>();
            resp.put("message", "Registration successful!");
            resp.put("userId", saved.getId());
            resp.put("username", saved.getUsername());
            return ResponseEntity.ok(resp);
        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    // POST /api/auth/login
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> credentials) {
        try {
            String username = credentials.get("username");
            String password = credentials.get("password");
            User user = authService.login(username, password);
            Map<String, Object> resp = new HashMap<>();
            resp.put("message", "Login successful!");
            resp.put("userId", user.getId());
            resp.put("username", user.getUsername());
            return ResponseEntity.ok(resp);
        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(401).body(error);
        }
    }

    // GET /api/auth/profile/{userId}
    @GetMapping("/profile/{userId}")
    public ResponseEntity<Object> getProfile(@PathVariable Long userId) {
        try {
            User user = authService.getProfile(userId);
            // Don't expose password in response
            Map<String, Object> resp = new HashMap<>();
            resp.put("id", user.getId());
            resp.put("username", user.getUsername());
            resp.put("email", user.getEmail());
            resp.put("fullName", user.getFullName());
            resp.put("createdAt", user.getCreatedAt());
            return ResponseEntity.ok(resp);
        } catch (RuntimeException e) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.status(404).body(error);
        }
    }
}
