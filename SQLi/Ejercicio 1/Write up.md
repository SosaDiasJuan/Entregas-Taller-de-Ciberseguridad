## Lab: 
SQL injection vulnerability in WHERE clause allowing retrieval of hidden data

# Objetivo y vulnerabilidad:
Encontrar una vulnerabilidad SQL Injection en el filtro de categorías de una tienda online y conseuir que muestre rodcutos que normalmente están oocultos.

# Herramientas:
- Burp Suite
- Browser

# Paso a paso
La letra nos da esta consulta: 
SELECT * FROM products WHERE category = 'Gifts' AND released = 1

A partir de allí, entendemos que busca productos de la categoría gifts y muestran los que tienen la variable released (liberado) en 1, ose aque los no liberados no son mostrados.

Queremos ver si podemos hacer que muestre los productos que no debería mostrar.

Por ejemplo, eligiendo la categoría Lifestyle, nos da esta url:
https://0ad000ad048efa1c813f689900ec001d.web-security-academy.net/filter?category=Lifestyle

Con burpsuite podemos interceptar la petición de una categoría:
(Proxy.png)
Encontramos que esxiste la vulnerabilidad en el parametro de category, en donde podemos modificarlo agregandole una inyección sql:
category=Pets%27+OR+1=1--

Lo que hace que se resuelva el ejercicio.

## Resultado
La aplicación mostró productos de diferentes categorías, incluyendo algunos que inicialmente estaban ocultos.