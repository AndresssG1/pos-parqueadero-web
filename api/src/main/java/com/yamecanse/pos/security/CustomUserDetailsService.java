package com.yamecanse.pos.security;

import com.yamecanse.pos.user.Usuario;
import com.yamecanse.pos.user.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
    private final UsuarioRepository repo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Usuario u = repo.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("Usuario no encontrado"));
        String role = switch ((u.getTipo() == null ? "" : u.getTipo()).toLowerCase()) {
            case "administrador" -> "ROLE_ADMIN";
            case "cajero" -> "ROLE_CAJERO";
            case "supervisor" -> "ROLE_SUPERVISOR";
            default -> "ROLE_USER";
        };
        return new User(u.getUsername(), u.getPassword(), List.of(new SimpleGrantedAuthority(role)));
    }
}
