### Propiedad    |    Tipo    |    Significado  
    ID           | Number     |   Identificador de la venta
    Fecha        | String     |   Fecha de la venta
    Cliente      | string     |   Nombre del cliente
    Producto     | String     |   Descripción del producto
    Ciudad       | String     |   Ciudad donde se realizo la venta
    Cantidad     | Number     |   Unidades vendidas
    Precio       | Number     |   Precio final


### Casos borde detectados   

### Caso 1: Ciudades  

- Problema detectado: Encontre que hay registros Con mayusculas y minisculas en las ciudades.
- Decisión tomada: Podría convertir todo el registro en minuscula, cada que ingrese un nuevo nombre.

### Caso 2: Cantidad  

- Problema detectado: Pude encontrar que en un registro hay 0 cantidades y aun así se esta cobrando el producto normal.
- Decisión tomada: Podría anular el registro 

- Problema detectado: A pesar de tener varias cantidades sigue teniendo un precio base, no estoy segura si solo se pone el precio base y luego se calcula o no se esta tomando en cuenta el calculo de precio * cantidad

------

### Plan de indicadores en pseudocódigo 

#### 1 Total vendido

- Iniciar un acumulador en 0
- Recorrer todas las ventas con ciclo
- Calcular el valor de cada venta (cantidad * precio)
- Sumar el valor de cada venta al acumulador.
- Devolver el toral acumulado

#### 2 Unidades vendidas

- Inciar un acumulador en 0
- Recorrer todas las ventas.
- Sumar la cantidad de unidades de cada registro
- Devolver el total de unidades

#### Venta mayor

- Inciar una variable para almacenar la venta mayor en null
- Recorret todas ls ventas
- Calcular el valor de cada venta
- Si no existe una venta myor o el valor actial supera al mayor registrado, guardar el registro completo
- devolver el registro de la venta mayor

#### Promedio

- Iniciar un acumulador en 0 
- Iniciar un contador en 0
- Recorrer todas ls ventas
- Si la cantidad es mayor que 0
    - Sumar el valor de la venta al acumulador
    - Incremedntar el contador en 1
- Si el contdor es mayor que 0, dividir el toral entre el contador 
- Si no existen vents válidas, devolver 0.

#### Ventas por ciudad

- Iniciar un acumulador en 0
- Recorrer todas las ventas
- Comparar la cuidad el registro con la ciudad solicitada, ignorando mayúsculas y espacios sobrantes
- Si coinciden, sumar el valor de la venta
- Devoler el total acumulado

-----
## Tabla de traza
-----

#### Traza 1: Total vendido

#### Función: totalVendido(ventas)
#### Patrón utilizado: Acumulador
#### Valor inicial: 0.

#### Proceso:
Se recorren los 12 registros utilizando un ciclo for..of. Encada iteración se calcula el valor de la venta meedianre la función valorVenta(venta) y se suma al acumulador.

#### Resultado:
Al finalizar el recorrido, el acumulador contiene $985000

#### Comprobación:
La suma manual de los valores delos 12 registros coincide con el resultado obtenido mediante el programa.

----
#### Traza 2: Ticket promedio

#### Función: ticketPromedio(ventas)
#### Patrones utilizados: Acumulador y contador

#### Valores iniciales: 
- Total: 0
- Contador: 0

#### Proceso:
Se recorren los 12 registros utilizando un ciclo for...of. Se verifica que la cantidad de cada venta sea mayor que cero. Si se cumple la condición, se acumula el valor de la venta y se incrementa el contador.

El registro ID 8 no se ilncluye porque tiene cantidad igual a cero.

#### Resultado:

- Total acumulado: $985000
- Cantidad de ventas válidas: 11
- Ticket promedio: $89545,45

#### Comprobación:
Se divide manualmente el toral acumulado entre las 11 ventas válidas y se obtiene el mismo resultado que devuelve el programa

#### Prueba. Arreglo vacío

Prueba 3. Arreglo vacío

Se utilizó un arreglo sin registros ([]).

- Total vendido: 0
- Unidades vendidas: 0
- Venta mayor: null
- Ticket promedio: 0
- Ventas en Medellín: 0

### Conclusión

Las funciones devolvieron correctamente los resultados. Se definio que cuando no existen ventas, los acumuladores y contadores permanecen en cero, la venta mayor devuelve null y el ticket promedio devuelve 0 para evitar una división entre cero.



