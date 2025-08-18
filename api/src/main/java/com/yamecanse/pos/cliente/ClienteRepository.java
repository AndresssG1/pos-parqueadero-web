package com.yamecanse.pos.cliente;

import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

public interface ClienteRepository extends JpaRepository<Cliente, Integer> {

    @Query("""
              SELECT c FROM Cliente c
              WHERE (:q IS NULL OR :q = '' OR
                    LOWER(c.nombre)   LIKE LOWER(CONCAT('%',:q,'%')) OR
                    LOWER(c.apellido) LIKE LOWER(CONCAT('%',:q,'%')) OR
                    LOWER(c.razonSocial) LIKE LOWER(CONCAT('%',:q,'%')) OR
                    LOWER(c.ruc)      LIKE LOWER(CONCAT('%',:q,'%')) OR
                    LOWER(c.telefono) LIKE LOWER(CONCAT('%',:q,'%')) OR
                    LOWER(c.correo)   LIKE LOWER(CONCAT('%',:q,'%')))
            """)
    Page<Cliente> search(@Param("q") String q, Pageable pageable);

    boolean existsByRuc(String ruc);
}
