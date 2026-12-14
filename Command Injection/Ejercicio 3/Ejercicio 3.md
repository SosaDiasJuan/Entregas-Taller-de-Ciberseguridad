## Lab: 
Lab: Blind OS command injection with output redirection

# Objetivo y vulnerabilidad:
This lab contains a blind OS command injection vulnerability in the feedback function.

The application executes a shell command containing the user-supplied details. The output from the command is not returned in the response. However, you can use output redirection to capture the output from the command. There is a writable folder at:

/var/www/images/
The application serves the images for the product catalog from this location. You can redirect the output from the injected command to a file in this folder, and then use the image loading URL to retrieve the contents of the file.

To solve the lab, execute the whoami command and retrieve the output.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
1. Entramos al laboratorio.
2. Abrimos cualquier producto.
3. Bajamos hasta la sección Submit feedback.
4. Completamos el formulario y enviamos un comentario.
Paso 2. Interceptar la petición
1. Abrimos Burp Suite.
2. Entramos en Proxy → HTTP history.
3. Buscamos la petición POST /feedback/submit.
4. Hacemos clic derecho y seleccionamos Send to Repeater.
Paso 3. Identificar el parámetro vulnerable
En Repeater buscamos el parámetro email.

Modificamos el parámetro email para ejecutar whoami y guardar su resultado en un archivo:
email=x||whoami>/var/www/images/output.txt||     y nos devuelve 200

La idea es que el servidor ejecute el comando y guarde su resultado en output.txt.
Lo vamos a buscar: 
https://0a780037035126d1836fe1fb00650014.web-security-academy.net/image?filename=output.txt

y recuperamos:

peter-E2NOfo    (image.png)