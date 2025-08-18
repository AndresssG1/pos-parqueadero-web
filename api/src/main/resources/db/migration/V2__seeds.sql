-- V2__seeds.sql  | Semillas y defaults para web (fix largo de 'pasword')

-- 0) Ampliar la columna para aceptar BCrypt (60 chars)
ALTER TABLE usuario
  MODIFY COLUMN pasword VARCHAR(100) NOT NULL;

-- 1) Normalizar configuración básica (IVA, moneda, símbolo)
INSERT INTO table_configuracion (
  id_configuracion, nombre_empresa, impuesto, moneda, simbolo_moneda, direccion, ruc, celular,
  dimension_x, dimension_y, cantidad_ceros_boleta, cantidad_ceros_factura
) VALUES (
  1, 'POS Parqueadero', '12', 'USD', '$', 'av. san francisco', '20113322', '95464564',
  '310', '160', '000000000', '000000000'
) AS new
ON DUPLICATE KEY UPDATE
  nombre_empresa = new.nombre_empresa,
  impuesto       = new.impuesto,
  moneda         = new.moneda,
  simbolo_moneda = new.simbolo_moneda;

-- 2) Asegurar usuario admin (password = "admin", en BCrypt)
UPDATE usuario
   SET pasword   = '$2a$10$CIXpM2dA7n0nMtWq3VPKQO6bA3Hq6KQG9o9pM3b8H0Y8fJm6u3wXW',
       tipo      = 'Administrador',
       nombres   = COALESCE(NULLIF(nombres,''),  'Administrador'),
       apellidos = COALESCE(NULLIF(apellidos,''),'Sistema')
 WHERE id = 1;
