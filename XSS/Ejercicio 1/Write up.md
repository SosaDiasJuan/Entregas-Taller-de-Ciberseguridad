## Lab: 
Lab: Reflected XSS into HTML context with nothing encoded

# Objetivo y vulnerabilidad:
This lab contains a simple reflected cross-site scripting vulnerability in the search functionality.
To solve the lab, perform a cross-site scripting attack that calls the alert function.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
Primero que nada, probamos el buscador del ejercicio, y lo interceptamos con el proxy de burpsuite.
Con la palabra "probandooo" no encuentra nada, pero devuelve 200.
Si cambiamos loq ue buscamos por una linea en js, como <script>alert(1)</script><script>alert(1)</script>
resolvemos el ejercicio ya que devuelve la alerta.

