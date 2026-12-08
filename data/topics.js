const TOPICS = [
  {
    "id": "lrba",
    "title": "Fundamentos y flujo",
    "shortTitle": "Arquitectura LRBA",
    "tag": "Arquitectura LRBA",
    "color": "#71e6ba",
    "summary": "Un job organiza entradas, lógica y destinos.",
    "bullets": [
      "LRBA",
      "ETL",
      "Builder y Transformer"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "LRBA",
        "explanation": "Runtime de Ether para procesos batch distribuidos con Spark.",
        "memory": "Runtime batch en Ether",
        "trap": "Spark es el motor de procesamiento.",
        "quickFacts": []
      },
      {
        "term": "ETL",
        "explanation": "Extrae entradas, transforma datos y carga resultados.",
        "memory": "Entrada → transformación → salida",
        "trap": "Las fases no son capas de un servicio REST.",
        "quickFacts": []
      },
      {
        "term": "Builder y Transformer",
        "explanation": "El Builder registra Sources, Transform y Targets. El Transformer concentra las reglas sobre los Datasets.",
        "memory": "Builder configura. Transformer transforma.",
        "trap": "El alias del Source es la clave de entrada y el del Target es la clave de salida.",
        "quickFacts": []
      },
      {
        "term": "JSPRK",
        "explanation": "Tipo de recurso de Job Spark en el flujo de creación de LRBA.",
        "memory": "JSPRK → Job Spark",
        "trap": "La configuración de despliegue es propia de cada entorno.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "spark",
    "title": "Ejecución y rendimiento",
    "shortTitle": "Spark y rendimiento",
    "tag": "Spark y rendimiento",
    "color": "#73b9ff",
    "summary": "Lee el plan antes de ajustar el particionado.",
    "bullets": [
      "Driver y Executors",
      "Lazy evaluation",
      "Shuffle y skew"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "Driver y Executors",
        "explanation": "El Driver coordina el plan y los Executors corren las tareas en las particiones.",
        "memory": "Driver coordina. Executor ejecuta.",
        "trap": "Descargar un Dataset completo puede saturar el Driver.",
        "quickFacts": []
      },
      {
        "term": "Lazy evaluation",
        "explanation": "Transformaciones como filter o select construyen un plan. Una acción como count pide el resultado.",
        "memory": "Plan primero, acción después.",
        "trap": "El count agrupado devuelve un Dataset. count sobre Dataset devuelve un número.",
        "quickFacts": []
      },
      {
        "term": "Shuffle y skew",
        "explanation": "Un shuffle redistribuye datos. El skew concentra una parte de la carga en ciertas particiones.",
        "memory": "Revisa exchanges y tareas desbalanceadas.",
        "trap": "Reparticionar por una clave con skew puede conservar el desbalance.",
        "quickFacts": []
      },
      {
        "term": "Repartition y coalesce",
        "explanation": "repartition redistribuye con shuffle. coalesce reduce particiones normalmente sin shuffle.",
        "memory": "Redistribuir o reducir.",
        "trap": "El número de particiones y el rendimiento dependen del plan.",
        "quickFacts": []
      },
      {
        "term": "Plan físico",
        "explanation": "explain permite inspeccionar estrategias de join, intercambios y scans.",
        "memory": "Inspecciona el plan.",
        "trap": "El orden textual del join no garantiza una estrategia física.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "dataset",
    "title": "Transformaciones y código",
    "shortTitle": "API Dataset",
    "tag": "API Dataset",
    "color": "#b4a1fc",
    "summary": "Practica filtros, columnas, agregaciones y cruces.",
    "bullets": [
      "Dataset y DataFrame",
      "select y filter",
      "Nulos"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "Dataset y DataFrame",
        "explanation": "En Java un DataFrame se representa como Dataset<Row>. Con as y un encoder compatible puedes obtener Dataset<T>.",
        "memory": "Row genérico, bean tipado.",
        "trap": "Una columna y una fila son unidades diferentes.",
        "quickFacts": []
      },
      {
        "term": "select y filter",
        "explanation": "select proyecta columnas. filter conserva filas que cumplen la condición.",
        "memory": "Proyectar columnas, filtrar filas.",
        "trap": "Una comparación con NULL puede ser desconocida. Usa isNull para detectarlo.",
        "quickFacts": []
      },
      {
        "term": "Nulos",
        "explanation": "na().fill rellena y na().drop quita filas con valores faltantes según los parámetros.",
        "memory": "fill rellena, drop descarta.",
        "trap": "drop por nombre sobre Dataset elimina una columna.",
        "quickFacts": []
      },
      {
        "term": "Joins",
        "explanation": "inner exige coincidencia. left conserva todas las filas de la izquierda. left_anti conserva solo las que quedan sin pareja.",
        "memory": "Inner coincide. Left conserva. Anti excluye coincidencias.",
        "trap": "Una clave repetida a la derecha puede multiplicar filas.",
        "quickFacts": []
      },
      {
        "term": "Union y distinct",
        "explanation": "union añade filas por posición. unionByName alinea por nombre. distinct deduplica la fila completa.",
        "memory": "Primero alinea, luego deduplica si hace falta.",
        "trap": "union conserva duplicados.",
        "quickFacts": []
      },
      {
        "term": "Regex",
        "explanation": "rlike busca una coincidencia por patrón. En Java, String.matches evalúa toda la cadena.",
        "memory": "rlike busca, matches exige cadena completa.",
        "trap": "(?i) cambia sensibilidad a mayúsculas, no el alcance del patrón.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "data",
    "title": "Persistencia e integraciones",
    "shortTitle": "Conectores y datos",
    "tag": "Conectores y datos",
    "color": "#ffbc79",
    "summary": "Identifica el conector y los permisos del entorno.",
    "bullets": [
      "BTS y Archive",
      "Files y Parquet",
      "JDBC"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "BTS y Archive",
        "explanation": "BTS guarda archivos temporales e intercambios. Archive cubre conservación bajo una política.",
        "memory": "BTS temporal, Archive conservación.",
        "trap": "Acceso y visibilidad dependen de permisos.",
        "quickFacts": []
      },
      {
        "term": "Files y Parquet",
        "explanation": "Files trabaja con archivos locales o BTS. Parquet es un formato columnar.",
        "memory": "Files conecta, Parquet organiza.",
        "trap": "Reparticionar en Spark no equivale a escribir particiones en el destino.",
        "quickFacts": []
      },
      {
        "term": "JDBC",
        "explanation": "Conector relacional usado en los ejemplos de Oracle y DB2.",
        "memory": "JDBC → datos relacionales.",
        "trap": "Confirma versiones, permisos y operaciones disponibles.",
        "quickFacts": []
      },
      {
        "term": "HTTP",
        "explanation": "Integra APIs. Las sesiones listan OAuth, mTLS y básica para ese conector.",
        "memory": "Revisa el contrato de la API.",
        "trap": "Esa lista no establece el mecanismo de autenticación de DB2.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "ops",
    "title": "Desarrollo y operación",
    "shortTitle": "Desarrollo y operación",
    "tag": "Desarrollo y operación",
    "color": "#79cfee",
    "summary": "Ubica cada herramienta en el ciclo del job.",
    "bullets": [
      "lrba init y lrba run",
      "Consola LRBA y Atenea",
      "Cronos y Control-M"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "lrba init y lrba run",
        "explanation": "init genera el scaffold. run ejecuta una prueba local.",
        "memory": "Init crea, run ejecuta.",
        "trap": "Las opciones dependen de la versión de la CLI.",
        "quickFacts": []
      },
      {
        "term": "Consola LRBA y Atenea",
        "explanation": "Consola LRBA presenta ejecuciones. Atenea permite consultar trazas y logs.",
        "memory": "Consola para historial. Atenea para diagnóstico.",
        "trap": "Filtra por entorno y runId al investigar una ejecución.",
        "quickFacts": []
      },
      {
        "term": "Cronos y Control-M",
        "explanation": "El documento compartido sitúa Cronos en Work y Control-M en Work y Live.",
        "memory": "Confirma el entorno.",
        "trap": "La regla estudiada procede de Planificación de Jobs.",
        "quickFacts": []
      },
      {
        "term": "Maven y LRBAProperties",
        "explanation": "settings.xml configura aspectos del entorno de Maven. LRBAProperties lee ajustes de despliegue del job.",
        "memory": "Configuraciones de ámbitos distintos.",
        "trap": "El pom.xml declara las dependencias del proyecto.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "test",
    "title": "Pruebas y Sonar",
    "shortTitle": "Pruebas y calidad",
    "tag": "Pruebas y calidad",
    "color": "#ff99ad",
    "summary": "Verifica salidas y reglas del contrato LRBA.",
    "bullets": [
      "Transformer bajo prueba",
      "JaCoCo y Sonar",
      "Métodos restringidos"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "Transformer bajo prueba",
        "explanation": "Prepara Datasets controlados, ejecuta transform y comprueba las filas bajo el alias de salida.",
        "memory": "Preparar, ejecutar, verificar.",
        "trap": "Incluye casos vacíos, nulos y ramas relevantes.",
        "quickFacts": []
      },
      {
        "term": "JaCoCo y Sonar",
        "explanation": "JaCoCo mide cobertura. Sonar analiza calidad y puede importar esa cobertura.",
        "memory": "Cobertura y calidad son mediciones distintas.",
        "trap": "Ejecutar una línea no demuestra por sí solo que su resultado es correcto.",
        "quickFacts": []
      },
      {
        "term": "Métodos restringidos",
        "explanation": "La lista suministrada marca show, collect y write como prohibidos. first, count e isEmpty generan advertencia.",
        "memory": "Distingue error y advertencia.",
        "trap": "Spark ofrece estos métodos. LRBA impone reglas adicionales.",
        "quickFacts": []
      },
      {
        "term": "JUnit 4 y Jupiter",
        "explanation": "@BeforeClass en JUnit 4 y @BeforeAll en Jupiter se ejecutan antes de las pruebas de la clase.",
        "memory": "Identifica la versión antes de elegir.",
        "trap": "@BeforeEach ejecuta antes de cada prueba.",
        "quickFacts": []
      }
    ]
  },
  {
    "id": "java",
    "title": "Java y patrones",
    "shortTitle": "Java y patrones",
    "tag": "Java y patrones",
    "color": "#a8dd7a",
    "summary": "Conceptos de Java presentes en las preguntas LRBA.",
    "bullets": [
      "Herencia de interfaces",
      "Regex con Java",
      "Facade y Singleton"
    ],
    "kicker": "Conceptos para repasar",
    "concepts": [
      {
        "term": "Herencia de interfaces",
        "explanation": "Una interfaz puede extender interfaces. Una clase puede extender una clase e implementar interfaces.",
        "memory": "Interface extends, clase implements.",
        "trap": "Una interfaz no puede extender una clase abstracta.",
        "quickFacts": []
      },
      {
        "term": "Regex con Java",
        "explanation": "String.matches prueba toda la cadena. Matcher.find busca una ocurrencia.",
        "memory": "Cadena completa o subcadena.",
        "trap": "La bandera case-insensitive no añade comodines.",
        "quickFacts": []
      },
      {
        "term": "Facade y Singleton",
        "explanation": "Facade simplifica el acceso a un subsistema. Singleton controla una instancia dentro del ámbito previsto.",
        "memory": "Fachada o instancia única.",
        "trap": "Un singleton de un proceso Spark no se comparte automáticamente con todos los demás.",
        "quickFacts": []
      }
    ]
  }
];
