# Personalizador PEW1 — Ediciones exactas en `index.html`

Repo a editar: **`pew1sark/PEW1-PERSONALIZADOR`**, archivo **`index.html`**.
Tras editar y commitear, GitHub Pages republica solo y queda activo para todos
los clientes.

> El personalizador ya tiene su propia lógica de carrito (`goShopify`). NO se
> necesita el script externo `js/pew1-cart.js` (queda como referencia/alternativa).
> El arreglo real es cambiar los valores por defecto + (opcional) pasar las
> propiedades de línea.

---

## EDICIÓN 1 — Conectar variantes y precios reales (OBLIGATORIA)

**Línea 559** — reemplazar:

```js
    store: { domain:'sarkpew1.com', handle:'hoodie-personalizado', v1:'', v2:'', v3:'', v4:'', p1:'39990', p2:'44990', p3:'47990', p4:'49990', whatsapp:'' },
```

por:

```js
    store: { domain:'sarkpew1.com', handle:'hoodie-personalizado', v1:'45190191677537', v2:'45190191644769', v3:'45190191284321', v4:'45190191612001', p1:'19990', p2:'39990', p3:'44990', p4:'49990', whatsapp:'' },
```

**Línea 560** — reemplazar:

```js
    prices: { hoodie:39990, hoodiezip:44990, poleron:37990, tee:29990, grande:2000, mediano:1000, bordado:4000 },
```

por:

```js
    prices: { hoodie:44990, hoodiezip:49990, poleron:39990, tee:19990, grande:0, mediano:0, bordado:0 },
```

Mapeo (precio → variante Shopify real):

| Tipo (interno) | Label | Precio | Variant ID |
|---|---|---|---|
| `tee`      | Camiseta     | $19.990 | `45190191677537` |
| `poleron`  | Polo         | $39.990 | `45190191644769` |
| `hoodie`   | Hoodie       | $44.990 | `45190191284321` |
| `hoodiezip`| Hoodie Zip   | $49.990 | `45190191612001` |

> Recargos en 0 (`grande/mediano/bordado`) a propósito: así el precio mostrado
> = exactamente una variante de Shopify y el botón elige SIEMPRE la variante
> correcta. Si más adelante quieres cobrar extra por bordado o talla, hay que
> crear variantes adicionales en Shopify con esos precios y volver a mapear.

---

## EDICIÓN 2 — Registrar el diseño como propiedades de línea (RECOMENDADA)

Hace que el diseño/color/talla/técnica/notas queden automáticamente en cada
línea del pedido en Shopify (hoy solo se copian al portapapeles para pegar).

**Líneas 605–618** (`goShopify(){ ... }`) — reemplazar todo el método por:

```js
  goShopify(){
    const st = this.state.store;
    const s = this.state;
    const unit = this.unitPrice(s);
    // elegir variante por cercanía de precio
    const tiers = [ {p:+st.p1||19990,v:st.v1}, {p:+st.p2||39990,v:st.v2}, {p:+st.p3||44990,v:st.v3}, {p:+st.p4||49990,v:st.v4} ];
    let best = null, bd = 1e9;
    tiers.forEach(t => { const d = Math.abs(t.p - unit); if (t.v && d < bd) { bd = d; best = t.v; } });
    // copia el reporte completo al portapapeles (respaldo para la nota del carrito)
    try { navigator.clipboard && navigator.clipboard.writeText(this.orderReport()); } catch(e){}
    let url;
    if (best) {
      const design = (this.designs.find(d => d.id === s.designId) || {}).name || s.designId;
      const params = new URLSearchParams();
      params.set('id', best);
      params.set('quantity', s.qty);
      params.set('properties[Diseño]', design);
      params.set('properties[Lado]', s.side);
      params.set('properties[Color]', s.colorId);
      params.set('properties[Talla]', s.size);
      params.set('properties[Técnica]', s.technique);
      if (s.notes) params.set('properties[Notas]', s.notes);
      url = 'https://' + st.domain + '/cart/add?' + params.toString();
    } else {
      url = 'https://' + st.domain + '/products/' + st.handle;
    }
    window.open(url, '_blank');
  }
```

---

## Probar SIN tocar el código (verificación rápida en tu navegador)

1. Abre `https://pew1sark.github.io/PEW1-PERSONALIZADOR/#admin`
2. Aparece el botón flotante de modo dev → abre la pestaña **"Conectar"**.
3. Pega Dominio `sarkpew1.com`, Handle `hoodie-personalizado`, y en
   Variantes los 4 IDs con sus precios (tabla de arriba).
4. En la pestaña **"Precios"** pon los 4 precios reales (recargos en 0).
5. Personaliza y pulsa "Ir a pagar" → debe abrir el carrito con la variante y
   precio correctos.

> Ojo: esa configuración por panel queda SOLO en tu navegador (localStorage).
> Para que aplique a todos los clientes hay que hacer la EDICIÓN 1 en el código.
> Si probaste antes por el panel, borra el localStorage `pewi-dev` para no
> arrastrar valores viejos.
