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

