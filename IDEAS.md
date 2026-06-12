# Ideas de mejora — SARK PEW1

Maqueta de previsualización en [`maqueta/index.html`](maqueta/index.html) — se abre en cualquier
navegador, sin conexión a Shopify. Cuando se apruebe el diseño, cada idea se porta al tema
Liquid con `shopify theme pull` (necesitará un token válido).

## 1 · Visualizador de producto con giro 3D

**Qué hace:** el producto se muestra como un lienzo con volumen real (cantos del bastidor,
brillo de barniz, sombra en el suelo) que el visitante gira arrastrando con el dedo o el
ratón. Incluye inercia, balanceo sutil en reposo, doble toque para zoom y botón de giro
automático.

**Adaptado a cada producto y colección:**

| Tipo de producto | Comportamiento del visor |
|---|---|
| **Obra original** (colección "Originales", sin variantes) | El visor ocupa toda la galería. Sin selector de opciones; en su lugar, un aviso de **pieza única** con certificado. Profundidad de bastidor realista (4 cm). |
| **Print / edición limitada** (con variantes) | Visor + selector de tamaño. Al cambiar la variante, el lienzo 3D **se redimensiona en proporción real**, y las miniaturas cambian la vista. |
| **Producto con modelo 3D subido a Shopify** (GLB) | Se usaría `<model-viewer>` nativo de Shopify para giro 360° completo y AR ("ver en tu pared" desde el móvil). |

**Cómo se porta a Shopify:** snippet `product-viewer-3d.liquid` incluido desde
`main-product.liquid`/`product.json`. La detección es automática: `product.has_only_default_variant`
y la colección (`product.collections`) deciden el modo; no hay que configurar nada por producto.
La profundidad del bastidor puede afinarse con un metafield opcional.

## 2 · Tarjetas de producto limpias

**Qué cambia:** se elimina el marco, el borde redondeado y la sombra de las fotos, y las
imágenes pasan de `object-fit: cover` (recorta) a `object-fit: contain` (imagen completa,
respetando la proporción de cada obra — vertical, horizontal o cuadrada).

**Detalle de interacción:** al pasar el cursor, zoom muy sutil (2,5 %) y subrayado del
título en el color de acento. La maqueta incluye un **interruptor antes/después** para
comparar con el estilo actual.

**Cómo se porta:** ajustes en `card-product.liquid` + CSS (`component-card.css`), o
directamente en los ajustes del tema (`settings_data.json`: sombra de tarjeta a 0,
borde a 0) si el tema es Dawn o derivado.

## 3 · Paleta de colores

Se **mantiene la paleta actual** de la tienda. La maqueta usa variables CSS provisionales
(en `:root`, al inicio del archivo) porque la tienda no es accesible públicamente todavía;
al portar, se leen los colores reales de `config/settings_data.json` y todo el diseño los
hereda sin tocar nada más.

```css
--bg / --surface / --ink / --ink-soft / --accent / --line
```

## 4 · «PEW1» junto al logo

En el header, junto al logo principal, se añade el distintivo **PEW1** en el color de
acento, separado por una línea fina y con espaciado de letras amplio. Es responsive y
no rompe el header en móvil.

**Cómo se porta:** un `<span class="header__pew1">` junto al logo en
`sections/header.liquid` + unas líneas de CSS. Funciona igual si el logo es imagen o texto.

---

## Pendiente para la fase de implementación

- **Token de Shopify válido** (el `shptka_…` proporcionado devuelve 401 — habrá que
  regenerarlo en la app Theme Access cuando toque conectar).
- Confirmar paleta real y tema base una vez hecho `shopify theme pull`.
- Fotos reales de las obras (la maqueta usa ilustraciones SVG generadas como relleno).
