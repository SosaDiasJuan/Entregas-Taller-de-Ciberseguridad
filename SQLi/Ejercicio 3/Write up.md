## Lab: 
Blind SQL injection with time delays

# Objetivo y vulnerabilidad:
Este laboratorio contiene una vulnerabilidad de inyección SQL ciega. La aplicación utiliza una cookie de seguimiento para fines analíticos y ejecuta una consulta SQL que incluye el valor de dicha cookie.

Los resultados de la consulta SQL no se muestran, y la aplicación no presenta diferencias en su respuesta según si la consulta devuelve filas o provoca un error. No obstante, dado que la consulta se ejecuta de forma síncrona, es posible inducir retardos temporales condicionales para inferir información.

Para resolver el laboratorio, explota la vulnerabilidad de inyección SQL de modo que se produzca un retardo de 10 segundos.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater, etc)

## Paso a paso
1- Tenemos un tracking cokkie que es el parámetro vulnerable.
Como la consulta es de forma síncrona, podemos generar retrasos a propósito para ver que encontramos.
Accedemos a la tienda mientras interceptamos con el proxy de burpsuite...
Viendo hint en el mismo ejercicio, vemos las trampas con delays:
## Time delays
You can cause a time delay in the database when the query is processed. The following will cause an unconditional time delay of 10 seconds.

Oracle	dbms_pipe.receive_message(('a'),10)
Microsoft	WAITFOR DELAY '0:0:10'
PostgreSQL	SELECT pg_sleep(10)
MySQL	SELECT SLEEP(10)

Forzaremos con todas las bases porque no sabemos cual es exactamente:
-Probando con MySQL: ' || (SELECT SLEEP(10)), con mysql lo que sucede es que ignora este delay, y sigue respondiendo en milisegundos.
-Probando con PostgreSQL:
SELECT pg_sleep(10), también demora milisegundos y da statuscode 200, pero al agregar --' al final, notamos que demora más de 10 segundos, como muestra la imagen (image.png) abajo a la derecha, 10.353 milisegundos.

## Resultado
Logramos hacer uso de la vulnerabilidad, ya que realizamos una inyeccion sql y el programa demora los 10 segundos de delay que le pedimos.