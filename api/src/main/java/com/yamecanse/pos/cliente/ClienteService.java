package com.yamecanse.pos.cliente;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ClienteService {
    private final ClienteRepository repo;

    public Page<ClienteDto> listar(String q, Pageable pageable) {
        return repo.search(q, pageable).map(ClienteDto::of);
    }

    public ClienteDto obtener(Integer id) {
        Cliente c = repo.findById(id).orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        return ClienteDto.of(c);
    }

    public ClienteDto crear(ClienteDto dto) {
        // opcional: evitar duplicado por RUC (descomenta si quieres bloquear)
        // if (repo.existsByRuc(dto.getRuc())) throw new RuntimeException("RUC ya
        // registrado");
        Cliente saved = repo.save(dto.toEntity());
        return ClienteDto.of(saved);
    }

    public ClienteDto actualizar(Integer id, ClienteDto dto) {
        Cliente c = repo.findById(id).orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        c.setNombre(dto.getNombre());
        c.setApellido(dto.getApellido());
        c.setRazonSocial(dto.getRazonSocial());
        c.setRuc(dto.getRuc());
        c.setDireccion(dto.getDireccion());
        c.setTelefono(dto.getTelefono());
        c.setCorreo(dto.getCorreo());
        return ClienteDto.of(repo.save(c));
    }

    public void eliminar(Integer id) {
        if (!repo.existsById(id))
            throw new RuntimeException("Cliente no encontrado");
        repo.deleteById(id);
    }
}
