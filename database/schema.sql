-- MySQL 8.x. Ejecutar manualmente antes de data.sql.
-- No borra bases ni tablas. IF NOT EXISTS no migra tablas previamente creadas.
CREATE DATABASE IF NOT EXISTS tienda_y2k
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tienda_y2k;

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(80) NOT NULL,
    description VARCHAR(255) NULL,
    PRIMARY KEY (id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
    id BIGINT NOT NULL AUTO_INCREMENT,
    name VARCHAR(120) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    available BOOLEAN NOT NULL,
    image VARCHAR(120) NULL,
    category_id BIGINT NOT NULL,
    PRIMARY KEY (id),
    INDEX idx_products_category (category_id),
    CONSTRAINT fk_products_category
        FOREIGN KEY (category_id) REFERENCES categories (id)
        ON DELETE RESTRICT ON UPDATE RESTRICT
) ENGINE=InnoDB;
