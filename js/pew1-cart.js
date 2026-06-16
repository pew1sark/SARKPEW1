/*
 * PEW1 — Conexión Personalizador → Carrito Shopify
 * --------------------------------------------------
 * El personalizador vive en GitHub Pages (pew1sark.github.io), dominio
 * distinto a la tienda (sarkpew1.com). Por eso NO se puede usar la AJAX
 * Cart API (/cart/add.js) directamente (la bloquea CORS).
 *
 * La vía fiable es navegar al enlace GET de Shopify /cart/add, que agrega
 * la variante al carrito, acepta propiedades de línea (properties[...]) y
 * redirige al carrito de la tienda. Funciona cross-domain.
 *
 * Mapa: cada "diseño de ropa" (tipo de prenda) -> Variant ID real en Shopify.
 * Producto: "Prenda Personalizada" (gid 7590708838497).
 */

(function () {
  "use strict";

  var SHOP = "https://sarkpew1.com";

  // Tipo de prenda -> { id: VariantID, precio: CLP }
  var PEW1_VARIANTES = {
    "Camiseta":     { id: "45190191677537", precio: 19990 },
    "Poleron Polo": { id: "45190191644769", precio: 39990 },
    "Hoodie":       { id: "45190191284321", precio: 44990 },
    "Hoodie ZIP":   { id: "45190191612001", precio: 49990 }
  };

  // Devuelve el precio real (CLP) de un tipo de prenda, para mostrarlo en la UI.
  function precioDe(tipo) {
    var v = PEW1_VARIANTES[tipo];
    return v ? v.precio : null;
  }

  // Formatea CLP: 44990 -> "$44.990"
  function formatoCLP(valor) {
    return "$" + valor.toLocaleString("es-CL");
  }

  /*
   * Agrega la prenda personalizada al carrito de Shopify y redirige al carrito.
   *
   * opciones = {
   *   tipo:   "Hoodie" | "Hoodie ZIP" | "Poleron Polo" | "Camiseta"  (obligatorio)
   *   diseno: "Mano Graffiti" (string),   // diseño elegido en el personalizador
   *   color:  "Negro",                     // opcional
   *   talla:  "M",                         // opcional
   *   notas:  "texto libre"                // opcional
   * }
   */
  function comprarEnShopify(opciones) {
    opciones = opciones || {};
    var variante = PEW1_VARIANTES[opciones.tipo];
    if (!variante) {
      alert("Selecciona un tipo de prenda válido antes de comprar.");
      return;
    }

    var params = new URLSearchParams();
    params.set("id", variante.id);
    params.set("quantity", "1");

    // Propiedades de línea: quedan registradas en el pedido para saber qué producir.
    var props = {
      "Diseño": opciones.diseno,
      "Color": opciones.color,
      "Talla": opciones.talla,
      "Notas": opciones.notas
    };
    Object.keys(props).forEach(function (k) {
      if (props[k]) params.set("properties[" + k + "]", props[k]);
    });

    window.location.href = SHOP + "/cart/add?" + params.toString();
  }

  // Exponer en window para usarlo desde el personalizador.
  window.PEW1 = {
    variantes: PEW1_VARIANTES,
    precioDe: precioDe,
    formatoCLP: formatoCLP,
    comprarEnShopify: comprarEnShopify
  };
})();
