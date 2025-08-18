package com.yamecanse.pos.cliente;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ClienteDto {
    private Integer id;

    @NotBlank
    @Size(max = 45)
    private String nombre;
    @NotBlank
    @Size(max = 45)
    private String apellido;
    @NotBlank
    @Size(max = 200)
    private String razonSocial;
    @NotBlank
    @Size(max = 20)
    private String ruc;
    @NotBlank
    @Size(max = 100)
    private String direccion;
    @NotBlank
    @Size(max = 20)
    private String telefono;
    @NotBlank
    @Email
    @Size(max = 50)
    private String correo;

    public static ClienteDto of(Cliente c) {
        ClienteDto d = new ClienteDto();
        d.setId(c.getId());
        d.setNombre(c.getNombre());
        d.setApellido(c.getApellido());
        d.setRazonSocial(c.getRazonSocial());
        d.setRuc(c.getRuc());
        d.setDireccion(c.getDireccion());
        d.setTelefono(c.getTelefono());
        d.setCorreo(c.getCorreo());
        return d;
    }

    public Cliente toEntity() {
        Cliente c = new Cliente();
        c.setId(id);
        c.setNombre(nombre);
        c.setApellido(apellido);
        c.setRazonSocial(razonSocial);
        c.setRuc(ruc);
        c.setDireccion(direccion);
        c.setTelefono(telefono);
        c.setCorreo(correo);
        return c;
    }
}
