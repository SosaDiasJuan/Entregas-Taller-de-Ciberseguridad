## Lab: 
Lab: Unprotected admin functionality

# Objetivo y vulnerabilidad:
This lab has an unprotected admin panel.
Solve the lab by deleting the user carlos.

# Herramientas:
-Burpsuite
-Navegador
-Intercept
-repeater

## Paso a paso y Resultado
Para entrar como administrador, lo primero que se me ocurrió es probar el /admin al final del laboratorio, pero no funcionó...
Se me ocurre entonces buscar archivos públicos, como /robots.txt que devuelve:

User-agent: *
Disallow: /administrator-panel
Cuando vamos a /administrator-panel, nos da la opción de eliminar a los usuarios.
(Evidencia.png)