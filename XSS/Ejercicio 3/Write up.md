## Lab: 
Lab: Reflected DOM XSS

# Objetivo y vulnerabilidad:
This lab demonstrates a reflected DOM vulnerability. Reflected DOM vulnerabilities occur when the server-side application processes data from a request and echoes the data in the response. A script on the page then processes the reflected data in an unsafe way, ultimately writing it to a dangerous sink.
To solve this lab, create an injection that calls the alert() function.

# Herramientas:
-Navegador de burpsuite
-Burpsuite (Proxy, repeater)

## Paso a paso y Resultado
Como nos dice la letra, tenemos que realizar una inyección que invoque al método alert().
-Primero que nada realizamos una prueba en el buscador con "probandooo" (proebando.png)
-Al interceptar la busqueda con el Proxy de burp, nos devuelve:
HTTP/2 200 OK
Content-Type: application/json; charset=utf-8
X-Frame-Options: SAMEORIGIN
Content-Length: 42

{"results":[],"searchTerm":"probandooooo"}

-Si cambiamos en el repeater:
GET /search-results?search=alert(1) HTTP/2       ------        "results":[],"searchTerm":"alert(1)"
Tendría que encontrar la forma de quitarle las ""...
Por otro lado, podemos buscar el archivo .js que realiza la búsqueda, es decir donde está la vulnerabilidad, y si buscamos "eval"(eval.png). Porque eval() interpreta una cadena de texto como código JavaScript.
Finalmente conseguimos una ventana emergente con 1 y se marca el lab como Solved.