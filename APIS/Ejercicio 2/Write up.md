## Laboratorio 
Lab: Finding and exploiting an unused API endpoint

## Objetivo
El laboratorio contiene una vulnerabilidad relacionada con un endpoint de API que no se utiliza directamente desde la interfaz de la aplicación.

El objetivo es aprovechar una funcionalidad oculta de la API para modificar el precio de un producto y comprar la campera Lightweight l33t Leather Jacket sin pagar.

La vulnerabilidad ocurre porque la API permite utilizar el método HTTP PATCH para modificar el precio del producto, aunque esa funcionalidad no esté disponible desde la página web. 

## Herramientas
- Burpsuite (Repeater)
- Navegador

## Paso a paso
- Primero ingresamos al laboratorio, y buscamos donde puede estar esa url que no se está utilizando...
- La ruta central es esta https://0a5300d704a807e182a2e26100f30016.web-security-academy.net/ y vemos que este ejercicio tiene la opción para un carrito.

- Al ingresar a un producto, encontramos un GET que nos devuelve el precio de un producto (GET.png).
-Probamos cambiarr ese GET por un POST, OPTIONS y PATCH
Finamente PATCH devuelve: "Unauthorized" lo cual es una buena señal ya que por lo menos devolvió algo
- Si mejoramos la petición:
Content-Type: application/json

{"price":0}   lo cual genera que el precio sea $0.00

