package pl.backend.backend.controller;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pl.backend.backend.model.dto.LoginRequest;
import pl.backend.backend.model.dto.RegisterRequest;
import pl.backend.backend.service.UserService;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        try {
            userService.register(req.username, req.email, req.password);
            return ResponseEntity.ok(Map.of("message", "Zarejestrowano pomyślnie"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req, HttpSession session) {
        if (!userService.login(req.username, req.password)) {
            return ResponseEntity.status(401).body(Map.of("error", "Błędne dane"));
        }
        session.setAttribute("username", req.username); // <<< KLUCZ: username
        return ResponseEntity.ok(Map.of("username", req.username));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("message", "Wylogowano"));
    }


    @GetMapping("/me")
    public ResponseEntity<?> me(HttpSession session) {
        Object username = session.getAttribute("username");
        if (username == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Brak sesji"));
        }

        var user = userService.findByUsername(username.toString());

        return ResponseEntity.ok(Map.of(
                "username", user.getUsername(),
                "email", user.getEmail()
        ));
    }


    @GetMapping("/secure")
    public ResponseEntity<?> secure(HttpSession session) {
        Object username = session.getAttribute("username"); // <<< ten sam klucz
        if (username == null) {
            return ResponseEntity.status(401).body(Map.of("error", "Zaloguj się"));
        }
        return ResponseEntity.ok(Map.of("message", "Strona po zalogowaniu", "username", username));
    }

}
