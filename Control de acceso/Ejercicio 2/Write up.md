## Lab: 
Unprotected admin functionality with unpredictable URL
# Objetivo y vulnerabilidad:
This lab has an unprotected admin panel. It's located at an unpredictable location, but the location is disclosed somewhere in the application.

Solve the lab by accessing the admin panel, and using it to delete the user carlos.

# Herramientas:
-Burpsuite
-Navegador
-Intercept
-repeater

## Paso a paso y Resultado
En este ejercicio tenemos que encontrar elpanel de administración, el cual está  escondido y eliminar a carlos.
Primero probamos un /robots.txt y un /admin
Pero nos devuelve "not found".
Entonces, hacemos click derecho en la página y miramos el código fuente de la misma, en donde hacemos cntrl+f y buscamos "admin".
Encontramos /admin-2brpwl (Admin.png)
Finalmente, ingresamos y podemos borrar a Carlos. 