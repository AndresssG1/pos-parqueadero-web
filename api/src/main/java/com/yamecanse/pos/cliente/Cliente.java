package com.yamecanse.pos.cliente;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "table_cliente")
@Getter
@Setter
public class Cliente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "idCliente")
    private Integer id;

    @NotBlank
    @Size(max = 45)
    @Column(name = "Nombre_Cliente", nullable = false, length = 45)
    private String nombre;

    @NotBlank
    @Size(max = 45)
    @Column(name = "Apellido_Cliente", nullable = false, length = 45)
    private String apellido;

    @NotBlank
    @Size(max = 200)
    @Column(name = "razon_s_Cliente", nullable = false, length = 200)
    private String razonSocial;

    @NotBlank
    @Size(max = 20)
    @Column(name = "ruc_Cliente", nullable = false, length = 20)
    private String ruc;

    @NotBlank
    @Size(max = 100)
    @Column(name = "direccion_Cliente", nullable = false, length = 100)
    private String direccion;

    @NotBlank
    @Size(max = 20)
    @Column(name = "telefono_Cliente", nullable = false, length = 20)
    private String telefono;

    @NotBlank
    @Email
    @Size(max = 50)
    @Column(name = "correo_Cliente", nullable = false, length = 50)
    private String correo;
}
