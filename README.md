[Read this page in English](README.en.md)

# Calculadora de sueldo líquido de Chile

Una página web que estima cuánto dinero recibes de tu sueldo después de los descuentos.

**[Abrir la calculadora](https://svn11x.github.io/cl_salary_calculator/)**

> **Atención:** es una estimación con las reglas de enero de 2027. No incluye gratificación, asignaciones ni otros descuentos de tu contrato.

![El formulario con sueldo bruto, AFP, sistema de salud, tipo de contrato y el botón para calcular.](docs/images/capture-form.es.svg)

## La idea en un minuto

Te ofrecen un trabajo y te hablan del sueldo bruto. Quieres saber cuánto llegará a tu cuenta.

La página ordena el cálculo así:

1. **✏️ Escribe.** Ingresa el sueldo bruto.
2. **🏥 Elige.** Selecciona AFP, sistema de salud y tipo de contrato.
3. **🧮 Calcula.** Pulsa **Calcular Líquido**.
4. **🧾 Revisa.** Mira cada descuento y el total estimado.

## Palabras que vas a encontrar

| Palabra | Qué significa |
| --- | --- |
| Sueldo bruto | El sueldo antes de los descuentos. |
| Sueldo líquido | El dinero que recibes. |
| AFP | La empresa que administra tu ahorro para la pensión. |
| Fonasa o Isapre | El seguro de salud público o uno privado. |
| UF y UTM | Unidades en pesos que cambian con el tiempo. |

## Inicio rápido

Para usarla basta con [abrir la página](https://svn11x.github.io/cl_salary_calculator/). No instalas nada.

Para tener tu copia necesitas [Git](https://git-scm.com/downloads), que descarga el proyecto, y [Python](https://www.python.org/downloads/), que aquí sirve la página en tu equipo. Escribe esto en una terminal, la ventana donde se dan órdenes con texto:

```bash
git clone https://github.com/SVN11X/cl_salary_calculator
cd cl_salary_calculator
python -m http.server 8000
```

Después abre `http://localhost:8000` en el navegador. Abrir `index.html` con doble clic no basta, porque el navegador bloquea sus archivos de código.

## Un paso más: qué pasa por dentro

![Escribes tu sueldo bruto, el navegador resta los descuentos y ves el desglose.](docs/images/how-it-works.es.svg)

Tu navegador resta la AFP, la salud, el seguro de cesantía y el impuesto a la renta. El sueldo que escribes no se envía a ninguna parte. La página pide el valor de la UF y la UTM a [mindicador.cl](https://mindicador.cl/). Si no responde, usa los valores guardados.

Los descuentos siguen fuentes oficiales: 10% de AFP más la [comisión](https://www.spensiones.cl/portal/institucional/594/w3-article-2815.html), los [topes de 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) y la [tabla del impuesto](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2027.htm). Los topes de 2027 se publican a comienzos de año, y hasta entonces se usan los de 2026. En un contrato a plazo fijo, la cesantía [la paga el empleador](https://www.afc.cl/empleadores/esta-formando-una-empresa/cotizaciones-cuanto-y-como-debo-pagar/). Compara siempre con tu liquidación, el documento de pago que entrega el empleador.

## Para profundizar

| Si quieres | Lee |
| --- | --- |
| Ver la descripción original | [Referencia](docs/reference.md) |
| Revisar las fórmulas | [js/calculos.js](js/calculos.js) |
| Cambiar tasas y tramos | [js/config.js](js/config.js) |

## Contribuir

Puedes abrir un issue, que es un aviso o una pregunta en GitHub, o proponer un cambio.

## Licencia

No hay un archivo de licencia. Hasta que se elija una, los derechos son del autor.
