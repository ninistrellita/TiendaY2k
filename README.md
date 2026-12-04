# TiendaY2k

Base de un ecommerce de ropa estilo Y2K. Spring Boot sirve la página web y la API. Spring Data JPA consulta MySQL y conecta cada producto con su categoría. El catálogo muestra prendas ficticias, precios en COP, filtros, búsqueda y una bolsa guardada en el navegador.

## Abrir en IntelliJ

1. Abre el archivo [pom.xml](pom.xml) como proyecto Maven. Usa un JDK compatible con Java 21 y Maven **Bundled (Maven 3)**. El proyecto usa Spring Boot 4.1.2, la misma versión de la demo del curso.
2. En MySQL Workbench ejecuta primero [database/schema.sql](database/schema.sql) y luego [database/data.sql](database/data.sql). Los scripts preparan una base separada llamada `tienda_y2k`. Se pueden volver a ejecutar sin duplicar la semilla.
3. En **Run → Edit Configurations**, configura las variables `DB_USERNAME` y `DB_PASSWORD` del usuario de MySQL. Si tu servidor usa otro puerto o nombre de base, añade `DB_URL` con la URL JDBC. La URL predeterminada es `jdbc:mysql://localhost:3306/tienda_y2k`.
4. Ejecuta `TiendaY2kApplication` y abre [la tienda](http://localhost:8080/). La aplicación escucha en el equipo local.
5. Para probar el código, ejecuta `mvn verify` desde el proyecto.

## Probar en Postman

Importa [TiendaY2k.postman_collection.json](postman/TiendaY2k.postman_collection.json). En **Consultar catálogo** puedes probar las lecturas. Ejecuta en orden **CRUD de una prenda de prueba** para crear, editar y borrar únicamente el registro de prueba. El primer POST guarda el ID en la variable de colección `productId`.

| Método | Ruta | Uso |
| --- | --- | --- |
| GET | `/api/categories` | Listar categorías |
| GET | `/api/products` | Listar prendas |
| GET | `/api/products?categoryId=1` | Filtrar por categoría |
| GET | `/api/products/{id}` | Consultar una prenda |
| GET | `/api/products/available` | Consultar prendas disponibles |
| GET | `/api/products/by-price?maxPrice=65000` | Filtrar por precio máximo |
| POST | `/api/products` | Crear una prenda |
| PUT | `/api/products/{id}` | Actualizar una prenda |
| DELETE | `/api/products/{id}` | Eliminar una prenda |

## Agregar tus fotos

Copia tus archivos a [src/main/resources/static/imagenes](src/main/resources/static/imagenes/). Usa nombres con letras sin tildes, números, guiones o guiones bajos y extensión `.jpg`, `.jpeg`, `.png`, `.webp` o `.avif` en minúsculas. Desde Postman, envía un PUT al producto con todos los campos editables y el nombre de archivo en `image`.

```json
{
  "name": "Baby tee Pop",
  "price": 58000,
  "available": true,
  "categoryId": 1,
  "image": "baby-tee.webp"
}
```

Si un producto tiene `image: null` o el archivo no carga, la ficha muestra un espacio gráfico. Reinicia la app si IntelliJ todavía no ha copiado las imágenes a los recursos de ejecución.

## Alcance

El proyecto cubre catálogo web, categorías, persistencia y CRUD de productos. La bolsa sirve para practicar la interfaz. Pedidos, pagos y acceso administrativo quedan fuera de esta primera versión.
