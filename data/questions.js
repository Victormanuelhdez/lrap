const QUESTIONS = [
  {
    "id": "lrba-f01",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué significan las siglas LRBA?",
    "options": [
      "Local Runtime Batch Applications",
      "Lightweight Runtime Architecture for Batch",
      "Low Runtime BigData Architecture"
    ],
    "answer": [
      1
    ],
    "explanation": "El material desarrolla las siglas como Lightweight Runtime Architecture for Batch.",
    "source": "Preguntas LRBA.docx, reactivo 1 · ¿Qué es LRBA? y Guía §1.1–2",
    "origin": "form"
  },
  {
    "id": "lrba-f02",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Sobre qué motor de procesamiento está construido LRBA?",
    "options": [
      "Apache Spark",
      "Google Dataflow",
      "Apache Flink"
    ],
    "answer": [
      0
    ],
    "explanation": "Spark ejecuta el procesamiento distribuido del job.",
    "source": "Preguntas LRBA.docx, reactivo 2 · Sesión 1 y Guía §2.1",
    "origin": "form"
  },
  {
    "id": "lrba-f03",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Cuál es la función principal del Bucket of Temporary Storage (BTS)?",
    "options": [
      "Base de datos relacional persistente.",
      "Almacenar archivos temporales leídos o escritos por jobs LRBA",
      "Repositorio de código fuente."
    ],
    "answer": [
      1
    ],
    "explanation": "BTS es almacenamiento temporal de objetos para archivos que leen o escriben los jobs.",
    "source": "Preguntas LRBA.docx, reactivo 3 · Sesión 2 y Guía §2.2",
    "origin": "form"
  },
  {
    "id": "lrba-f04",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué plataforma de productos cloud de BBVA se encuentra LRBA?",
    "options": [
      "Amazon Web Services",
      "Ether",
      "Google Cloud Platform"
    ],
    "answer": [
      1
    ],
    "explanation": "LRBA es un runtime de arquitectura de Ether.",
    "source": "Preguntas LRBA.docx, reactivo 4 · ¿Qué es LRBA? y Sesión 1",
    "origin": "form"
  },
  {
    "id": "lrba-f05",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Seleccione los métodos permitidos por Sonar en un Job LRBA, pero que no son recomendados debido a su impacto en el rendimiento:",
    "options": [
      "select(), filter() y map().",
      "first(), count() y isEmpty()",
      "show(), collect() y write()."
    ],
    "answer": [
      1
    ],
    "explanation": "La lista de advertencias enumera first(), count() e isEmpty(). show(), collect() y write() aparecen en la lista de métodos no permitidos por las reglas descritas.",
    "source": "Preguntas LRBA.docx, reactivo 5 · Reglas Sonar y Guía §4.12, reglas Sonar",
    "origin": "form"
  },
  {
    "id": "lrba-f06",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿El uso de SparkSession está permitido directamente dentro de la clase Transformer?",
    "options": [
      "Verdadero.",
      "Falso"
    ],
    "answer": [
      1
    ],
    "explanation": "La regla de LRBA restringe el acceso directo a SparkSession y SparkContext en el código del job. SparkSession sí existe en Spark y puede intervenir en pruebas locales.",
    "source": "Preguntas LRBA.docx, reactivo 6 · Reglas Sonar",
    "origin": "form",
    "code": "SparkSession sesion = SparkSession.builder().getOrCreate();"
  },
  {
    "id": "lrba-f07",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Cuando el plan de Spark indica que redistribuir datos podría ayudar, ¿qué aporta repartition()?",
    "options": [
      "Para cambiar el formato de los datos a Parquet de forma automática.",
      "Redistribuye datos y puede mejorar el paralelismo, con coste de shuffle.",
      "Porque es obligatorio para que el job pueda compilar en Maven."
    ],
    "answer": [
      1
    ],
    "explanation": "Reparticionar redistribuye datos y puede mejorar el paralelismo. También introduce shuffle y su conveniencia se verifica en el plan.",
    "source": "Preguntas LRBA.docx, reactivo 7 · Guía §4.6, particionado y Dataset JavaDoc",
    "origin": "form"
  },
  {
    "id": "lrba-f09",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué formato de datos columnar se utiliza preferentemente en LRBA por su eficiencia?",
    "options": [
      "CSV",
      "Parquet",
      "JSON"
    ],
    "answer": [
      1
    ],
    "explanation": "Parquet almacena datos por columnas y resulta adecuado cuando se leen subconjuntos de ellas.",
    "source": "Preguntas LRBA.docx, reactivo 9 · Sesión 2 y Guía §2.2",
    "origin": "form"
  },
  {
    "id": "lrba-f10",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Cuáles son las dos clases Java principales en un Job LRBA?",
    "options": [
      "JobSparkBuilder y Transformer",
      "Main y Utility",
      "SourceClass y TargetClass"
    ],
    "answer": [
      0
    ],
    "explanation": "El Builder configura orígenes, transformación y destinos. El Transformer implementa la lógica cuando se usa una clase Java.",
    "source": "Preguntas LRBA.docx, reactivo 10 · ¿Qué es LRBA? y Sesión 2",
    "origin": "form"
  },
  {
    "id": "lrba-f11",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué método en JobSparkBuilder se utiliza para declarar los insumos de entrada?",
    "options": [
      "registerTargets()",
      "registerSources()",
      "registerTransform()"
    ],
    "answer": [
      1
    ],
    "explanation": "registerSources() declara entradas. registerTargets() declara salidas.",
    "source": "Preguntas LRBA.docx, reactivo 11 · ¿Qué es LRBA? y LRBA Spark - Ejecución local",
    "origin": "form",
    "code": "// Métodos del JobSparkBuilder\nregisterSources();\nregisterTransform();\nregisterTargets();"
  },
  {
    "id": "lrba-f13",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué comando de la CLI de LRBA se utiliza para generar la estructura inicial de un proyecto (scaffolding)?",
    "options": [
      "lrba build",
      "lrba init",
      "lrba run"
    ],
    "answer": [
      1
    ],
    "explanation": "lrba init genera un scaffold local.",
    "source": "Preguntas LRBA.docx, reactivo 13 · Herramientas de desarrollo",
    "origin": "form",
    "code": "$ lrba <comando>"
  },
  {
    "id": "lrba-f14",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué lenguaje están implementados el scaffold y los ejemplos de jobs de esta formación?",
    "options": [
      "Python",
      "Java",
      "Scala"
    ],
    "answer": [
      1
    ],
    "explanation": "El scaffold y los ejemplos de esta formación usan Java.",
    "source": "Preguntas LRBA.docx, reactivo 14 · Sesiones 1–3 y LRBA Spark - Ejecución local",
    "origin": "form"
  },
  {
    "id": "lrba-f16",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Según las mejores prácticas, ¿qué componentes deben probarse con mayor prioridad en las pruebas unitarias?",
    "options": [
      "Métodos con lógica de negocio, utilidades y servicios de alto riesgo",
      "Únicamente los métodos get y set",
      "Solo la conexión a la base de datos"
    ],
    "answer": [
      0
    ],
    "explanation": "Prioriza lógica de negocio, ramas y casos de mayor impacto.",
    "source": "Preguntas LRBA.docx, reactivo 16 · Arquitectura Local MX, pruebas",
    "origin": "form"
  },
  {
    "id": "lrba-f17",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué herramienta se integra para medir la cobertura de código (Code Coverage) en LRBA?",
    "options": [
      "SonarQube",
      "Jacoco",
      "Jenkins"
    ],
    "answer": [
      1
    ],
    "explanation": "JaCoCo mide cobertura y genera el reporte. SonarQube puede incorporar sus resultados.",
    "source": "Preguntas LRBA.docx, reactivo 17 · Guía §3.3 y JaCoCo",
    "origin": "form"
  },
  {
    "id": "lrba-f19",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Para el desarrollo en local, ¿cuáles son las IDEs mayormente recomendadas?",
    "options": [
      "Eclipse, IntelliJ IDEA y Visual Studio Code",
      "NetBeans y Android Studio",
      "Xcode y PyCharm"
    ],
    "answer": [
      0
    ],
    "explanation": "La documentación local contempla Eclipse, IntelliJ IDEA y VS Code.",
    "source": "Preguntas LRBA.docx, reactivo 19 · Herramientas de desarrollo",
    "origin": "form"
  },
  {
    "id": "lrba-f21",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué permite realizar la utilidad LRBAProperties?",
    "options": [
      "Modificar el código fuente en tiempo de ejecución.",
      "Recuperar configuraciones de despliegue dentro de los jobs",
      "Borrar archivos del BTS automáticamente."
    ],
    "answer": [
      1
    ],
    "explanation": "LRBAProperties permite consultar configuraciones de despliegue, por ejemplo un nombre de archivo distinto por entorno.",
    "source": "Preguntas LRBA.docx, reactivo 21 · Sesión 3, diap. 4",
    "origin": "form"
  },
  {
    "id": "lrba-f25",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En la nomenclatura de Jobs, ¿qué indica el prefijo JSPRK?",
    "options": [
      "Java Spring",
      "Job Spark",
      "Join Spark"
    ],
    "answer": [
      1
    ],
    "explanation": "JSPRK identifica al componente Job Spark en la creación del recurso.",
    "source": "Preguntas LRBA.docx, reactivo 25 · ¿Qué es LRBA? y Desarrollo en Consola Ether",
    "origin": "form"
  },
  {
    "id": "lrba-f26",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué herramienta se utiliza para la revisión de Logs en la arquitectura Ether/LRBA?",
    "options": [
      "Control-M",
      "Atenea",
      "Cronos"
    ],
    "answer": [
      1
    ],
    "explanation": "Atenea permite consultar logs y trazas de los monitored resources.",
    "source": "Preguntas LRBA.docx, reactivo 26 · Job logs y Guía §2.3",
    "origin": "form"
  },
  {
    "id": "lrba-f27",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué portal se puede monitorear el historial y resultado de las ejecuciones de los Jobs?",
    "options": [
      "Bitbucket",
      "Consola LRBA",
      "Jira"
    ],
    "answer": [
      1
    ],
    "explanation": "La Consola LRBA permite consultar ejecuciones y resultados.",
    "source": "Preguntas LRBA.docx, reactivo 27 · ¿Qué es la consola LRBA? y Guía §2.3",
    "origin": "form"
  },
  {
    "id": "lrba-f29",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Si un Job consume más memoria de la talla asignada, ¿qué error suele presentarse?",
    "options": [
      "404 Not Found",
      "Launcher Error o Out of Memory",
      "Access Denied"
    ],
    "answer": [
      1
    ],
    "explanation": "El agotamiento de memoria puede aparecer como OutOfMemoryError o como un fallo de lanzamiento o del contenedor. Hay que confirmar la causa en los logs.",
    "source": "Preguntas LRBA.docx, reactivo 29 · Arquitectura Local MX y Guía cap. 4, memoria",
    "origin": "form"
  },
  {
    "id": "lrba-f30",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué herramienta se utiliza para la planificación y orquestación de la cadena Batch (Mallas)?",
    "options": [
      "Git",
      "Control-M",
      "Maven"
    ],
    "answer": [
      1
    ],
    "explanation": "Control-M planifica workflows batch. El material también contempla Cronos para Work.",
    "source": "Preguntas LRBA.docx, reactivo 30 · Planificación de Jobs",
    "origin": "form"
  },
  {
    "id": "lrba-f31",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué archivo describe la configuración Maven del usuario para mirrors y servidores?",
    "options": [
      "pom.xml",
      "settings.xml",
      "application.properties"
    ],
    "answer": [
      1
    ],
    "explanation": "settings.xml ajusta la resolución mediante servidores, perfiles y mirrors. El POM declara las dependencias del proyecto.",
    "source": "Preguntas LRBA.docx, reactivo 31 · Herramientas de desarrollo y Maven Settings Reference",
    "origin": "form"
  },
  {
    "id": "lrba-f33",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué componentes de Kubernetes lanza un job LRBA para procesar los datos?",
    "options": [
      "Un Nodo Maestro y varios Nodos Esclavos.",
      "Un Pod Driver y varios Pod Executors",
      "Un clúster completo de Hadoop."
    ],
    "answer": [
      1
    ],
    "explanation": "La arquitectura descrita ejecuta un Driver y, en clúster, uno o más Executors en pods.",
    "source": "Preguntas LRBA.docx, reactivo 33 · Sesión 1 y Guía §2.1",
    "origin": "form"
  },
  {
    "id": "lrba-f34",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Cuál es la función del Pod Driver en un job LRBA Spark?",
    "options": [
      "Ejecutar todas las transformaciones de datos.",
      "Actuar como orquestador del Spark DAG",
      "Almacenar el historial de logs de Atenea."
    ],
    "answer": [
      1
    ],
    "explanation": "El Driver coordina la ejecución y planifica tareas. Los Executors ejecutan las tareas.",
    "source": "Preguntas LRBA.docx, reactivo 34 · Sesión 1 y Guía §2.1",
    "origin": "form"
  },
  {
    "id": "lrba-f36",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En el modelo de persistencia, ¿qué conector se utiliza para interactuar con archivos en el entorno local o BTS?",
    "options": [
      "JDBC.",
      "Files",
      "HTTP Connector."
    ],
    "answer": [
      1
    ],
    "explanation": "El conector Files maneja archivos del sistema local y del BTS.",
    "source": "Preguntas LRBA.docx, reactivo 36 · Sesión 2, diap. 5 y Guía §2.3",
    "origin": "form"
  },
  {
    "id": "lrba-f42",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué se recomienda revisar siempre en la Consola LRBA para optimizar un job?",
    "options": [
      "El tiempo de compilación de Maven.",
      "El plan de ejecución de Spark",
      "El número de commits en Git."
    ],
    "answer": [
      1
    ],
    "explanation": "El plan de Spark permite identificar scans, filtros, joins e intercambios entre particiones.",
    "source": "Preguntas LRBA.docx, reactivo 42 · Guía §2.1.3 y Arquitectura Local MX",
    "origin": "form"
  },
  {
    "id": "lrba-f43",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Por qué se recomienda descargar registros de base de datos a un fichero Parquet en un proceso separado?",
    "options": [
      "Para evitar bloqueos prolongados en la base de datos durante transformaciones complejas",
      "Porque Spark no puede leer bases de datos directamente.",
      "Para cambiar el idioma de los datos automáticamente."
    ],
    "answer": [
      0
    ],
    "explanation": "Una extracción separada puede acotar el tiempo durante el que el proceso de transformación depende de la base de datos.",
    "source": "Preguntas LRBA.docx, reactivo 43 · Guía §2.1.3 y Sesiones 2–3",
    "origin": "form"
  },
  {
    "id": "lrba-f47",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Para qué sirve el comando lrba run en la CLI?",
    "options": [
      "Para desplegar el job en el entorno de producción.",
      "Para realizar ejecuciones locales de prueba",
      "Para borrar el historial de logs del sistema."
    ],
    "answer": [
      1
    ],
    "explanation": "lrba run ejecuta el job en local con la configuración y versión de arquitectura elegidas.",
    "source": "Preguntas LRBA.docx, reactivo 47 · Herramientas de desarrollo",
    "origin": "form",
    "code": "$ lrba run"
  },
  {
    "id": "lrba-f49",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Cuál es el objetivo de probar los \"Branches\" en una prueba unitaria?",
    "options": [
      "Asegurar que el código suba a la rama correcta de Git.",
      "Probar todas las ramificaciones de estructuras de control como if o switch",
      "Validar la conexión con el servidor de Bitbucket."
    ],
    "answer": [
      1
    ],
    "explanation": "La cobertura de ramas verifica caminos alternativos de decisiones como if y switch.",
    "source": "Preguntas LRBA.docx, reactivo 49 · Arquitectura Local MX, pruebas",
    "origin": "form"
  },
  {
    "id": "lrba-f50",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué aserción de JUnit se utiliza para verificar que un resultado sea exactamente el esperado?",
    "options": [
      "assertTrue()",
      "assertEquals()",
      "assertThrows()"
    ],
    "answer": [
      1
    ],
    "explanation": "assertEquals compara el valor esperado con el obtenido. assertThrows comprueba el tipo de excepción.",
    "source": "Preguntas LRBA.docx, reactivo 50 · JUnit Assertions",
    "origin": "form"
  },
  {
    "id": "lrba-f51",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En JUnit 4, ¿qué anotación ejecuta un método una sola vez antes de todos los tests de la clase?",
    "options": [
      "@Before",
      "@BeforeClass",
      "@Test"
    ],
    "answer": [
      1
    ],
    "explanation": "En JUnit 4 se usa @BeforeClass. En JUnit Jupiter la anotación equivalente es @BeforeAll.",
    "source": "Preguntas LRBA.docx, reactivo 51 · JUnit 4 BeforeClass y JUnit Jupiter",
    "origin": "form"
  },
  {
    "id": "lrba-f55",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué formato almacena MongoDB sus documentos?",
    "options": [
      "BSON",
      "CSV.",
      "Parquet."
    ],
    "answer": [
      0
    ],
    "explanation": "MongoDB almacena documentos BSON, con representación de campos parecida a JSON.",
    "source": "Preguntas LRBA.docx, reactivo 55 · Guía §2.2.3",
    "origin": "form"
  },
  {
    "id": "lrba-f56",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Según la Sesión 2, ¿qué requiere una llamada HTTP del job a una API fuera de la red interna?",
    "options": [
      "No se puede usar para enviar datos (POST).",
      "Debe pasar por el Proxy NextGen si el destino es externo",
      "Solo permite recibir archivos binarios."
    ],
    "answer": [
      1
    ],
    "explanation": "La Sesión 2 indica el uso de Proxy NextGen para APIs fuera de la red interna en el esquema descrito.",
    "source": "Preguntas LRBA.docx, reactivo 56 · Sesión 2, diap. 5",
    "origin": "form"
  },
  {
    "id": "lrba-f57",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En la versión de Couchbase descrita por la Guía LRBA, ¿qué operación de escritura está disponible?",
    "options": [
      "Únicamente borrado físico de documentos.",
      "Operaciones de Upsert (actualizar o insertar) basadas en un campo ID",
      "Solo permite lecturas de vistas (Views)."
    ],
    "answer": [
      1
    ],
    "explanation": "La guía documenta Upsert por identificador para Couchbase. La disponibilidad depende de la versión.",
    "source": "Preguntas LRBA.docx, reactivo 57 · Guía §2.3.2, Couchbase",
    "origin": "form"
  },
  {
    "id": "lrba-f58",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué sucede si un archivo leído por el conector \"Files\" en el BTS no tiene los permisos adecuados (visibilidad privada)?",
    "options": [
      "El job falla con un error de acceso denegado",
      "El conector le otorga permisos automáticamente.",
      "El archivo se borra por seguridad."
    ],
    "answer": [
      0
    ],
    "explanation": "Con la visibilidad y permisos planteados, la lectura falla por falta de autorización.",
    "source": "Preguntas LRBA.docx, reactivo 58 · Sesión 2, BTS y Guía §2.2.1",
    "origin": "form"
  },
  {
    "id": "lrba-g-select",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué cambia en la salida?",
    "options": [
      "Conserva las filas y proyecta dos columnas",
      "Conserva columnas y toma dos filas",
      "Ordena por importe"
    ],
    "answer": [
      0
    ],
    "explanation": "select proyecta columnas. No hay una condición que elimine filas.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.select(\"id\", \"importe\");"
  },
  {
    "id": "lrba-g-filter",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Con importes 50, 100, 130 y NULL, ¿cuáles sobreviven?",
    "options": [
      "130 únicamente",
      "100 y 130",
      "50, 100 y 130"
    ],
    "answer": [
      1
    ],
    "explanation": "geq es mayor o igual. La comparación con NULL produce desconocido y el filtro conserva solo true.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "ventas.filter(col(\"importe\").geq(100));"
  },
  {
    "id": "lrba-g-equals",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué selecciona este filtro?",
    "options": [
      "Países con MX en cualquier parte",
      "Toda la columna pais",
      "Filas cuyo país es exactamente MX"
    ],
    "answer": [
      2
    ],
    "explanation": "equalTo compara el valor. Para buscar una subcadena se puede usar contains.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "clientes.filter(col(\"pais\").equalTo(\"MX\"));"
  },
  {
    "id": "lrba-g-contains",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué valores cumplen la condición?",
    "options": [
      "ana y mariana",
      "ana y Ana",
      "Solo ana"
    ],
    "answer": [
      0
    ],
    "explanation": "contains busca la subcadena literal y distingue mayúsculas y minúsculas.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// nombres: \"ana\", \"Ana\", \"mariana\", \"leo\"\nclientes.filter(col(\"nombre\").contains(\"ana\"));"
  },
  {
    "id": "lrba-g-or",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué filas pasan?",
    "options": [
      "Solo (MX,true)",
      "(MX,true), (PE,true) y (MX,false)",
      "Solo las dos filas activas"
    ],
    "answer": [
      1
    ],
    "explanation": "or acepta filas que cumplen al menos una condición.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// (pais, activo): (MX,true), (PE,true), (MX,false), (PE,false)\nclientes.filter(col(\"pais\").equalTo(\"MX\").or(col(\"activo\")));"
  },
  {
    "id": "lrba-g-and",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué fila se conserva?",
    "options": [
      "(PE,true)",
      "(MX,false)",
      "(MX,true)"
    ],
    "answer": [
      2
    ],
    "explanation": "and exige que ambas expresiones sean verdaderas.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// (pais, activo): (MX,true), (PE,true), (MX,false)\nclientes.filter(col(\"pais\").equalTo(\"MX\").and(col(\"activo\")));"
  },
  {
    "id": "lrba-g-concat",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Con nombre=Ana y apellido=Ruiz, ¿qué contiene nombreCompleto?",
    "options": [
      "Ana Ruiz",
      "AnaRuiz",
      "nombre apellido"
    ],
    "answer": [
      0
    ],
    "explanation": "lit representa un literal. El espacio se concatena entre los valores.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.withColumn(\n    \"nombreCompleto\",\n    concat(col(\"nombre\"), lit(\" \"), col(\"apellido\"))\n);"
  },
  {
    "id": "lrba-g-regex",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué textos devuelve el filtro?",
    "options": [
      "Solo sin error",
      "ERROR y sin error",
      "Solo ERROR"
    ],
    "answer": [
      1
    ],
    "explanation": "rlike busca coincidencias con una expresión regular. (?i) ignora mayúsculas para este patrón.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// textos: \"ERROR\", \"sin error\", \"ok\"\nlogs.filter(col(\"texto\").rlike(\"(?i)error\"));"
  },
  {
    "id": "lrba-g-bean",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Cuál es el propósito de as()?",
    "options": [
      "Crea un fichero por cliente",
      "Elimina valores NULL",
      "Define una vista tipada con el encoder de Cliente"
    ],
    "answer": [
      2
    ],
    "explanation": "El encoder mapea el esquema a un JavaBean compatible. El resultado es Dataset<Cliente>.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Cliente> tipado = filas.as(Encoders.bean(Cliente.class));"
  },
  {
    "id": "lrba-g-replace",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Si importe era 50, ¿cuál es el resultado?",
    "options": [
      "out contiene 60 y ventas conserva 50",
      "Ambos contienen 60",
      "out contiene 50 y ventas contiene 60"
    ],
    "answer": [
      0
    ],
    "explanation": "withColumn devuelve otro Dataset y reemplaza la columna con el nuevo valor en ese resultado.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.withColumn(\"importe\", col(\"importe\").plus(10));"
  },
  {
    "id": "lrba-g-when",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Cuál es la categoría si importe es 100?",
    "options": [
      "ALTO",
      "NORMAL",
      "NULL"
    ],
    "answer": [
      1
    ],
    "explanation": "gt es estrictamente mayor. El 100 entra en otherwise.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "ventas.withColumn(\"tipo\",\n    when(col(\"importe\").gt(100), \"ALTO\").otherwise(\"NORMAL\"));"
  },
  {
    "id": "lrba-g-fill",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué transforma este código?",
    "options": [
      "Elimina filas sin ciudad",
      "Llena todas las columnas numéricas",
      "Rellena los nulos de la columna de texto ciudad"
    ],
    "answer": [
      2
    ],
    "explanation": "El arreglo delimita las columnas objetivo y el valor de relleno es una cadena.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.na().fill(\"SIN_CIUDAD\", new String[] {\"ciudad\"});"
  },
  {
    "id": "lrba-g-drop-null",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué filas elimina?",
    "options": [
      "Filas con id nulo",
      "Toda fila con un nulo en cualquier columna",
      "Filas con el mismo id"
    ],
    "answer": [
      0
    ],
    "explanation": "El arreglo limita la revisión a la columna id.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.na().drop(new String[] {\"id\"});"
  },
  {
    "id": "lrba-g-isnull",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué expresión selecciona filas con fecha NULL?",
    "options": [
      "col(\"fecha\").equalTo(null)",
      "col(\"fecha\").isNull()",
      "col(\"fecha\").isNotNull()"
    ],
    "answer": [
      1
    ],
    "explanation": "isNull comprueba nulos. La igualdad SQL ordinaria con NULL no devuelve true.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.filter(/* expresión */);"
  },
  {
    "id": "lrba-g-avg",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Con valores 10, NULL y 20, ¿qué devuelve el promedio?",
    "options": [
      "10",
      "30",
      "15"
    ],
    "answer": [
      2
    ],
    "explanation": "avg ignora NULL y divide la suma de los valores conocidos entre dos.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.agg(avg(\"importe\").alias(\"media\"));"
  },
  {
    "id": "lrba-g-count-null",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Cuáles son los conteos para los importes [10, NULL, 20]?",
    "options": [
      "filas=3, informados=2",
      "filas=2, informados=2",
      "filas=3, informados=3"
    ],
    "answer": [
      0
    ],
    "explanation": "El literal existe en cada fila. count(importe) ignora los NULL.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "ventas.agg(count(lit(1)).alias(\"filas\"), count(\"importe\").alias(\"informados\"));"
  },
  {
    "id": "lrba-g-groupby",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Hay dos ventas MX y una PE. ¿Cuántas filas devuelve?",
    "options": [
      "Tres",
      "Dos",
      "Una"
    ],
    "answer": [
      1
    ],
    "explanation": "groupBy genera un grupo por país. El count agrupado produce una fila por grupo.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.groupBy(\"pais\").count();"
  },
  {
    "id": "lrba-g-inner",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué ids quedan en la salida?",
    "options": [
      "1, 2 y 3",
      "1 y 2",
      "Solo 2"
    ],
    "answer": [
      2
    ],
    "explanation": "join con nombre de columna y sin tipo explícito hace inner join por esa clave.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// pedidos: ids 1, 2; clientes: ids 2, 3\npedidos.join(clientes, \"id\");"
  },
  {
    "id": "lrba-g-left",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué filas de pedidos se conservan?",
    "options": [
      "1 y 2, con datos de cliente nulos para 1",
      "Solo 2",
      "2 y 3"
    ],
    "answer": [
      0
    ],
    "explanation": "Un left join conserva el lado izquierdo completo y rellena con NULL cuando no hay coincidencia.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// pedidos: ids 1, 2; clientes: ids 2, 3\npedidos.join(clientes, new String[] {\"id\"}, \"left\");"
  },
  {
    "id": "lrba-g-anti",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Cuál es el conjunto de ids resultante?",
    "options": [
      "1 y 3",
      "Solo 2",
      "1, 2 y 3"
    ],
    "answer": [
      1
    ],
    "explanation": "left_anti conserva las filas de la izquierda sin correspondencia a la derecha.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// pedidos: ids 1, 2, 3; clientes: ids 1, 3\npedidos.join(clientes, new String[] {\"id\"}, \"left_anti\");"
  },
  {
    "id": "lrba-g-union",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Ambos datasets tienen el mismo esquema y contienen una fila idéntica cada uno. ¿Cuántas filas quedan?",
    "options": [
      "Una",
      "Cero",
      "Dos"
    ],
    "answer": [
      2
    ],
    "explanation": "Dataset.union concatena sin deduplicar, como UNION ALL.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = a.union(b);"
  },
  {
    "id": "lrba-g-union-name",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "A tiene columnas id, pais. B las tiene en orden pais, id. ¿Cómo une por nombre?",
    "options": [
      "a.unionByName(b)",
      "a.union(b)",
      "a.join(b, \"id\")"
    ],
    "answer": [
      0
    ],
    "explanation": "unionByName alinea columnas por nombre. union alinea por posición.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = /* completar */;"
  },
  {
    "id": "lrba-g-drop-columns",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué elimina esta operación?",
    "options": [
      "Filas con teléfono nulo",
      "La columna telefono",
      "Todos los clientes duplicados"
    ],
    "answer": [
      1
    ],
    "explanation": "drop(String) elimina una columna por nombre. na().drop() actúa sobre filas con valores faltantes.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.drop(\"telefono\");"
  },
  {
    "id": "lrba-g-distinct",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Sobre qué compara duplicados distinct()?",
    "options": [
      "Solo país",
      "Solo ciudad",
      "Sobre los pares país y ciudad"
    ],
    "answer": [
      2
    ],
    "explanation": "distinct considera la fila completa tal como queda tras el select.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.select(\"pais\", \"ciudad\").distinct();"
  },
  {
    "id": "lrba-g-dedup",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Para un id con varias fechas, ¿se garantiza conservar la más reciente?",
    "options": [
      "No hay garantía de qué fila queda para ese id",
      "Sí, elige la última por fecha",
      "Sí, conserva todas con la fecha más reciente"
    ],
    "answer": [
      0
    ],
    "explanation": "Se deduplica por id. Para elegir la más reciente usa un criterio explícito y resuelve empates.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = clientes.dropDuplicates(\"id\");"
  },
  {
    "id": "lrba-g-sort",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué orden está solicitado?",
    "options": [
      "Importe ascendente e id descendente",
      "Importe descendente e id ascendente en empates",
      "Únicamente por id"
    ],
    "answer": [
      1
    ],
    "explanation": "El segundo criterio desempata filas con el mismo importe.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.orderBy(col(\"importe\").desc(), col(\"id\").asc());"
  },
  {
    "id": "lrba-g-partition",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué hace esta expresión?",
    "options": [
      "Crea 12 columnas pais",
      "Crea un directorio por país",
      "Pide 12 particiones por hash de pais, con shuffle"
    ],
    "answer": [
      2
    ],
    "explanation": "La redistribución agrupa por hash de la clave. Una clave muy frecuente puede quedar concentrada.",
    "source": "Guia-LRBA.pdf · cap. 4 · Particionado y Dataset JavaDoc",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.repartition(12, col(\"pais\"));"
  },
  {
    "id": "lrba-g-coalesce",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Si el Dataset tiene 12 particiones, ¿qué busca este código?",
    "options": [
      "Reducir a 3 particiones normalmente sin shuffle",
      "Aumentar el paralelismo a 36 particiones",
      "Crear una columna de tipo triple"
    ],
    "answer": [
      0
    ],
    "explanation": "coalesce reduce particiones agrupando las existentes. Puede concentrar el trabajo.",
    "source": "Guia-LRBA.pdf · cap. 4 · Particionado y Dataset JavaDoc",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.coalesce(3);"
  },
  {
    "id": "lrba-g-lazy",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué línea solicita el resultado al motor?",
    "options": [
      "La declaración del filtro",
      "out.count()",
      "Ambas materializan toda la salida"
    ],
    "answer": [
      1
    ],
    "explanation": "El filtro construye el plan. count ejecuta el plan para obtener el conteo y activa el trabajo necesario.",
    "source": "Guia-LRBA.pdf · §2.1 · Evaluación diferida",
    "origin": "guia2",
    "code": "Dataset<Row> out = ventas.filter(col(\"importe\").gt(0));\nlong total = out.count();"
  },
  {
    "id": "lrba-g-explain",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué consulta este código fuera del Transformer productivo?",
    "options": [
      "Cantidad final por país",
      "Permisos sobre BTS",
      "Los planes lógico y físico, entre otros detalles"
    ],
    "answer": [
      2
    ],
    "explanation": "explain(true) muestra información del plan. No devuelve los grupos como datos.",
    "source": "Guia-LRBA.pdf · §2.1.3 · Plan de ejecución",
    "origin": "guia2",
    "code": "ventas.groupBy(\"pais\").count().explain(true);"
  },
  {
    "id": "lrba-g-broadcast",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué intenta indicar este código a Spark?",
    "options": [
      "Distribuir el dataset pequeño paises para apoyar un broadcast join",
      "Cambiar facturas a Parquet",
      "Ordenar paises por tamaño"
    ],
    "answer": [
      0
    ],
    "explanation": "broadcast indica que paises es candidato para distribuirse a los ejecutores. El tipo de join y las restricciones del plan importan. La regla Sonar de hint es independiente.",
    "source": "Guia-LRBA.pdf · §2.1.3 · Joins y Spark SQL Hints",
    "origin": "guia2",
    "code": "Dataset<Row> out = facturas.join(broadcast(paises), \"pais\");"
  },
  {
    "id": "lrba-g-lower",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué nombres cumplen la condición?",
    "options": [
      "Solo Ana",
      "Ana y ANA",
      "Los tres"
    ],
    "answer": [
      1
    ],
    "explanation": "lower normaliza mayúsculas y la comparación exacta excluye Anabel.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "// nombres: \"Ana\", \"ANA\", \"Anabel\"\nclientes.filter(lower(col(\"nombre\")).equalTo(\"ana\"));"
  },
  {
    "id": "lrba-g-capture",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué valor produce para la entrada \"MX-123\"?",
    "options": [
      "MX",
      "MX-123",
      "123"
    ],
    "answer": [
      2
    ],
    "explanation": "El índice 1 pide el primer grupo de captura, que contiene los dígitos.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "clientes.select(regexp_extract(col(\"folio\"), \"^[A-Z]+-([0-9]+)$\", 1));"
  },
  {
    "id": "lrba-g-max",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué retorna max(\"importe\") sobre 8, 22 y NULL?",
    "options": [
      "22",
      "NULL",
      "30"
    ],
    "answer": [
      0
    ],
    "explanation": "max omite NULL y devuelve el mayor valor no nulo.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "ventas.agg(max(\"importe\").alias(\"mayor\"));"
  },
  {
    "id": "lrba-g-clip",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué filas se retornan como máximo?",
    "options": [
      "Exactamente 5 aunque la entrada esté vacía",
      "Hasta 5, sin garantía de cuáles si falta orden",
      "Todas las filas con id menor que 5"
    ],
    "answer": [
      1
    ],
    "explanation": "limit limita cantidad y no implica criterio de orden.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> sample = ventas.limit(5);"
  },
  {
    "id": "lrba-g-schema",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué se puede deducir de rows en Java?",
    "options": [
      "Cada elemento es un bean Cliente",
      "Cada elemento es una cadena JSON",
      "Cada elemento se representa como Row y el Dataset posee un esquema"
    ],
    "answer": [
      2
    ],
    "explanation": "En Java, un DataFrame se representa como Dataset<Row> y organiza columnas con un esquema.",
    "source": "Guia-LRBA.pdf · §4 · Spark 3.5 Java API",
    "origin": "guia2",
    "code": "Dataset<Row> rows = spark.read().parquet(ruta);"
  },
  {
    "id": "lrba-g-transform-map",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Entró el alias raw y el Target está registrado como clean. ¿Qué clave debe usar el resultado?",
    "options": [
      "\"clean\"",
      "\"raw\"",
      "El nombre físico del archivo"
    ],
    "answer": [
      0
    ],
    "explanation": "El mapa de entrada usa aliases de los Sources. El de salida usa aliases de los Targets.",
    "source": "Guia-LRBA.pdf · §2.3.1 y ¿Qué es LRBA? · Transformer",
    "origin": "guia2",
    "code": "Dataset<Row> ventas = input.get(\"raw\");\nreturn Map.of(/* clave */, ventas.filter(col(\"importe\").gt(0)));"
  },
  {
    "id": "lrba-g-action-set",
    "topic": "spark",
    "type": "multiple",
    "difficulty": "Intermedia",
    "question": "En Spark, ¿qué llamadas son acciones? Marca todas las correctas.",
    "options": [
      "select",
      "count",
      "filter",
      "first"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "count y first solicitan resultados. select y filter construyen otro plan.",
    "source": "Guia-LRBA.pdf · §2.1 · Evaluación diferida",
    "origin": "guia2",
    "code": "ventas.select(\"id\");\nventas.count();\nventas.filter(col(\"id\").isNotNull());\nventas.first();"
  },
  {
    "id": "lrba-g-match-java",
    "topic": "java",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué imprime Java?",
    "options": [
      "true",
      "PRE ERROR POST",
      "false"
    ],
    "answer": [
      2
    ],
    "explanation": "String.matches intenta hacer coincidir toda la cadena. El patrón ignora mayúsculas pero no cubre el texto anterior y posterior.",
    "source": "Preguntas examen LRBA · regex y Java String API",
    "origin": "support",
    "code": "String texto = \"PRE ERROR POST\";\nSystem.out.println(texto.matches(\"(?i)error\"));"
  },
  {
    "id": "lrba-g-matcher-java",
    "topic": "java",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué imprime este fragmento?",
    "options": [
      "true",
      "false",
      "Error de compilación"
    ],
    "answer": [
      0
    ],
    "explanation": "Matcher.find busca una subcadena coincidente. CASE_INSENSITIVE aplica la comparación sin distinguir mayúsculas ASCII.",
    "source": "Preguntas examen LRBA · regex y Java Pattern API",
    "origin": "support",
    "code": "Pattern p = Pattern.compile(\"error\", Pattern.CASE_INSENSITIVE);\nSystem.out.println(p.matcher(\"PRE ERROR POST\").find());"
  },
  {
    "id": "lrba-g-interface-java",
    "topic": "java",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué declaración compila?",
    "options": [
      "interface B implements A {}",
      "interface B extends A {}",
      "interface B extends Base {}"
    ],
    "answer": [
      1
    ],
    "explanation": "Una interfaz extiende interfaces. Una clase implementa interfaces.",
    "source": "Preguntas examen LRBA · interfaces y Java JLS §9.1.3",
    "origin": "support",
    "code": "interface A {}\nabstract class Base {}\n// Inserta aquí una declaración de B."
  },
  {
    "id": "lrba-g-interface-multi",
    "topic": "java",
    "type": "multiple",
    "difficulty": "Intermedia",
    "question": "¿Qué dos declaraciones son válidas?",
    "options": [
      "interface X extends Base {}",
      "class Y extends Base implements A, B {}",
      "interface Z implements A {}",
      "interface W extends A, B {}"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "La clase puede extender Base e implementar A y B. Una interfaz puede extender varias interfaces.",
    "source": "Preguntas examen LRBA · interfaces y Java JLS §9.1.3",
    "origin": "support",
    "code": "interface A {}\ninterface B {}\nabstract class Base {}"
  },
  {
    "id": "lrba-g-etl",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué orden se organiza ETL?",
    "options": [
      "Transformar, cargar, extraer",
      "Extraer, transformar, cargar",
      "Cargar, extraer, transformar"
    ],
    "answer": [
      1
    ],
    "explanation": "Se leen entradas, se aplican reglas y se escribe el resultado en el destino.",
    "source": "Guia-LRBA.pdf · §1.4 y §2.3",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-batch",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Cuál es un caso natural para el procesamiento batch de LRBA?",
    "options": [
      "Responder cada pulsación de una interfaz web",
      "Calcular al cierre un resumen de millones de transacciones",
      "Dibujar una pantalla móvil"
    ],
    "answer": [
      1
    ],
    "explanation": "Batch procesa conjuntos de datos como un lote.",
    "source": "Guia-LRBA.pdf · §1.3 y Sesión 1",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-executor",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué responsabilidad tienen los Executors?",
    "options": [
      "Ejecutar las tareas que les asigna el Driver",
      "Crear el repositorio Git",
      "Definir los permisos BTS"
    ],
    "answer": [
      0
    ],
    "explanation": "Los Executors ejecutan tareas y pueden conservar datos intermedios.",
    "source": "Guia-LRBA.pdf · §2.1 · Spark",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-rdd",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué caracteriza a un RDD?",
    "options": [
      "Una colección mutable en el Driver",
      "Un formato de archivo columnar",
      "Una colección distribuida y particionada con tolerancia a fallos"
    ],
    "answer": [
      2
    ],
    "explanation": "La recuperación puede apoyarse en el linaje de transformaciones.",
    "source": "Guia-LRBA.pdf · §1.5 · RDD y Spark RDD Guide",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-dag",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué representa un DAG en la planificación de Spark?",
    "options": [
      "Dependencias entre operaciones, sin ciclos",
      "Una tabla única por executor",
      "Una lista de ramas Git"
    ],
    "answer": [
      0
    ],
    "explanation": "El grafo permite organizar transformaciones y dependencias antes de ejecutar.",
    "source": "Guia-LRBA.pdf · §2.1 · Spark y DAG",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-shuffle",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué describe un shuffle?",
    "options": [
      "Compilación de clases",
      "Redistribución de datos entre particiones",
      "Registro de un Target"
    ],
    "answer": [
      1
    ],
    "explanation": "Operaciones por clave pueden requerir intercambio de datos, red y disco.",
    "source": "Guia-LRBA.pdf · §2.1.3 · Plan de ejecución",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-skew",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Una región concentra casi todos los registros. ¿Qué problema puede persistir al reparticionar por región?",
    "options": [
      "Cambio automático a CSV",
      "Pérdida de todas las filas",
      "Una partición mucho más grande que las demás"
    ],
    "answer": [
      2
    ],
    "explanation": "La misma clave se agrupa junta. Reparticionar por una clave sesgada no divide por sí solo esa clave.",
    "source": "Guia-LRBA.pdf · cap. 4 · Particionado y memoria",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-filter-early",
    "topic": "spark",
    "type": "multiple",
    "difficulty": "Fundamental",
    "question": "¿Qué dos cambios reducen datos antes de un join si preservan la lógica?",
    "options": [
      "Proyectar únicamente columnas necesarias",
      "Añadir columnas que no se usan",
      "Filtrar previamente filas que no pueden contribuir",
      "Forzar un collect() de todas las filas"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Proyectar reduce anchura y filtrar reduce el número de filas. Cuidado con mover filtros si cambia la semántica de un outer join.",
    "source": "Guia-LRBA.pdf · §2.1.3 · Optimización",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-archive",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué diferencia de propósito tienen BTS y Archive?",
    "options": [
      "BTS para intercambio temporal y Archive para conservación según políticas",
      "BTS para compilación y Archive para ejecutar Spark",
      "BTS para paquetes Java y Archive para dependencias Maven"
    ],
    "answer": [
      0
    ],
    "explanation": "Los dos cumplen funciones distintas en el ciclo de los datos.",
    "source": "Guia-LRBA.pdf · §2.2.1 · Almacenamiento de objetos",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-jdbc",
    "topic": "data",
    "type": "multiple",
    "difficulty": "Fundamental",
    "question": "Según la Sesión 2, ¿qué dos motores se integran por JDBC?",
    "options": [
      "MongoDB",
      "Oracle",
      "DB2",
      "Elasticsearch"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "La sesión describe Oracle y DB2 como persistencias relacionales con integración JDBC.",
    "source": "Guia-LRBA.pdf · §2.2.2 y Sesión 2, diap. 5",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-http",
    "topic": "data",
    "type": "multiple",
    "difficulty": "Fundamental",
    "question": "¿Qué opciones de autenticación enumera la Sesión 2 para el conector HTTP? Marca todas las correctas.",
    "options": [
      "OAuth",
      "mTLS",
      "Básica",
      "Alias del Dataset"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "La diapositiva enumera OAuth, mTLS y básica. El mecanismo aplicable depende del servicio.",
    "source": "Guia-LRBA.pdf · §2.3.3 y Sesión 2, diap. 5",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-config",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué valor de un Source identifica al Dataset en el mapa del Transformer?",
    "options": [
      "serviceName",
      "alias",
      "physicalName"
    ],
    "answer": [
      1
    ],
    "explanation": "alias es la clave lógica. physicalName identifica la tabla, colección o recurso según el conector.",
    "source": "Guia-LRBA.pdf · §2.3 y ¿Qué es LRBA?",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-targets",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿En qué método se registran los destinos?",
    "options": [
      "registerTransform()",
      "registerSources()",
      "registerTargets()"
    ],
    "answer": [
      2
    ],
    "explanation": "registerTargets() configura dónde se escribe la salida.",
    "source": "Guia-LRBA.pdf · §2.3 y LRBA Spark - Ejecución local",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-planifier",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "Según Planificación de Jobs, ¿qué afirmación es correcta?",
    "options": [
      "Cronos para Work y Control-M para Work y Live",
      "Cronos para Live y Control-M solo para Work",
      "Los dos exclusivamente para Live"
    ],
    "answer": [
      0
    ],
    "explanation": "El documento indica que Cronos se usa en Work y Control-M en ambos entornos.",
    "source": "Guia-LRBA.pdf · §2.3.4 y Planificación de Jobs",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-runid",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué dato permite correlacionar logs de una ejecución específica?",
    "options": [
      "La versión de Java por sí sola",
      "El runId",
      "El número de columnas del Dataset"
    ],
    "answer": [
      1
    ],
    "explanation": "El runId identifica la ejecución y ayuda a restringir la búsqueda en Atenea.",
    "source": "Guia-LRBA.pdf · §2.3.5 y Job logs",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-pipeline",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Dónde se consulta el workflow según el capítulo 3 de la guía?",
    "options": [
      "En BTS",
      "En la matriz de dependencias Maven",
      "En GitHub Actions, para el flujo mostrado"
    ],
    "answer": [
      2
    ],
    "explanation": "La guía ilustra GitHub Actions. Otros documentos muestran Bitbucket/Jenkins, de modo que la herramienta depende del flujo y versión.",
    "source": "Guia-LRBA.pdf · §3.3 y Job logs",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-static",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué caso encaja con un recurso estático de un job?",
    "options": [
      "Un fichero de referencia que el job necesita para procesar",
      "El conjunto final de filas transformadas",
      "Un pod executor"
    ],
    "answer": [
      0
    ],
    "explanation": "Los recursos estáticos permiten suministrar archivos auxiliares de referencia.",
    "source": "Guia-LRBA.pdf · §3 y Recursos Staticos del LRBA",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-sonar",
    "topic": "test",
    "type": "multiple",
    "difficulty": "Fundamental",
    "question": "¿Qué tres llamadas de Dataset aparecen como no permitidas en las reglas Sonar compartidas?",
    "options": [
      "show()",
      "first()",
      "collect()",
      "write()"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "show, collect y write están en la lista de prohibiciones. first está en la lista de advertencias.",
    "source": "Guia-LRBA.pdf · cap. 4 · Reglas Sonar y Reglas Sonar.docx",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-arrange",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué verifica mejor un Transformer que filtra por status OK?",
    "options": [
      "Solo que arrancó el Executor",
      "Preparar entradas OK y no OK y comparar las filas de salida",
      "Medir únicamente cuántos métodos existen"
    ],
    "answer": [
      1
    ],
    "explanation": "Un conjunto pequeño y conocido permite verificar que se incluyen las filas correctas y se excluyen las demás.",
    "source": "Guia-LRBA.pdf · cap. 4 · Pruebas y Arquitectura Local MX",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-facade",
    "topic": "java",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué busca el patrón Facade?",
    "options": [
      "Exponer una interfaz simple hacia un subsistema",
      "Forzar varios objetos globales",
      "Dividir una tabla por clave"
    ],
    "answer": [
      0
    ],
    "explanation": "Facade unifica operaciones detrás de una interfaz de uso más sencilla.",
    "source": "Preguntas examen LRBA · patrones",
    "origin": "support"
  },
  {
    "id": "lrba-g-singleton",
    "topic": "java",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué busca el patrón Singleton?",
    "options": [
      "Hacer que cada llamada cree un objeto",
      "Controlar que la clase tenga una única instancia en el ámbito previsto",
      "Ejecutar un join en cada Executor"
    ],
    "answer": [
      1
    ],
    "explanation": "Singleton controla la creación y el acceso a una instancia. En Spark cada proceso tiene su propio ámbito de ejecución.",
    "source": "Preguntas examen LRBA · patrones",
    "origin": "support"
  },
  {
    "id": "lrba-g-show",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Para qué sirve Dataset.show() en un entorno de inspección de Spark?",
    "options": [
      "Mostrar una muestra tabular de las filas",
      "Guardar los datos en BTS",
      "Cambiar el esquema"
    ],
    "answer": [
      0
    ],
    "explanation": "show imprime filas para inspección. Las reglas Sonar del Transformer LRBA prohíben su uso allí.",
    "source": "Guia-LRBA.pdf · §4 · Spark Java API y Reglas Sonar",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-source-target",
    "topic": "lrba",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué debe devolver transform al escribir dos resultados distintos?",
    "options": [
      "Un mapa nombrado con los aliases de los dos Targets",
      "Un valor booleano por Source",
      "Un único Dataset sin alias"
    ],
    "answer": [
      0
    ],
    "explanation": "Cada salida se asocia al alias del Target correspondiente.",
    "source": "Guia-LRBA.pdf · §2.3 y ¿Qué es LRBA?",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-files",
    "topic": "data",
    "type": "multiple",
    "difficulty": "Fundamental",
    "question": "¿Qué formatos enumera la Sesión 2 para Files? Marca todas las correctas.",
    "options": [
      "Parquet",
      "CSV",
      "Texto plano",
      "Una conexión JDBC"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "La diapositiva también lista COBOL EBCDIC. JDBC es otro conector.",
    "source": "Guia-LRBA.pdf · §2.3.2 y Sesión 2, diap. 5",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-spill",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué describe spill en un procesamiento Spark?",
    "options": [
      "Guardar datos intermedios en disco cuando la memoria no alcanza",
      "Volver a generar el scaffold del job",
      "Cambiar las credenciales del Source"
    ],
    "answer": [
      0
    ],
    "explanation": "Spark puede descargar datos intermedios a disco en operaciones como ordenaciones o agregaciones.",
    "source": "Guia-LRBA.pdf · cap. 4 · Rendimiento y memoria",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-local-write",
    "topic": "data",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En el ejemplo local, ¿qué expresa el marcador _SUCCESS?",
    "options": [
      "Que el archivo CSV contiene solo filas correctas",
      "Que terminó correctamente la escritura del job de Spark en el destino",
      "Que se aprobó la cobertura de pruebas"
    ],
    "answer": [
      1
    ],
    "explanation": "El marcador de éxito es un indicador de la escritura. Los registros están en los archivos de parte.",
    "source": "LRBA Spark - Ejecución local, salida CSV",
    "origin": "support"
  },
  {
    "id": "lrba-g-junit5",
    "topic": "test",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En JUnit Jupiter, ¿qué anotación cumple el papel de @BeforeClass de JUnit 4?",
    "options": [
      "@BeforeEach",
      "@Test",
      "@BeforeAll"
    ],
    "answer": [
      2
    ],
    "explanation": "@BeforeAll se ejecuta una vez antes de las pruebas de la clase. @BeforeEach se ejecuta antes de cada prueba.",
    "source": "Guia-LRBA.pdf · cap. 4 · Pruebas y JUnit Jupiter",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-compare",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué representa Dataset<T> en Spark Java?",
    "options": [
      "Una colección distribuida cuyos elementos se representan con el tipo T",
      "Un mapa mutable local al Driver",
      "Un archivo que ya se escribió en el destino"
    ],
    "answer": [
      0
    ],
    "explanation": "Dataset<T> combina un plan de Spark con una representación de filas u objetos a través de un encoder.",
    "source": "Guia-LRBA.pdf · §4 y Spark Dataset JavaDoc",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-deployment",
    "topic": "ops",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "¿Qué se crea al seguir el flujo de creación de un Job en Ether descrito en la guía?",
    "options": [
      "Únicamente un directorio de logs",
      "Un recurso LRBA y un repositorio con el scaffold",
      "Un usuario DB2 por cada Executor"
    ],
    "answer": [
      1
    ],
    "explanation": "El flujo documentado genera el recurso y su base de código.",
    "source": "Guia-LRBA.pdf · §3.1 y Desarrollo en Consola Ether",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-partition-ignored",
    "topic": "spark",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Si no se asignan estos resultados, ¿los Datasets iniciales quedan reparticionados?",
    "options": [
      "Sí, los dos objetos cambian en el sitio",
      "No, repartition devuelve nuevos Datasets",
      "Solo cambia el primer objeto"
    ],
    "answer": [
      1
    ],
    "explanation": "La captura muestra llamadas sin asignación. En Java, conserva el Dataset devuelto para que el nuevo particionado forme parte del plan que se usa.",
    "source": "Preguntas examen LRBA.pdf, pág. 1 · Dataset JavaDoc",
    "origin": "support",
    "code": "peliculas.repartition(200, col(\"titulo\"));\ncalificaciones.repartition(200, col(\"titulo\"));"
  },
  {
    "id": "lrba-g-validate-rows",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Una fila incumple ambas reglas. ¿Cuántas veces aparece en errores por esa fila de entrada?",
    "options": [
      "0",
      "1",
      "2"
    ],
    "answer": [
      2
    ],
    "explanation": "Se emite una copia por cada filtro satisfecho. union conserva duplicados. El ejercicio adapta las ramas de la captura.",
    "source": "Preguntas examen LRBA.pdf, pág. 3 · Dataset JavaDoc",
    "origin": "support",
    "code": "Dataset<Row> regla1 = datos.filter(col(\"campo1\").equalTo(\"0182\"));\nDataset<Row> regla2 = datos.filter(col(\"campo2\").equalTo(\"000003\"));\nDataset<Row> errores = regla1.union(regla2);"
  },
  {
    "id": "lrba-g-http-source",
    "topic": "data",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "¿Qué elemento conecta la definición del Source con la clase que procesa respuestas HTTP?",
    "options": [
      "alias(\"personas\")",
      "apiReaderClass(ApiProvider.class)",
      "schema(...)"
    ],
    "answer": [
      1
    ],
    "explanation": "apiReaderClass referencia la implementación lectora en el ejemplo de la fuente. El alias identifica la entrada y el esquema describe sus datos.",
    "source": "Preguntas examen LRBA.pdf, pág. 2 y Guía §2.3.3, ejemplo adaptado",
    "origin": "support",
    "code": "return SourcesList.builder()\n    .add(Source.Http.builder()\n        .alias(\"personas\")\n        .schema(Encoders.bean(Persona.class).schema())\n        .url(url)\n        .apiReaderClass(ApiProvider.class)\n        .build())\n    .build();"
  },
  {
    "id": "lrba-g-aggregate-lazy",
    "topic": "dataset",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "Aunque la tabla de apuntes pone agg y avg entre las acciones, ¿qué sucede aquí?",
    "options": [
      "Se devuelve un plan de agregación. Una acción posterior solicita el resultado.",
      "avg lee toda la entrada en el Driver.",
      "agg devuelve un double inmediatamente."
    ],
    "answer": [
      0
    ],
    "explanation": "avg construye una expresión Column y Dataset.agg devuelve un Dataset<Row> con el plan de agregación.",
    "source": "Preguntas examen LRBA.pdf, pág. 6 · Dataset JavaDoc",
    "origin": "support",
    "code": "Dataset<Row> resultado = ventas.agg(avg(\"importe\").alias(\"media\"));"
  },
  {
    "id": "lrba-g-memory-fraction",
    "topic": "spark",
    "type": "single",
    "difficulty": "Fundamental",
    "question": "En Spark 3.5, ¿sobre qué base se aplica el valor por defecto de spark.memory.fraction?",
    "options": [
      "Sobre toda la memoria del nodo",
      "Sobre el heap de la JVM menos 300 MiB",
      "Sobre el disco disponible"
    ],
    "answer": [
      1
    ],
    "explanation": "El valor por defecto es 0.6 y la base excluye una reserva de 300 MiB. Describe memoria de ejecución y almacenamiento y no toda la memoria del contenedor.",
    "source": "Guia-LRBA.pdf · §4.11 · Spark 3.5 Tuning",
    "origin": "guia2"
  },
  {
    "id": "lrba-g-test-fixture",
    "topic": "test",
    "type": "single",
    "difficulty": "Intermedia",
    "question": "En el ejemplo de pruebas de la guía, ¿qué prepara la primera instrucción?",
    "options": [
      "El Dataset de entrada con filas de prueba",
      "El despliegue del job en Ether",
      "La cobertura de ramas en JaCoCo"
    ],
    "answer": [
      0
    ],
    "explanation": "La utilidad del ejemplo de LRBASparkTest construye datos controlados. El Transformer se ejecuta después.",
    "source": "Guia-LRBA.pdf · §4.5 · Prueba unitaria de un Transformer",
    "origin": "guia2",
    "code": "Dataset<Row> entrada = targetDataToDataset(List.of(ok, error), MiFila.class);\nvar salida = transformer.transform(Map.of(\"inputAlias\", entrada));"
  }
];
