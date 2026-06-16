# PEW1 — Integración Personalizador ↔ Shopify (lanzamiento)

Documento de referencia para conectar el personalizador de compras
(`https://pew1sark.github.io/PEW1-PERSONALIZADOR/`) con la tienda Shopify
**PEW1** (`https://sarkpew1.com`, moneda CLP).

## 1. Producto en Shopify

- **Producto:** `Prenda Personalizada` — `gid://shopify/Product/7590708838497`
- **Estado:** ACTIVE
- **Colección:** "Personaliza tu Prenda" (`gid://shopify/Collection/359178010721`)
- **Inventario:** sin seguimiento (a pedido — nunca aparece "agotado")
- **Entrega:** 10–15 días hábiles (confección a pedido)

### 4 diseños de ropa · 4 valores · Variant IDs reales

| Tipo de prenda | Precio (CLP) | Variant ID        |
|----------------|--------------|-------------------|
| Camiseta       | $19.990      | `45190191677537`  |
| Polerón Polo   | $39.990      | `45190191644769`  |
| Hoodie         | $44.990      | `45190191284321`  |
| Hoodie ZIP     | $49.990      | `45190191612001`  |

## 2. Cómo se conecta el carrito (cross-domain)

El personalizador (GitHub Pages) y la tienda (sarkpew1.com) están en dominios
distintos, por lo que **no** se puede usar la AJAX Cart API (`/cart/add.js`)
directamente (CORS la bloquea).

Se usa el **enlace GET de Shopify**, que agrega la variante, acepta propiedades
de línea y redirige al carrito:

```
https://sarkpew1.com/cart/add?id=<VARIANT_ID>&quantity=1&properties[Diseño]=<NOMBRE>
```

Ejemplo (Camiseta con diseño "Mano Graffiti", talla M, color Negro):

```
https://sarkpew1.com/cart/add?id=45190191677537&quantity=1&properties[Diseño]=Mano%20Graffiti&properties[Talla]=M&properties[Color]=Negro
```

## 3. Uso del script `js/pew1-cart.js`

Incluir el script en el personalizador y llamar a `PEW1.comprarEnShopify(...)`
desde el botón de compra:

```html
<script src="js/pew1-cart.js"></script>
<script>
  // Mostrar precio real al elegir tipo:
  document.querySelector("#precio").textContent =
    PEW1.formatoCLP(PEW1.precioDe("Hoodie")); // "$44.990"

  // Al hacer click en "Comprar":
  PEW1.comprarEnShopify({
    tipo:   "Hoodie",          // tipo de prenda elegido
    diseno: "Mano Graffiti",   // diseño elegido en el personalizador
    color:  "Negro",
    talla:  "M",
    notas:  ""
  });
</script>
```

> El diseño/color/talla viajan como **propiedades de línea** y quedan
> registrados en el pedido de Shopify, para saber exactamente qué producir.

## 4. Checklist de lanzamiento

Hecho (Shopify):
- [x] Producto `Prenda Personalizada` en ACTIVE
- [x] Colección "Personaliza tu Prenda" creada y poblada
- [x] Inventario a pedido (sin seguimiento) en las 4 variantes
- [x] Precios reales (4 valores) verificados

Pendiente (requiere acceso al repo del personalizador o edición manual):
- [ ] Integrar `js/pew1-cart.js` en `PEW1-PERSONALIZADOR` y cablear el botón "Comprar"
- [ ] Mostrar en la UI el precio real según el tipo elegido (`PEW1.precioDe`)
- [ ] Mapear el selector de tipo del personalizador a las claves exactas:
      `Camiseta`, `Poleron Polo`, `Hoodie`, `Hoodie ZIP`
- [ ] Subir una **imagen** al producto `Prenda Personalizada` (hoy no tiene)
- [ ] Probar fin a fin: personalizar → comprar → carrito → checkout

Antes de lanzar ADs (recomendado, fuera de Shopify):
- [ ] Medios de pago activos en Shopify (Webpay/Mercado Pago/tarjetas)
- [ ] Tarifas de envío configuradas para Chile (y mundial si aplica)
- [ ] Pixel/etiquetas (Meta Pixel / Google) instaladas para medir conversiones
- [ ] Política de devoluciones y datos de contacto visibles
