## Lab: 
Lab: File path traversal, validation of start of path

# Objetivo y vulnerabilidad:
This lab contains a path traversal vulnerability in the display of product images.

The application transmits the full file path via a request parameter, and validates that the supplied path starts with the expected folder.

To solve the lab, retrieve the contents of the /etc/passwd file.

# Herramientas:
-Burpsuite
-Navegador
-Intercept
-repeater

## Paso a paso y Resultado
Primero que nada ngresamos a un producto dentro del laboratorio
Al enviar su imagen al buscador del navegador, vemos la url:
https://0a6b007103c52ae881e1ca0800a000b9.web-security-academy.net/image?filename=/var/www/images/39.jpg
Lo cual no sda una ubicación más larga de lo normal...
- Si interceptamos con burpsuite:

GET /image?filename=/var/www/images/45.jpg HTTP/2
Host: 0a6b007103c52ae881e1ca0800a000b9.web-security-academy.net
Cookie: session=bNkOKglSsCW4qveNPiIEmQXIlL8SxbE1
Sec-Ch-Ua: "Chromium";v="151", "Not=A?Brand";v="99"
Sec-Ch-Ua-Mobile: ?0
Sec-Ch-Ua-Platform: "Linux"
Accept-Language: es-419,es;q=0.9
Upgrade-Insecure-Requests: 1
User-Agent: Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36
Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7
Sec-Fetch-Site: same-origin
Sec-Fetch-Mode: navigate
Sec-Fetch-User: ?1
Sec-Fetch-Dest: document
Referer: https://0a6b007103c52ae881e1ca0800a000b9.web-security-academy.net/
Accept-Encoding: gzip, deflate, br
Priority: u=0, i

- DEVUELVE: (devuelve.png)

- Entonces debemos editar el GET (evidencia.png)
