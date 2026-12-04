---
titulo: "Reconocimiento de señas LSC5"
resumen: "Clasificación de señas aisladas de Lengua de Señas Colombiana con modelos temporales (TCN, Transformer, CNN1D), validación LOSO y ensamble que alcanzó 0,999 de accuracy."
categoria: universidad
stack: ["Python", "PyTorch", "TCN", "Transformer", "CNN1D", "scikit-learn", "Slurm", "Kaggle"]
rol: "Integrante del equipo (UdeA)"
anio: 2026
enlaces:
  repo: "https://github.com/JuanC101195/Reconocimiento-de-se-as-aisladas-en-LSC"
destacado: true
---

## Reto

Clasificar videos de señas aisladas de la Lengua de Señas Colombiana (dataset
LSC5, 5 clases) para el reto LatAm AI Challenge 2026 (UNAB, Chile – UdeA,
Colombia). La clasificación debía generalizar entre participantes: el conjunto
público tiene pocos sujetos (M02, M03 y M04) y el reservado (M01) es una persona
distinta, por lo que un modelo entrenado de forma ingenua se memoriza la
lateralidad y el estilo de cada firmante.

## Qué construí

Un pipeline de clasificación sobre landmarks (no sobre el video en crudo) que
recorre diagnóstico, entrenamiento con validación LOSO (leave-one-subject-out) y
generación de la predicción oficial sobre `test`. Partimos de un TCN multistream,
diagnosticamos que M02 firma con la mano izquierda mientras M03 y M04 usan la
derecha, y terminamos con un ensamble de tres arquitecturas compactas
(Transformer, CNN1D y un modelo lineal por tramos) que corrige las fallas
puntuales de cada modelo por separado.

## Decisiones técnicas

- **Aumento por espejo + TTA.** Entrenar con versiones espejadas y promediar la
  predicción de la muestra original y su espejo subió la accuracy LOSO media de
  ~0,72 a ~0,91. Elegimos espejo + TTA en lugar de "canonicalizar" a mano
  dominante porque no depende de adivinar la mano dominante con un umbral.
- **Validación LOSO anidada.** Reservar un participante por fold evita que la
  métrica se infle con señas de la misma persona, que es justamente lo que el
  reto evalúa.
- **Preprocesamiento `mask_aware` 2D sin rostro.** Máscaras crudas de presencia,
  recorte activo de movimiento y anulación de coordenadas `Z` y faciales, que
  concentran el modelo en las manos y el cuerpo.
- **Ensamble compacto (137.512 parámetros).** Tres arquitecturas ligeras y
  diversas en promedio uniforme, con tres semillas `[42, 7, 123]`, en lugar de un
  único modelo grande; bajar la capacidad por rama redujo el sobreajuste.
- **Sin barrido de hiperparámetros** en la configuración final: una sola
  configuración congelada, evaluada honestamente.

## Tecnologías

- Python y PyTorch (modelos y pipeline de entrenamiento).
- Arquitecturas: TCN multistream, Transformer, CNN1D y modelo lineal por tramos.
- scikit-learn para la línea base SVM.
- Kaggle (GPU Tesla T4) y clúster `cronos` con Slurm para las corridas finales.

## Qué aprendí

Que en visión con pocos sujetos el detalle que importa no es el modelo sino el
sesgo del dato: el salto grande vino de un diagnóstico de lateralidad y de un
aumento, no de cambiar la arquitectura. También aprendí a leer los resultados con
honestidad: con tres participantes públicos, diferencias de menos de un punto
están dentro del ruido, y casi todo el error del mejor modelo estaba concentrado
en una sola clase (`sign_05`).

## Resultado

El ensamble de tres modelos con LOSO anidado alcanzó 0,999 de accuracy OOF en
GPU (1 error sobre 1.125 muestras) y 0,997 en CPU/`cronos` (3 errores). Se
generó y verificó el `submission.csv` oficial: 375 predicciones alineadas con la
plantilla del reto, sin valores nulos.
