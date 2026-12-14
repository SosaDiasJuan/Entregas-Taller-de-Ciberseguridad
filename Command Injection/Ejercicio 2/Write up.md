## Lab: 
Blind OS command injection with time delays

# Objetivo y vulnerabilidad:
Este laboratorio contiene una vulnerabilidad ciega de inyección de comandos del sistema operativo en la función de retroalimentación.

La aplicación ejecuta un comando shell que contiene los datos proporcionados por el usuario. La salida del comando no se devuelve en la respuesta.

Para resolver el laboratorio, aprovecha la vulnerabilidad ciega de inyección de comandos del sistema operativo para provocar un retraso de 10 segundos.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
Como dice la letra, tenemmos que lograr un retraso de 10 segundos, esto nos indica que debemos utilizar el repater en algúna intercepción.
Para lograr el retraso, podemos usar el Submit feedback que nos dice la letra.

1 Entramos al laboratorio.
2 Abrimos un producto
3 Vamos a la sección Submit feedback
4 Completamos el formulario con datos de prueba.
5 Hacemos clic en Submit feedback. (prueba.png)
6 Interceptamos...
7 Utilizamos este comando j@gmail.com||ping+-c+10+127.0.0.1|| generando la demora de 10 segundos.