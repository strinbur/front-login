package com.grupocordillera.login.repository;

import com.grupocordillera.login.model.LoginModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LoginRepository extends JpaRepository<LoginModel, Long> {

    // 🔍 Para login (buscar usuario completo)
    Optional<LoginModel> findByUsername(String username);

    // ⚡ Para validar duplicados (más eficiente)
    boolean existsByUsername(String username);
}