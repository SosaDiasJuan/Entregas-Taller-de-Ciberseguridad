## Lab: 
Blind SQL injection with conditional responses

# Objetivo y vulnerabilidad:
La aplicación utiliza una cookie en una consulta sql que lleva su valor, la cual tenemos que descubrir, y para ello queremos entrar al panel de administrador.

# Herramientas:
-Browser

# Paso a paso
Al acceder al laboratorio nos abre la tienda.
Abrimos las herramientas del navegador con F12
En Aplicación, encontramos una cookie, dentro de Storage
Encontramos cookie: TrackingId, cómo dice la letra.
Ese es el punto vulnerable según el ejercicio.
Cuando vamos hacia adelante y hacia atras, se muestra "Welcome back" cuando una condición SQL es True.
-Si a TrackingId le agregamos como ya hemos visto "' AND '1'='1" si ponemos algo mal, será False, y no nos dirá Welcome Back.
Entonces, confirmamos la vulnerabilidad. Para continuar, utilizaremos un script automatizado (script.js)

## Resultado
Contraseña obtenida: 20osxuafhz1gah4nigqh
Longitud: 20