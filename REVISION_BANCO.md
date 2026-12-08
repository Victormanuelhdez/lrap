# Revisión del banco LRBA

Se contrastaron el README de APX, los cuatro capítulos de Guia-LRBA.pdf y el material del ZIP de LRBA. Para los reactivos recuperados de imágenes se inspeccionaron las seis páginas de Preguntas examen LRBA.pdf, incluida la versión ampliada de los ejemplos de API, repartición y validaciones. El DOCX homónimo comparte los enunciados, pero el PDF añade ilustraciones. El otro documento, Preguntas LRBA.docx, tiene 60 apariciones con opciones. Las marcas de sus respuestas se tomaron como candidatas, sin usarlas para calificar por sí solas.

## Hallazgos que afectan a las claves

| Material | Hallazgo | Tratamiento |
| --- | --- | --- |
| Guía, cabecera e índice | Aparece «Guía técnica – APX Batch» y una variante del nombre de LRBA. El cuerpo de la guía, el documento «¿Qué es LRBA?» y la Sesión 1 desarrollan **Lightweight Runtime Architecture for Batch**. | El banco usa el desarrollo corroborado y distingue LRBA de APX Batch. |
| Guía §2.1.3, §4.6 y cuestionario | El beneficio de reparticionar depende del plan, la distribución y el coste del shuffle. Por sí solo, el orden «grande join pequeño» no fija la estrategia física. | Pregunta de repartición acotada, clave de orden del join en Por validar y ejercicios sobre plan, skew y broadcast. |
| Preguntas examen LRBA.pdf, pág. 1 | La captura llama a repartition sin conservar el valor devuelto. | Ejercicio sobre la inmutabilidad de Dataset y el plan devuelto. |
| Preguntas examen LRBA.pdf, pág. 3 | Encadenar union tras varios filtros puede duplicar una fila que cumple varias reglas. | Ejercicio con dos condiciones y una fila que coincide en ambas. |
| Preguntas examen LRBA.pdf, págs. 5–6 | La tabla agrupa agg, avg, concat y persist bajo «Acciones». En la API, agg construye un Dataset y avg/concat construyen expresiones Column. Persist marca el Dataset para su reutilización. En Java, na().drop(...) es la forma expresada en la API para descartar filas por valores faltantes. | Se distingue construcción, persistencia y materialización. |
| Guía §4.4 y §4.12, Reglas Sonar | La sección general incluye métodos de inspección o acciones válidas en Spark. El documento de reglas prohíbe show, collect y write en el código del job al que aplica. count, first e isEmpty son advertencias. La última nota de la guía usa «prohibición» tras citar count. | El banco usa la distinción explícita de las listas de reglas. Los ejemplos de inspección se acotan a Spark o a desarrollo fuera de ese contexto. |
| Guía §4.11.1 | «60% de la JVM» simplifica la configuración de memoria. En Spark 3.5, spark.memory.fraction aplica por defecto 0.6 sobre el heap menos 300 MiB para ejecución y almacenamiento. | Reactivo corregido con el alcance de la configuración explícito. |
| Guía §2.3.2 y Sesión 2 | Elasticsearch tiene listas distintas de modos según el documento. La guía lista operaciones adicionales. La sesión muestra Basic, Upsert y Delete. | La pregunta global sobre todas las operaciones queda Por validar hasta confirmar versión y matriz de modos. |
| Guía §4.5, Sesión 3 y cuestionarios | El cuestionario propone DatasetUtils. El ejemplo de la guía prepara los datos mediante targetDataToDataset en LRBASparkTest. | El reactivo original queda Por validar. El banco sí incluye el ejemplo acotado al flujo documentado. |
| Preguntas LRBA.docx | Se marca «filtrar filas» como respuesta a «Vertical Reduce». La guía aconseja reducir tanto filas como columnas sin asignar esa etiqueta a una sola operación. | El reactivo original queda Por validar y se evalúan filter y select con casos separados. |
| Guía §3.3, ¿Qué es LRBA? y Job logs | La guía ilustra GitHub Actions. Otros materiales mencionan Bitbucket/Jenkins. | Se pregunta por el flujo mostrado en cada fuente. Se evita una regla universal sobre el proveedor vigente. |
| Preguntas LRBA.docx, Herramientas de desarrollo y Maven | settings.xml configura repositorios mediante sus ajustes, mirrors o servidores. El POM declara dependencias. | Se reformuló el enunciado para distinguir ambos archivos. |
| Preguntas LRBA.docx y Guía §4.5 | @BeforeClass corresponde a JUnit 4. La guía usa ejemplos de JUnit Jupiter. | El reactivo de @BeforeClass indica JUnit 4 y se añadió su equivalente @BeforeAll. |

## Referencias técnicas consultadas

- [Spark 3.5.6, Dataset JavaDoc](https://spark.apache.org/docs/3.5.6/api/java/org/apache/spark/sql/Dataset.html)
- [Spark 3.5.6, evaluación, transformaciones y acciones](https://spark.apache.org/docs/3.5.6/rdd-programming-guide.html)
- [Spark 3.5.6, semántica de NULL](https://spark.apache.org/docs/3.5.6/sql-ref-null-semantics.html)
- [Spark 3.5.6, hints, particionado y estrategias de join](https://spark.apache.org/docs/3.5.6/sql-ref-syntax-qry-select-hints.html)
- [Spark 3.5.6, gestión de memoria](https://spark.apache.org/docs/3.5.6/tuning.html)
- [Maven, referencia de settings.xml](https://maven.apache.org/settings.html)
- [JUnit 4, BeforeClass](https://junit.org/junit4/javadoc/latest/org/junit/BeforeClass.html)

La documentación pública se usó para la semántica de Spark, Maven y JUnit. Las reglas internas se acotaron al material compartido. Algunas dependen de versión, entorno y geografía. El CSV conserva referencias de procedencia y equivalencias. «Guía LRBA» incluye ejercicios adaptados de temas de la guía, con documentación de apoyo cuando aplica.

## Comprobaciones del simulador

Se verificaron en Node la carga de scripts, filtros, IDs, claves, número de preguntas, meta 47/58, multirrespuesta exacta, ocultación de explicación durante simulación, guardado y recuperación del reloj con índice y marca, diálogo de código, devolución inmediata en práctica y retiro de errores al acertar en un nuevo intento. Se comprobó la integridad del ZIP.

El ejecutable de Chromium no estaba disponible. La verificación de interacción se hizo con un DOM simulado. Los fragmentos de Spark se contrastaron con la API y con datos pequeños razonados, sin ejecutar un clúster.
