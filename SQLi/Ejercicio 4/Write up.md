## Lab: 
Lab: Visible error-based SQL injection

# Objetivo y vulnerabilidad:
El laboratorio presenta una vulnerabilidad de SQL Injection basada en errores. La aplicación utiliza una cookie llamada TrackingId para realizar consultas a la base de datos. El objetivo es aprovechar los mensajes de error para obtener la contraseña del usuario administrator e iniciar sesión con su cuenta.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso
Abrimos el laboratorio y utilizamos el navegador de Burp Suite para interceptar una petición.
Dentro de la petición encontramos las cookies TrackingId y session.
Como el ejercicio trata de SQL Injection basada en errores, modificamos el valor de TrackingId, agregando una (') para provocar un error en la consulta.
Al enviar la petición, observamos que la aplicación devuelve un error relacionado con SQL, confirmando que el campo es vulnerable.
Enviamos la petición a Repeater para poder modificar y probar distintos payloads.
Utilizamos la función CAST() para provocar errores que nos permitan mostrar información de la base de datos.
Mediante consultas a la tabla users y utilizando LIMIT 1, conseguimos obtener el nombre del usuario administrador.
Repetimos el procedimiento, pero esta vez consultando la columna password, para obtener su contraseña.
Volvemos al laboratorio e iniciamos sesión con el usuario administrator y la contraseña obtenida. Esto se puede ver en evidencia.png

# Resultado
Se logró explotar la vulnerabilidad SQL Injection basada en errores, obtener la contraseña del administrador e iniciar sesión correctamente, completando el laboratorio.