package pl.backend.backend.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import pl.backend.backend.model.User;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class UserService {

    // ✅ dwa indeksy
    private final Map<String, User> usersByUsername = new ConcurrentHashMap<>();
    private final Map<String, User> usersByEmail = new ConcurrentHashMap<>();

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public void register(String username, String email, String password) {

        if (username == null || username.isBlank())
            throw new IllegalArgumentException("Login jest wymagany");

        if (email == null || email.isBlank())
            throw new IllegalArgumentException("Email jest wymagany");

        if (password == null || password.length() < 4)
            throw new IllegalArgumentException("Hasło musi mieć min. 4 znaki");

        // 🔒 BLOKADA LOGINU
        if (usersByUsername.containsKey(username)) {
            throw new IllegalArgumentException("Użytkownik o takim loginie już istnieje");
        }

        // 🔒 BLOKADA EMAILA
        if (usersByEmail.containsKey(email)) {
            throw new IllegalArgumentException("Użytkownik o takim adresie email już istnieje");
        }

        String hash = encoder.encode(password);
        User user = new User(username, email, hash);

        usersByUsername.put(username, user);
        usersByEmail.put(email, user);
    }

    public boolean login(String username, String password) {
        User user = usersByUsername.get(username);
        return user != null && encoder.matches(password, user.getPasswordHash());
    }

    public User findByUsername(String username) {
        return usersByUsername.get(username);
    }
}
