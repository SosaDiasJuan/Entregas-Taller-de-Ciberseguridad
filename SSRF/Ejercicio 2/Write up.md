## Lab: 
Lab: Basic SSRF against another back-end system

# Objetivo y vulnerabilidad:
This lab has a stock check feature which fetches data from an internal system.

To solve the lab, use the stock check functionality to scan the internal 192.168.0.X range for an admin interface on port 8080, then use it to delete the user carlos.

Osea encontrar el servidor que esta activo ene l puerto 8080 y borrar a Carlos

# Herramientas:
-Burpsuite
-Navegador
-Intercept
-repeater
-Intruder

## Paso a paso y Resultado
Primero, chequeamos el stock de un producto,  y gracias a las pistas que nos da el laboratorio, ingresamos al post a produc/stock.
La enviamos al intruder, para intentar realizar un ataque.
Y reeplazamos el StockApi por http://192.168.0.1:8080/admin como nos dice la letra.

Luego con el intruder encontramos que la posición es la 192.168.0.157, entonces podemos volver al post y cambiar el StockApi por:
http://192.168.9.157:8080/admin/delete?username=carlos

y así lo borramos, resolviendo el ejercicio.