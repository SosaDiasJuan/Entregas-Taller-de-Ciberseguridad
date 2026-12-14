## Lab: 
Lab: User role can be modified in user profile
# Objetivo y vulnerabilidad:
This lab has an admin panel at /admin. It's only accessible to logged-in users with a roleid of 2.

Solve the lab by accessing the admin panel and using it to delete the user carlos.

You can log in to your own account using the following credentials: wiener:peter
# Herramientas:
-Burpsuite
-Navegador
-Intercept
-repeater

## Paso a paso y Resultado
Primero que nada nos logueamos con las credenciales que nos da el ejercicio.
Wiener:peter
Luego, interceptamos con proxy para ver si encontramos un parametro que sea roleid por algún lado, como nos dice en la letra del alboratorio.
La letra nos dice que el role de usuario (roleid) puede ser modificado desde el perfil, entonces, lo que hacemos es cambiar el correo, lo que significa hacer un POST, e interceptamos y mandamos al repater.
En el repeater,  pasamos como parametro "roleid"=2, además del nuevo correo (foto.png) y nos modifica el roleid.
Ahora podemos ir a /admin y eliminar la cuenta de Carlos.