## Lab: 
Stored XSS into HTML context with nothing encoded

# Objetivo y vulnerabilidad:
This lab contains a stored cross-site scripting vulnerability in the comment functionality.

To solve this lab, submit a comment that calls the alert function when the blog post is viewed.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
Este ejercicio es similar al anterior, la letra nos cuenta que en los posteos se encuentra una vulnerabilidad, más precisamente en los comentarios...
Primero que nada entramos a un posteo, y vemos que tenemos varios campos en el caso de querer realizar un comentario.
Por aquí podemos probar de hacer un cross site scripting.
1- Entramos a View post
2- Leave a comment, y se nos abren 4 espacios.
3- Probamos ingresar un script en cada uno y ver que es lo que sucede...
4-Comment: <script>alert(100)</script>
5-Name: Hacker
6-email: formato@gmail.com
7-website: (es opcional)
8-  Finalmente, volvemos a ome donde están todos los posteos, y al volver a ingresar al mismo que comentamos, nos salta una alerta del navegador, como en la imágen de evidencia.
