-- V1__init.sql  (legacy-compat con tu pos_parqueamiento.sql)

-- Ajustes generales
SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- =========================
-- Tablas
-- =========================

CREATE TABLE IF NOT EXISTS table_cajas (
  id_table_cajas INT(200) NOT NULL AUTO_INCREMENT,
  fecha DATE NOT NULL,
  monto FLOAT NOT NULL,
  estado VARCHAR(200) NOT NULL,
  PRIMARY KEY (id_table_cajas)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS table_cliente (
  idCliente INT(11) NOT NULL AUTO_INCREMENT,
  Nombre_Cliente VARCHAR(45) NOT NULL,
  Apellido_Cliente VARCHAR(45) NOT NULL,
  razon_s_Cliente VARCHAR(200) NOT NULL,
  ruc_Cliente VARCHAR(20) NOT NULL,
  direccion_Cliente VARCHAR(100) NOT NULL,
  telefono_Cliente VARCHAR(20) NOT NULL,
  correo_Cliente VARCHAR(50) NOT NULL,
  PRIMARY KEY (idCliente),
  UNIQUE KEY idCliente_UNIQUE (idCliente)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS table_configuracion (
  id_configuracion INT(200) NOT NULL AUTO_INCREMENT,
  nombre_empresa VARCHAR(200) NOT NULL,
  impuesto VARCHAR(200) NOT NULL,
  moneda VARCHAR(200) NOT NULL,
  simbolo_moneda VARCHAR(200) NOT NULL,
  direccion VARCHAR(200) NOT NULL,
  ruc VARCHAR(200) NOT NULL,
  celular VARCHAR(200) NOT NULL,
  dimension_x VARCHAR(200) NOT NULL,
  dimension_y VARCHAR(200) NOT NULL,
  cantidad_ceros_boleta VARCHAR(200) NOT NULL,
  cantidad_ceros_factura VARCHAR(200) NOT NULL,
  PRIMARY KEY (id_configuracion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS table_espacio (
  id_espacio INT(11) NOT NULL AUTO_INCREMENT,
  zona VARCHAR(200) NOT NULL,
  estado VARCHAR(200) NOT NULL,
  PRIMARY KEY (id_espacio)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS table_facturas (
  No_Facturas INT(11) NOT NULL AUTO_INCREMENT,
  cliente INT(11) NOT NULL,
  id_mesas INT(11) NOT NULL,
  fecha DATE NOT NULL,
  totals INT(11) NOT NULL,
  nro_boleta INT(11) NOT NULL,
  factura_boleta VARCHAR(200) NOT NULL,
  PRIMARY KEY (No_Facturas),
  UNIQUE KEY No_Facturas_UNIQUE (No_Facturas),
  KEY llavesForaneas_Cliente_idx (cliente),
  CONSTRAINT table_Facturas_ibfk_1 FOREIGN KEY (cliente) REFERENCES table_cliente (idCliente)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS usuario (
  id INT(10) NOT NULL AUTO_INCREMENT,
  usuario VARCHAR(50) NOT NULL,
  pasword VARCHAR(50) NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  nombres VARCHAR(100) NOT NULL,
  apellidos VARCHAR(100) NOT NULL,
  dni INT(8) NOT NULL,
  telefono INT(12) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================
-- Seeds mínimos (opcional dejar aquí o mover a V2)
-- Nota: password en claro viene del legado; pondremos hash en un paso posterior.
-- =========================

INSERT INTO table_configuracion (id_configuracion, nombre_empresa, impuesto, moneda, simbolo_moneda, direccion, ruc, celular, dimension_x, dimension_y, cantidad_ceros_boleta, cantidad_ceros_factura)
VALUES
(1, 'tusolutionweb tutos', '19', 'sol', '/S', 'av. san francisco', '20113322', '95464564', '310', '160', '000000000', '000000000')
ON DUPLICATE KEY UPDATE nombre_empresa=VALUES(nombre_empresa);

-- Usuario admin legado (en claro). Lo migraremos luego a hash.
INSERT INTO usuario (id, usuario, pasword, tipo, nombres, apellidos, dni, telefono)
VALUES (1, 'admin', 'admin', 'Administrador', 'Juan', 'Perez', 43121223, 321132)
ON DUPLICATE KEY UPDATE usuario=VALUES(usuario);
