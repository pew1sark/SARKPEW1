# HANDOFF — Conectar personalizador PEW1 con Shopify

Contexto para continuar en una sesión nueva con el repo
**`pew1sark/PEW1-PERSONALIZADOR`** agregado.

## Objetivo
Dejar el personalizador (`pew1sark.github.io/PEW1-PERSONALIZADOR`) conectado al
carrito de Shopify de la tienda **PEW1** (`sarkpew1.com`, CLP) para lanzar ADs.

## YA HECHO en Shopify (no rehacer)
- Producto **"Prenda Personalizada"** `gid://shopify/Product/7590708838497` → **ACTIVE**
- Colección **"Personaliza tu Prenda"** `gid://shopify/Collection/359178010721` (creada, producto dentro)
- Inventario **a pedido** (sin seguimiento) en las 4 variantes
- Precios reales verificados (4 valores)

### Variant IDs reales (tipo → precio → ID)
| Tipo interno | Label | Precio CLP | Variant ID |
|---|---|---|---|
| `tee`       | Camiseta   | 19990 | `45190191677537` |
| `poleron`   | Polo       | 39990 | `45190191644769` |
| `hoodie`    | Hoodie     | 44990 | `45190191284321` |
| `hoodiezip` | Hoodie Zip | 49990 | `45190191612001` |

## PENDIENTE: editar `index.html` del personalizador

Diagnóstico: en `goShopify()` los IDs de variante (`v1..v4`) están vacíos, por
eso el botón no manda la variante al carrito. El panel `#admin` solo guarda en
localStorage (no sirve para clientes). Hay que editar los defaults del código.

### EDICIÓN 1 (obligatoria)
- **Línea 559**, reemplazar por:
```js
    store: { domain:'sarkpew1.com', handle:'hoodie-personalizado', v1:'45190191677537', v2:'45190191644769', v3:'45190191284321', v4:'45190191612001', p1:'19990', p2:'39990', p3:'44990', p4:'49990', whatsapp:'' },
```
- **Línea 560**, reemplazar por:
```js
    prices: { hoodie:44990, hoodiezip:49990, poleron:39990, tee:19990, grande:0, mediano:0, bordado:0 },
```

### EDICIÓN 2 (recomendada — propiedades de línea en el pedido)
Reemplazar el método `goShopify()` (líneas ~605–618) por la versión que usa
`/cart/add?...&properties[...]` (ver `personalizador-edits.md`, EDICIÓN 2).

## Cómo verificar
- Rápido (solo tu navegador): `https://pew1sark.github.io/PEW1-PERSONALIZADOR/#admin`
  → pestaña "Conectar" → pegar dominio/handle/IDs/precios → "Ir a pagar".
- Definitivo: tras editar y commitear `index.html`, GitHub Pages republica y
  aplica a todos los clientes.

## Otros pendientes de lanzamiento
- Subir **imagen** al producto "Prenda Personalizada" (hoy no tiene).
- Fuera de Shopify: medios de pago activos, envíos Chile, pixel Meta/Google.

## Notas técnicas del personalizador
- Framework propio (PEWDesignSystem). Lógica en bloque `<script type="text/x-dc">` dentro de `index.html`.
- `unitPrice(s)` = precio base por producto + recargos (por eso recargos en 0 para que calce exacto con variantes).
- `goShopify()` elige variante por cercanía de precio al `unitPrice`.
- Modo dev/admin se activa con `#admin` en la URL; config se persiste en `localStorage['pewi-dev']` (solo local).
