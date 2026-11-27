# Demos para gastronomía — F-C Web Studio

Una sola app con tres herramientas para locales gastronómicos. **Las tres sirven para cualquier rubro** (restaurante, bar, cafetería, pastelería, panadería, pizzería, heladería, rotisería, food truck, viandas): cada demo usa un local de ejemplo distinto, nada más.

Al entrar se ven las 3 tarjetas con qué resuelve cada una y para qué rubros sirve; tocás una y se abre esa demo. Todas tienen arriba «← Todas las demos» para volver y el botón **Modo explicación**.

| Demo | Local de ejemplo | Qué hace |
|---|---|---|
| [Carta virtual con reservas](carta/) | Restaurante | Carta en español, inglés y portugués; alérgenos y filtros; happy hour y menú del día; pedidos por WhatsApp; QR por mesa para llamar al mozo; **reservas** que muestran solo días y horarios con lugar y mandan la consulta por WhatsApp. |
| [Control de stock](inventario/) | Cafetería | Descuento automático por venta, mínimos y alertas, vencimientos por lote, conteo ciego, desperdicio valorizado y pedido al proveedor por WhatsApp. |
| [Costos y precios](costos/) | Pastelería | Costo por receta y porción, precio sugerido con IVA o monotributo, gastos fijos, producción y presupuestos. |

## Modo explicación

Botón grande arriba a la derecha en el inicio y en cada demo. Al activarlo:

1. Arranca un **recorrido guiado** de la pantalla actual: resalta cada parte y explica qué hace y **por qué sirve**.
2. Al terminar (o con «Saltar»), cada parte queda marcada con un **«?»** que se toca para ver su explicación.
3. Al cambiar de pestaña, la primera vez arranca el recorrido de esa pantalla. «Ver recorrido» lo repite.

El motor está en `guia.js` (compartido) y los textos de cada pantalla están al final de cada `index.html`, en `Guia.init({...})`. Se maneja con teclado (flechas, Esc) y respeta `prefers-reduced-motion`.

## Reservas (en la carta)

- Botón «Reservar mesa» arriba de todo, en los tres idiomas.
- El cliente elige personas, día y horario; la carta muestra cuántos lugares quedan, bloquea los días cerrados y los horarios llenos.
- Los grupos grandes van directo a WhatsApp.
- El pedido de reserva llega por WhatsApp al local, en español.
- En el panel del local (`carta/#local` → Reservas) se ven las próximas reservas y se confirman o rechazan con un mensaje listo para el cliente. También se configuran días, horarios, lugares por horario y grupo máximo.

## Cómo verla

Activá GitHub Pages (Settings → Pages → Branch `main` / root). Los datos son de ejemplo y se guardan solo en el navegador.

Los QR se generan con [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT, Kazuhiko Arase).

---

Propiedad de Cordobes Fausto · F-C Web Studio · [Consultar por WhatsApp](https://wa.me/542944242906)
