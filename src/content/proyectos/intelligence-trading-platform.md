---
titulo: "Intelligence Trading Platform"
resumen: "Plataforma experimental de trading algorítmico: MetaTrader 5, contexto macro de Crucix/FRED, backtesting con criterios estrictos y ejecución en cuenta demo, con el modo real bloqueado por diseño."
categoria: personal
stack: ["Python", "MetaTrader 5", "FastAPI", "React", "PostgreSQL", "Docker", "Crucix", "FRED"]
rol: "Desarrollo (proyecto personal)"
anio: 2026
enlaces:
  repo: "https://github.com/JuanC101195/Macro-Intelligence-Risk-Automation"
destacado: true
---

## Reto

Construir una plataforma de trading algorítmico que fuese correcta antes que
rentable: datos de MetaTrader 5, contexto macroeconómico, estrategia técnica
determinista, gestión de riesgo independiente y backtesting con criterios de
aprobación estrictos. El mayor riesgo del proyecto no era técnico sino
epistémico: evitar autoengañarse con backtests sobreajustados y resultados que no
se sostienen fuera de muestra.

## Qué construí

Una plataforma modular en Python con un flujo de orden de un solo camino:
`Signal → RiskEngine → OrderIntent → Executor`. Incluye cliente de MT5 de solo
lectura, cliente de contexto macro (Crucix, con FRED para historia
macroeconómica), estrategia base determinista, motor de riesgos con circuit
breaker, motor de backtesting por eventos, almacenamiento (SQLite/PostgreSQL),
API en FastAPI y un dashboard en React. Soportaba modos `backtest`, `paper` y
`demo`, con el modo `live` bloqueado por configuración, por tipos y por tests.

## Decisiones técnicas

- **Seguridad antes que rentabilidad.** El modo `live` no existe como rama de
  código ejecutable: se rechaza al arrancar, y el `DemoExecutor` verifica en cada
  orden que la cuenta conectada sea realmente demo.
- **Un solo camino hacia una orden.** Ningún módulo (estrategia, ML, n8n, API,
  LLM) puede crear una orden salvo el `RiskEngine`; las reglas de import se
  verifican con tests de análisis AST sobre el código.
- **Fallar cerrado.** Ante datos faltantes, obsoletos o ambiguos, el resultado es
  `HOLD` o bloqueo, nunca una orden. Todo en UTC en la frontera con el broker.
- **Mismo código en backtest, paper y demo.** Solo cambian la fuente de datos y
  el executor, para que lo validado sea lo que corre.
- **Puerta de aprobación estricta.** Hipótesis pre-registradas (ADRs) antes del
  código, hold-out de 12 meses de un solo uso y comparación contra entradas
  aleatorias para descartar ventajas espurias. El motor de backtest se auditó
  contra vectorbt sin encontrar bugs.

## Tecnologías

- Python 3.12 (paquete principal con typing y validación con Pydantic).
- MetaTrader 5 (cliente de solo lectura, solo en Windows).
- FastAPI (API) y React (dashboard de monitoreo).
- SQLite en desarrollo y PostgreSQL en producción; Docker para servicios.
- Crucix (contexto macro en vivo) y FRED (historia macroeconómica punto-en-el-tiempo).
- Calidad: pytest, ruff, mypy y escaneo de secretos en CI.

## Qué aprendí

La lección central fue de método, no de trading: toda mejora relativa (un
filtro, una variante) se compara contra una versión aleatoria equivalente antes
de interpretarla, y ninguna de las primeras hipótesis superó la puerta de
aprobación. Aprendí a pre-registrar las reglas antes de mirar los datos, a
registrar y descartar la tentación de ajustar parámetros a resultados ya vistos,
y a tratar un motor de backtesting como software auditado, no como una caja
negra.

## Resultado

Plataforma con cientos de tests en verde, CI estable y auditoría del motor de
backtest contra una librería externa sin discrepancias. El sistema opera en
paper trading y cuenta demo sin haber enviado nunca una orden a dinero real,
cumpliendo los criterios de seguridad y reproducibilidad fijados desde el diseño.
