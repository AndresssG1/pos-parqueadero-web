-- Acelera búsquedas por texto, RUC y teléfono
CREATE INDEX idx_cliente_nombre    ON table_cliente (Nombre_Cliente);
CREATE INDEX idx_cliente_apellido  ON table_cliente (Apellido_Cliente);
CREATE INDEX idx_cliente_razon     ON table_cliente (razon_s_Cliente);
CREATE INDEX idx_cliente_ruc       ON table_cliente (ruc_Cliente);
CREATE INDEX idx_cliente_telefono  ON table_cliente (telefono_Cliente);
CREATE INDEX idx_cliente_correo    ON table_cliente (correo_Cliente);
