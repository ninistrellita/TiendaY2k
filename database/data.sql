USE tienda_y2k;
SET NAMES utf8mb4;

START TRANSACTION;

INSERT INTO categories (id, name, description)
SELECT 1, 'Tops', 'Tops y camisetas' WHERE NOT EXISTS (SELECT 1 FROM categories WHERE id = 1);
INSERT INTO categories (id, name, description)
SELECT 2, 'Denim', 'Jeans y prendas de mezclilla' WHERE NOT EXISTS (SELECT 1 FROM categories WHERE id = 2);
INSERT INTO categories (id, name, description)
SELECT 3, 'Accesorios', 'Bolsos y accesorios' WHERE NOT EXISTS (SELECT 1 FROM categories WHERE id = 3);

INSERT INTO products (id, name, price, available, category_id)
SELECT 1, 'Baby tee Pop', 58000, TRUE, 1 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 1);
INSERT INTO products (id, name, price, available, category_id)
SELECT 2, 'Jeans tiro bajo', 129000, TRUE, 2 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 2);
INSERT INTO products (id, name, price, available, category_id)
SELECT 3, 'Bolso Baguette', 72000, TRUE, 3 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 3);
INSERT INTO products (id, name, price, available, category_id)
SELECT 4, 'Top halter', 65000, TRUE, 1 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 4);
INSERT INTO products (id, name, price, available, category_id)
SELECT 5, 'Falda denim mini', 89000, FALSE, 2 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 5);
INSERT INTO products (id, name, price, available, category_id)
SELECT 6, 'Gafas corazón', 38000, TRUE, 3 WHERE NOT EXISTS (SELECT 1 FROM products WHERE id = 6);

COMMIT;
