## Laboratorio 
Lab: Exploiting an API endpoint using documentation

## Objetivo
To solve the lab, find the exposed API documentation and delete carlos. You can log in to your own account using the following credentials: wiener:peter

## Herramientas
- Burpsuite
- Navegador

## Paso a paso
1) Ingresamos y cambiamos nuestro mail y vamos al burpsuite, 
PATCH 
Vamos a documentación que puede estar en openapi, swagger etc
Necesitamos un pedido autorizado, con una Cookie.
Enviamos al repeater users/user en DELETE, poniendo en el path el nombre del usuario

Y si editamos el patch a /api , podemos ver la respuesta en el navegdor, con delete, patch y get...
Entonces tenemos la forma de como borrar a una persona, por ejemplo a Carlos, y así resolver el laboratorio
DELETE users/carlos    (evidencia.png)