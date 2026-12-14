## Lab: 
Lab: OS command injection, simple case

# Objetivo y vulnerabilidad:
El laboratorio contiene una vulnerabilidad de inyección de comandos del sistema operativo (OS Command Injection) en la funcionalidad de comprobación de stock.

El objetivo es ejecutar un comando del sistema operativo para obtener el contenido del archivo /etc/passwd.

La vulnerabilidad ocurre porque la aplicación utiliza datos proporcionados por el usuario para construir un comando del sistema operativo sin validarlos correctamente.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
Primero que nada ingresamos al ejercicio, y chequemos el stock de un producto.
Luego ingresamos al post, y vemos nuevamente como en ejercicios anteriores el StockApi, que ya conocemos que es vulnerable.
Sabemos que debemos ingresar un comando, el cual podria ser: whoami
Vemos que devuelve
Y probamos nuevamente con storeId=1|cat /etc/passwd para tratar de encontrar contraseñas y lograr romper el sistema.
(image.png)