package com.yamecanse.pos.user;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "usuario")
@Getter
@Setter
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "usuario", nullable = false, length = 50)
    private String username;

    @Column(name = "pasword", nullable = false, length = 255)
    private String password;

    @Column(name = "tipo", nullable = false, length = 50)
    private String tipo;

    @Column(name = "nombres", length = 100)
    private String nombres;

    @Column(name = "apellidos", length = 100)
    private String apellidos;

    @Column(name = "dni")
    private Integer dni;

    @Column(name = "telefono")
    private Integer telefono;
}
