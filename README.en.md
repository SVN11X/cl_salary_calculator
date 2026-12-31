[Lee esta página en español](README.md)

# Chile take-home pay calculator

A web page that estimates how much money you get from your salary after deductions.

**[Open the calculator](https://svn11x.github.io/cl_salary_calculator/)**

> **Warning:** this is an estimate with the rules of January 2027. It leaves out the legal bonus, allowances and any other deduction in your contract.

![The form with gross salary, pension fund, health system, contract type and the button to calculate.](docs/images/capture-form.en.svg)

## The idea in one minute

You get a job offer and they talk about gross salary. You want to know how much will reach your account.

The page orders the math like this:

1. **✏️ Type.** Enter the gross salary.
2. **🏥 Choose.** Select pension fund, health system and contract type.
3. **🧮 Calculate.** Press **Calcular Líquido**.
4. **🧾 Review.** See each deduction and the estimated total.

## Words you will find

| Word | What it means |
| --- | --- |
| Gross salary | The salary before deductions. |
| Take-home pay | The money you receive. |
| AFP | The company that manages your pension savings in Chile. |
| Fonasa or Isapre | The public health insurance or a private one. |
| UF and UTM | Chilean units in pesos that change over time. |

## Quick start

To use it, just [open the page](https://svn11x.github.io/cl_salary_calculator/). You install nothing. The page is in Spanish.

For your own copy you need [Git](https://git-scm.com/downloads), which downloads the project, and [Python](https://www.python.org/downloads/), which here serves the page on your computer. Type this in a terminal, the window where you give orders with text:

```bash
git clone https://github.com/SVN11X/cl_salary_calculator
cd cl_salary_calculator
python -m http.server 8000
```

Then open `http://localhost:8000` in the browser. A double click on `index.html` is not enough, because the browser blocks its code files.

## One step further: what happens inside

![You type your gross salary, the browser takes off the deductions and you see the breakdown.](docs/images/how-it-works.en.svg)

Your browser takes off the pension, the health insurance, the unemployment insurance and the income tax. The salary you type is not sent anywhere. The page asks [mindicador.cl](https://mindicador.cl/) for the value of the UF and the UTM. If it does not answer, it uses the saved values.

The deductions follow official sources: 10% for the pension fund plus its [fee](https://www.spensiones.cl/portal/institucional/594/w3-article-2815.html), the [caps of 2026](https://www.spensiones.cl/portal/institucional/594/w3-article-16921.html) and the [tax table](https://www.sii.cl/valores_y_fechas/impuesto_2da_categoria/impuesto2027.htm). The caps of 2027 come out early in the year, and until then those of 2026 are used. On a fixed-term contract, [the employer pays](https://www.afc.cl/empleadores/esta-formando-una-empresa/cotizaciones-cuanto-y-como-debo-pagar/) the unemployment insurance. Always compare with your pay slip, the pay document your employer gives you.

## Go deeper

The documents are in Spanish.

| If you want to | Read |
| --- | --- |
| See the original description | [Reference](docs/reference.md) |
| Check the formulas | [js/calculos.js](js/calculos.js) |
| Change rates and tax brackets | [js/config.js](js/config.js) |

## Contributing

You can open an issue, which is a report or a question on GitHub, or propose a change.

## License

There is no license file. Until one is chosen, the rights stay with the author.
