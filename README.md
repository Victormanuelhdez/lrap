# Simulador LRBA

1. Descomprime el ZIP completo en una carpeta.
2. Abre `index.html` en el navegador desde esa carpeta.
3. En **Exámenes**, elige práctica, simulación o simulacro completo. También puedes entrar directamente a una fuente, tema o banco de código.

La aplicación funciona con archivos locales. El progreso y el intento pendiente se guardan en el almacenamiento del navegador. Si el navegador impide guardar datos para archivos locales, puedes servir la carpeta en tu equipo con `python3 -m http.server 8000 --bind 127.0.0.1` y abrir `http://127.0.0.1:8000/`. Usa siempre el mismo origen y perfil para conservar tu progreso.

## Modalidades

- **Práctica.** Comprueba cada pregunta con explicación y referencia.
- **Simulación.** Consulta las soluciones después de entregar.
- **Simulacro completo.** Selección aleatoria de 58 preguntas sin repetir. Se alcanza la meta con 47 aciertos. Los simulacros A y B son series fijas.
- **Repaso personalizado.** Usa errores pendientes, temas con menos de 80% o ambos. Un acierto posterior retira la pregunta del grupo de errores. El tema puede seguir pendiente según tu rendimiento acumulado.

El formato de 58 preguntas y el 80% son parámetros de práctica heredados del simulador APX. La duración y distribución oficiales de LRBA siguen por confirmar. El reloj es opcional. Si se activa, sigue corriendo al salir del intento. Las preguntas de Java o con fragmentos tienen prioridad y cubren al menos 60% cuando el filtro ofrece suficientes.

Las respuestas correctas múltiples requieren seleccionar el conjunto exacto. Las opciones conservan orden y letras. Las preguntas pueden marcarse para volver a ellas. Los fragmentos se amplían y se copian desde la pregunta o el diálogo.

## Banco y fuentes

- 112 preguntas puntuables, 51 con fragmentos.
- 16 entradas Por validar, consultables fuera de la calificación.
- Siete temas con tarjetas y referencias de estudio.
- `REVISION_BANCO.md` documenta los contrastes y límites. `CORRESPONDENCIAS.csv` vincula las apariciones y ejercicios adaptados con sus IDs y fuentes.

Los documentos originales se consultan en los adjuntos de origen. El ZIP contiene la aplicación y el registro de revisión.
