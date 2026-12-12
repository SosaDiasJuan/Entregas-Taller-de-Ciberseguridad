## Lab: 
Lab: CSRF where token validation depends on request method

# Objetivo y vulnerabilidad:
El objetivo es aprovechar una vulnerabilidad CSRF para cambiar el correo electrónico de otro usuario sin que tenga que realizar ninguna acción.

La página tiene una protección mediante un token CSRF, pero el problema es que solamente lo valida cuando recibe peticiones POST. Si utilizamos el método GET, podemos evitar esa validación y realizar el cambio igualmente.
# Herramientas:
-Burp Suite (Proxy y Repeater).
-![alt text](image.png)Exploit Server de PortSwigger.

Navegador web.
## Paso a paso
Primero ingresamos al laboratorio y nos logueamos con las credenciales proporcionadas: wiener:peter
Después intentamos cambiar nuestro correo electrónico. 
Interceptamos la petición con Burp y observamos que utiliza el método POST y que contiene un parámetro llamado csrf (Foto.png)

Enviamos la petición a Repeater para probarla. Cambiamos el método POST por GET y comprobamos que el servidor acepta la petición incluso sin validar correctamente el token CSRF.
Una vez comprobada la vulnerabilidad, copiamos la URL del laboratorio y nos dirigimos al exploit server.
En el campo Body creamos un formulario HTML que envía una petición GET a la dirección de cambio de correo electrónico. Agregamos el nuevo correo como un campo oculto y utilizamos JavaScript para que el formulario se envíe automáticamente:

<html>
  <body>
    <form action="https://TU-LAB.web-security-academy.net/my-account/change-email">
      <input type="hidden" name="email" value="ataque@gmail.com">
    </form>

    <script>
      document.forms[0].submit();
    </script>
  </body>
</html>


Presionamos Store para guardar el código y luego View exploit para comprobar que funciona correctamente.
Finalmente, volvemos al Exploit Server y presionamos Deliver exploit to victim para enviar el exploit.

## Resultado

El laboratorio queda resuelto porque conseguimos cambiar el correo electrónico del usuario utilizando una petición GET, evitando la validación del token CSRF.

Esto fue posible porque la aplicación solamente comprobaba el token cuando recibía peticiones POST, pero no cuando utilizaba GET.



