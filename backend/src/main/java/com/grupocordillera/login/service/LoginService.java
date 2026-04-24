package com.grupocordillera.login.service;

import com.grupocordillera.login.model.LoginModel;
import com.grupocordillera.login.repository.LoginRepository;
import org.springframework.stereotype.Service;

@Service
public class LoginService {

    private final LoginRepository repo;

    public LoginService(LoginRepository repo) {
        this.repo = repo;
    }

    // =========================
    // REGISTRO
    // =========================
    public LoginModel register(LoginModel user) {

        if (user.getUsername() == null || user.getUsername().isBlank()) {
            throw new RuntimeException("El username es obligatorio");
        }

        if (user.getPassword() == null || user.getPassword().isBlank()) {
            throw new RuntimeException("La contraseña es obligatoria");
        }

        if (repo.existsByUsername(user.getUsername())) {
            throw new RuntimeException("El usuario ya existe");
        }

        return repo.save(user);
    }

    // =========================
    // LOGIN
    // =========================
    public LoginModel login(String username, String password) {

        if (username == null || username.isBlank()) {
            throw new RuntimeException("Username requerido");
        }

        if (password == null || password.isBlank()) {
            throw new RuntimeException("Password requerido");
        }

        LoginModel user = repo.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!user.getPassword().equals(password)) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return user;
    }

    // =========================
    // UPDATE USERNAME
    // =========================
    public LoginModel updateUser(Long id, String newUsername) {

        if (newUsername == null || newUsername.isBlank()) {
            throw new RuntimeException("Username no puede estar vacío");
        }

        LoginModel user = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (repo.existsByUsername(newUsername) &&
            !user.getUsername().equals(newUsername)) {
            throw new RuntimeException("El username ya existe");
        }

        user.setUsername(newUsername);

        return repo.save(user);
    }
}