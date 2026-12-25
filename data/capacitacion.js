/*
 * Tema: CAPACITACIÓN
 * Cruce de requisitos entre:
 *   ley   = Ley N° 29783, Ley de Seguridad y Salud en el Trabajo (con modificatorias hasta Ley 31246)
 *   ds005 = D.S. N° 005-2012-TR, Reglamento de la Ley 29783 (SPIJ, actualizado al 20/12/2019)
 *   ds024 = D.S. N° 024-2016-EM, Reglamento de SSO en Minería (MINEM, edición abril 2026, con modificatorias)
 *
 * Cada norma: null = "No lo regula"; si no, { refs: [[articulo, detalle]], texto: "qué exige" }
 * comparacion: igual | ds024 (DS 024 más exigente) | general (Ley/DS 005 más exigente)
 *              | solo024 (solo DS 024) | sologeneral (solo Ley / DS 005)
 */
window.SSO_TEMAS = window.SSO_TEMAS || {};
window.SSO_TEMAS.capacitacion = {
  id: "capacitacion",
  nombre: "Capacitación",
  icono: "🎓",
  resumen:
    "Programas, inducción, capacitación específica, capacitación anual, registros y constancias.",
  grupos: [
    "Planificación",
    "Al ingresar",
    "Durante el trabajo",
    "Cómo se capacita",
    "Registros y evidencias",
    "Grupos específicos",
    "Participación",
  ],
  requisitos: [
    // ---------------- PLANIFICACIÓN ----------------
    {
      id: "cap-01",
      grupo: "Planificación",
      requisito: "Contar con un programa anual de capacitación en SST",
      ley: {
        refs: [["27", ""]],
        texto:
          "Definir las competencias de cada puesto y establecer programas de capacitación y entrenamiento para lograrlas y mantenerlas.",
      },
      ds005: {
        refs: [["29", ""]],
        texto:
          "Los programas deben llegar a todos los trabajadores, según los riesgos existentes, y adecuarse al tamaño y actividad de la organización.",
      },
      ds024: {
        refs: [["26", "lit. b)"], ["71", ""]],
        texto:
          "Formular y desarrollar un Programa Anual de Capacitación para todos los niveles, por competencias, que incluya una matriz de control con los temas que recibe cada trabajador según su puesto y su IPERC.",
      },
      comparacion: "ds024",
      nota: "El DS 024 exige además la matriz de control por trabajador, puesto e IPERC.",
      responsable: "Titular / empleador (área de SSO)",
      evidencia: "Programa Anual de Capacitación vigente y matriz de control por puesto e IPERC",
    },
    {
      id: "cap-02",
      grupo: "Planificación",
      requisito: "Aprobación y revisión del programa por el Comité de SST",
      ley: null,
      ds005: {
        refs: [["42", "lit. f)"], ["29", "lit. e)"]],
        texto:
          "El Comité aprueba el plan anual de capacitación. Los programas se revisan periódicamente con el Comité o el Supervisor de SST.",
      },
      ds024: {
        refs: [["63", "lit. i)"]],
        texto: "El Comité de SSO aprueba y revisa mensualmente el Programa Anual de Capacitación.",
      },
      comparacion: "ds024",
      nota: "El DS 024 fija la revisión mensual; el DS 005 solo dice «periódicamente».",
      responsable: "Comité de SST / SSO",
      evidencia: "Acta de aprobación del programa y actas mensuales de revisión",
    },
    {
      id: "cap-03",
      grupo: "Planificación",
      requisito: "Capacitación anual mínima para todo el personal",
      ley: {
        refs: [["35", "lit. b)"]],
        texto: "Realizar no menos de cuatro (4) capacitaciones al año en SST.",
      },
      ds005: null,
      ds024: {
        refs: [["74", ""]],
        texto:
          "Todo trabajador que no sea nuevo, incluidos supervisores, personal administrativo y Alta Gerencia, recibe capacitación anual en los temas del ANEXO 6, con las horas mínimas por curso que fija ese anexo, según su puesto e IPERC.",
      },
      comparacion: "ds024",
      nota:
        "La Ley fija un número (4 al año); el DS 024 fija cursos y horas mínimas del Anexo 6 e incluye expresamente a la Alta Gerencia. En minería se cumplen ambos.",
      responsable: "Titular / empleador",
      evidencia: "Cronograma ejecutado, listas de asistencia y horas por curso (Anexo 6)",
    },
    {
      id: "cap-04",
      grupo: "Planificación",
      requisito: "Temas específicos según los riesgos de la operación",
      ley: null,
      ds005: {
        refs: [["27", "lit. d)"]],
        texto:
          "La formación debe adaptarse a la evolución de los riesgos y a la prevención de nuevos riesgos.",
      },
      ds024: {
        refs: [["75", ""]],
        texto:
          "Además del Anexo 6, según puesto e IPERC: caída de rocas, desatado y sostenimiento, explosivos, gases de ANFO, bloqueo de energías, espacios confinados, trabajos en caliente, materiales peligrosos, residuos, HDSM, ventilación, equipos, izaje, escaleras y andamios, herramientas.",
      },
      comparacion: "ds024",
      nota: "El DS 024 lista 15 temas mineros concretos; el DS 005 lo plantea de forma general.",
      responsable: "Titular / área de SSO",
      evidencia: "Matriz de temas por puesto vs. IPERC y constancias de cada curso",
    },

    // ---------------- AL INGRESAR ----------------
    {
      id: "cap-05",
      grupo: "Al ingresar",
      requisito: "Inducción al trabajador nuevo",
      ley: {
        refs: [["49", "lit. g) num. 1"]],
        texto:
          "Capacitar al momento de la contratación, cualquiera sea la modalidad o duración del contrato.",
      },
      ds005: {
        refs: [["27", "lit. a)"]],
        texto:
          "Formación centrada en el puesto o función, cualquiera sea el vínculo, modalidad o duración del contrato.",
      },
      ds024: {
        refs: [["72", "num. 1"]],
        texto: "Inducción y orientación básica no menor de 8 horas, según el ANEXO 4.",
      },
      comparacion: "ds024",
      nota: "El DS 024 fija duración mínima (8 h) y contenido (Anexo 4).",
      responsable: "Titular / área de capacitación",
      evidencia: "Registro de inducción con horas (Anexo 4) firmado por el trabajador",
    },
    {
      id: "cap-06",
      grupo: "Al ingresar",
      requisito: "Capacitación específica en el puesto antes de empezar a trabajar",
      ley: {
        refs: [["52", ""]],
        texto:
          "Transmitir la información y conocimientos sobre los riesgos del puesto y las medidas de prevención.",
      },
      ds005: {
        refs: [["27", "lit. a)"]],
        texto: "La formación se centra en el puesto específico o la función de cada trabajador.",
      },
      ds024: {
        refs: [["72", "num. 2"], ["73", "último párrafo"]],
        texto:
          "Capacitación teórico-práctica en el lugar de trabajo (ANEXO 5): mínimo 8 h diarias por 4 días en actividades de alto riesgo y 8 h diarias por 2 días en menor riesgo. No se asigna una tarea a quien no haya sido capacitado.",
      },
      comparacion: "ds024",
      nota: "Solo el DS 024 fija días y horas mínimas en el puesto.",
      responsable: "Titular / supervisor del área",
      evidencia: "Registro de capacitación específica (Anexo 5) con días y horas",
    },
    {
      id: "cap-07",
      grupo: "Al ingresar",
      requisito: "Constancia de aptitud para el puesto",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["72", "penúltimo párrafo"]],
        texto:
          "Al terminar la inducción y la capacitación específica, el Área de Capacitación emite una constancia de que el trabajador es apto para el puesto asignado.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Área de capacitación",
      evidencia: "Constancia de aptitud emitida antes de iniciar labores",
    },
    {
      id: "cap-08",
      grupo: "Al ingresar",
      requisito: "Inducción para trabajos especiales de corta duración (hasta 30 días)",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["72", "párrafo 2"]],
        texto:
          "Para labores especiales de mantenimiento y otras que no excedan 30 días: inducción (Anexo 4) no menor de 4 horas, con vigencia de 1 año en la misma unidad.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Titular / contratista",
      evidencia: "Registro de inducción de 4 h y control de vigencia anual",
    },
    {
      id: "cap-09",
      grupo: "Al ingresar",
      requisito: "Entregar las recomendaciones de SST del puesto",
      ley: {
        refs: [["35", "lit. c)"]],
        texto: "Adjuntar al contrato de trabajo la descripción de las recomendaciones de SST.",
      },
      ds005: {
        refs: [["30", ""]],
        texto:
          "Deben referirse a los riesgos del puesto; si no constan en el contrato, se entregan físicas o digitales a más tardar el primer día de labores.",
      },
      ds024: null,
      comparacion: "sologeneral",
      nota: "El DS 024 no lo regula, pero en minería aplica la norma general.",
      responsable: "Empleador / Recursos Humanos",
      evidencia: "Recomendaciones de SST firmadas, anexas al contrato",
    },
    {
      id: "cap-10",
      grupo: "Al ingresar",
      requisito: "Inducción a visitantes",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["78", ""]],
        texto: "La inducción a quienes ingresan como visita no será menor de 30 minutos.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Titular / área de SSO",
      evidencia: "Registro de inducción de visitas (mín. 30 min)",
    },

    // ---------------- DURANTE EL TRABAJO ----------------
    {
      id: "cap-11",
      grupo: "Durante el trabajo",
      requisito: "Capacitación por cambio de puesto o función",
      ley: {
        refs: [["49", "lit. g) num. 3"]],
        texto: "Capacitar cuando se produzcan cambios en la función o puesto de trabajo.",
      },
      ds005: {
        refs: [["27", "lit. b)"]],
        texto: "Formación en los cambios de funciones, cuando se produzcan.",
      },
      ds024: {
        refs: [["73", ""]],
        texto:
          "Transferencia a otra área con actividades distintas: mínimo 8 h diarias por 2 días (Anexo 5). Asignación temporal con las mismas actividades: mínimo 8 h.",
      },
      comparacion: "ds024",
      nota: "El DS 024 fija horas mínimas según el tipo de cambio.",
      responsable: "Titular / supervisor del área",
      evidencia: "Registro de capacitación por reasignación (Anexo 5)",
    },
    {
      id: "cap-12",
      grupo: "Durante el trabajo",
      requisito: "Capacitación por nuevos equipos, tecnologías o métodos",
      ley: {
        refs: [["49", "lit. g) num. 3"]],
        texto: "Capacitar cuando se produzcan cambios en la tecnología.",
      },
      ds005: {
        refs: [["27", "lit. c)"]],
        texto: "Formación en los cambios de tecnologías o equipos de trabajo.",
      },
      ds024: {
        refs: [["76", "num. 1"]],
        texto:
          "Capacitar al introducir nuevos métodos, procesos, equipos, máquinas o materiales, en base a los PETS, PETAR y estándares. Duración mínima de 1 hora por tema.",
      },
      comparacion: "igual",
      nota: "Mismo requisito; el DS 024 agrega la base en PETS/PETAR y 1 h mínima por tema.",
      responsable: "Titular / supervisor del área",
      evidencia: "Registro de capacitación vinculado al PETS/PETAR o estándar nuevo",
    },
    {
      id: "cap-13",
      grupo: "Durante el trabajo",
      requisito: "Capacitación periódica y actualización",
      ley: {
        refs: [["49", "lit. g) num. 2"]],
        texto: "Capacitar durante el desempeño de la labor.",
      },
      ds005: {
        refs: [["27", "lit. e)"], ["29", "lit. c)"]],
        texto:
          "Actualización periódica de conocimientos; formación inicial y cursos de actualización a intervalos adecuados.",
      },
      ds024: {
        refs: [["74", ""]],
        texto: "Capacitación anual (Anexo 6) para todo trabajador que no sea nuevo.",
      },
      comparacion: "ds024",
      nota: "El DS 024 lo concreta en una capacitación anual con horas mínimas.",
      responsable: "Titular / empleador",
      evidencia: "Historial de capacitación por trabajador",
    },
    {
      id: "cap-14",
      grupo: "Durante el trabajo",
      requisito: "Capacitación para tareas de alto riesgo con permiso de trabajo",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["76", "num. 2"]],
        texto: "Capacitar cuando los trabajadores realicen tareas de alto riesgo que requieren permiso de trabajo.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Supervisor del área",
      evidencia: "Registro de capacitación previo al PETAR",
    },
    {
      id: "cap-15",
      grupo: "Durante el trabajo",
      requisito: "Capacitación al reingresar después de un accidente",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["76", "num. 3"]],
        texto:
          "Al reincorporarse tras un accidente de trabajo, capacitar sobre las causas del accidente y las medidas preventivas.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Supervisor del área / área de SSO",
      evidencia: "Registro de capacitación de reingreso con causas y medidas",
    },
    {
      id: "cap-16",
      grupo: "Durante el trabajo",
      requisito: "Reuniones de seguridad de 5 minutos antes de iniciar labores",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["76", "último párrafo"]],
        texto: "Realizar reuniones de seguridad «de 5 minutos» antes del inicio de las labores.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Supervisor de turno",
      evidencia: "Registro diario de charlas de 5 minutos",
    },

    // ---------------- CÓMO SE CAPACITA ----------------
    {
      id: "cap-17",
      grupo: "Cómo se capacita",
      requisito: "Dentro de la jornada y sin costo para el trabajador",
      ley: {
        refs: [["27", ""]],
        texto: "Los programas de capacitación y entrenamiento son parte de la jornada laboral.",
      },
      ds005: {
        refs: [["28", ""]],
        texto:
          "Cualquiera sea la modalidad, la capacitación es dentro de la jornada; su costo nunca recae en los trabajadores.",
      },
      ds024: {
        refs: [["71", ""], ["26", "lit. a)"]],
        texto:
          "Todas las capacitaciones, teóricas o prácticas, se realizan dentro del horario de trabajo; el titular asume los costos de SSO.",
      },
      comparacion: "igual",
      nota: "",
      responsable: "Titular / empleador",
      evidencia: "Horarios de capacitación dentro de la jornada; sin descuentos al trabajador",
    },
    {
      id: "cap-18",
      grupo: "Cómo se capacita",
      requisito: "Modalidad virtual y prácticas presenciales",
      ley: null,
      ds005: {
        refs: [["28", ""]],
        texto: "La capacitación puede ser de cualquier modalidad, siempre dentro de la jornada.",
      },
      ds024: {
        refs: [["71", ""]],
        texto:
          "La modalidad se define según el puesto y la IPERC. Si es virtual, debe tener un sistema de evaluación de conocimientos. Las capacitaciones prácticas deben ser presenciales.",
      },
      comparacion: "ds024",
      nota: "El DS 024 obliga a evaluar lo virtual y a que la práctica sea presencial.",
      responsable: "Área de capacitación",
      evidencia: "Evaluaciones de cursos virtuales; registro presencial de prácticas",
    },
    {
      id: "cap-19",
      grupo: "Cómo se capacita",
      requisito: "Capacitadores competentes",
      ley: null,
      ds005: {
        refs: [["29", "lit. b)"], ["28", ""]],
        texto:
          "Impartida por profesionales competentes y con experiencia; puede darla el empleador, terceros o la Autoridad Administrativa de Trabajo.",
      },
      ds024: {
        refs: [["71", ""], ["74", ""]],
        texto:
          "Puede ser impartida por personas naturales o jurídicas, nacionales o extranjeras, especialistas en la materia, propias o externas.",
      },
      comparacion: "igual",
      nota: "",
      responsable: "Área de capacitación",
      evidencia: "CV o acreditación del capacitador",
    },
    {
      id: "cap-20",
      grupo: "Cómo se capacita",
      requisito: "Evaluación de la capacitación",
      ley: null,
      ds005: {
        refs: [["29", "lit. d)"]],
        texto:
          "Los programas son evaluados por los participantes según su comprensión y utilidad para la prevención.",
      },
      ds024: {
        refs: [["71", ""]],
        texto: "Exige sistema de evaluación de conocimientos solo cuando la capacitación es virtual.",
      },
      comparacion: "general",
      nota: "Aquí la norma general pide más: evaluar todos los programas, no solo los virtuales.",
      responsable: "Área de capacitación",
      evidencia: "Encuestas o evaluaciones de los participantes",
    },
    {
      id: "cap-21",
      grupo: "Cómo se capacita",
      requisito: "Materiales adecuados",
      ley: null,
      ds005: {
        refs: [["29", "lit. f)"]],
        texto: "Los programas deben contar con materiales y documentos idóneos.",
      },
      ds024: null,
      comparacion: "sologeneral",
      nota: "",
      responsable: "Área de capacitación",
      evidencia: "Material didáctico de cada curso",
    },

    // ---------------- REGISTROS Y EVIDENCIAS ----------------
    {
      id: "cap-22",
      grupo: "Registros y evidencias",
      requisito: "Registro de inducción, capacitación, entrenamiento y simulacros",
      ley: {
        refs: [["28", ""]],
        texto:
          "Implementar los registros del Sistema de Gestión, actualizados y a disposición de trabajadores y autoridad.",
      },
      ds005: {
        refs: [["33", "lit. g)"], ["35", ""]],
        texto:
          "Registro obligatorio de inducción, capacitación, entrenamiento y simulacros; se conserva 5 años.",
      },
      ds024: null,
      comparacion: "sologeneral",
      nota: "Registro obligatorio de la norma general; aplica también en minería.",
      responsable: "Empleador / área de SSO",
      evidencia: "Registro en el formato aprobado por el MTPE (conservado 5 años)",
    },
    {
      id: "cap-23",
      grupo: "Registros y evidencias",
      requisito: "Constancia de capacitación por cada curso",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["74", ""], ["75", ""]],
        texto:
          "Entregar una constancia al finalizar cada curso, válida dentro del año de capacitación y para la misma unidad.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Área de capacitación",
      evidencia: "Constancias por curso con fecha y vigencia",
    },

    // ---------------- GRUPOS ESPECÍFICOS ----------------
    {
      id: "cap-24",
      grupo: "Grupos específicos",
      requisito: "Capacitación especializada al Comité o Supervisor de SST",
      ley: null,
      ds005: {
        refs: [["66", ""]],
        texto:
          "Capacitaciones especializadas a cargo del empleador, adicionales a las 4 anuales, dentro de la jornada.",
      },
      ds024: {
        refs: [["Anexo 3", "num. 6.1"]],
        texto:
          "Los miembros del Comité o el Supervisor de SSO reciben capacitaciones especializadas a cargo del titular, dentro de la jornada.",
      },
      comparacion: "igual",
      nota: "",
      responsable: "Titular / empleador",
      evidencia: "Constancias de capacitación especializada de cada miembro",
    },
    {
      id: "cap-25",
      grupo: "Grupos específicos",
      requisito: "Entrenamiento de brigadas de emergencia",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["77", ""]],
        texto:
          "Entrenamientos «bimensuales» en campo (equipos de respiración, salvamento minero, materiales peligrosos), en grupos no menores de 6 trabajadores.",
      },
      comparacion: "solo024",
      nota: "",
      responsable: "Titular / jefe de brigada",
      evidencia: "Registro de entrenamientos «bimensuales» con asistentes",
    },
    {
      id: "cap-26",
      grupo: "Grupos específicos",
      requisito: "Capacitación de trabajadores de contratistas",
      ley: null,
      ds005: null,
      ds024: {
        refs: [["51", ""], ["53", ""]],
        texto:
          "Las contratistas cumplen el Programa de Capacitación del titular y, en responsabilidad solidaria con él, capacitan a sus trabajadores.",
      },
      comparacion: "solo024",
      nota: "La Ley 29783 (art. 68) obliga en general a garantizar la SST de contratistas, sin regular su capacitación.",
      responsable: "Contratista y titular (solidario)",
      evidencia: "Registros de capacitación del personal contratista",
    },
    {
      id: "cap-27",
      grupo: "Grupos específicos",
      requisito: "Facilidades y licencias para cursos externos",
      ley: {
        refs: [["35", "lit. d)"]],
        texto:
          "Brindar facilidades económicas y licencias con goce de haber para cursos de formación en SST.",
      },
      ds005: {
        refs: [["31", ""]],
        texto:
          "Cubren traslado, alimentación y alojamiento si el curso es fuera del lugar de trabajo; la licencia incluye ida, estancia y retorno.",
      },
      ds024: null,
      comparacion: "sologeneral",
      nota: "",
      responsable: "Empleador / Recursos Humanos",
      evidencia: "Licencias otorgadas y gastos cubiertos",
    },

    // ---------------- PARTICIPACIÓN ----------------
    {
      id: "cap-28",
      grupo: "Participación",
      requisito: "Obligación del trabajador de participar en las capacitaciones",
      ley: {
        refs: [["79", "lit. f)"]],
        texto:
          "Participar en los programas de capacitación que organice el empleador, dentro de la jornada.",
      },
      ds005: null,
      ds024: {
        refs: [["44", "lit. j)"]],
        texto: "Participar obligatoriamente en toda capacitación programada.",
      },
      comparacion: "igual",
      nota: "",
      responsable: "Trabajadores",
      evidencia: "Listas de asistencia",
    },
    {
      id: "cap-29",
      grupo: "Participación",
      requisito: "Trabajadores revisan el programa y el empleador responde",
      ley: {
        refs: [["74", ""]],
        texto:
          "Los trabajadores o sus representantes revisan los programas de capacitación y formulan recomendaciones.",
      },
      ds005: {
        refs: [["106", ""]],
        texto:
          "El empleador responde por escrito las sugerencias, indicando las medidas o la justificación de la negativa.",
      },
      ds024: null,
      comparacion: "sologeneral",
      nota: "",
      responsable: "Trabajadores / empleador",
      evidencia: "Sugerencias recibidas y respuestas escritas",
    },
    {
      id: "cap-30",
      grupo: "Participación",
      requisito: "El Comité promueve la formación de los trabajadores nuevos",
      ley: null,
      ds005: {
        refs: [["42", "lit. g)"]],
        texto:
          "El Comité promueve que los nuevos trabajadores reciban formación, instrucción y orientación sobre prevención.",
      },
      ds024: {
        refs: [["63", "lit. m)"]],
        texto:
          "El Comité promueve que los trabajadores nuevos reciban la capacitación de los ANEXOS 4 y 5.",
      },
      comparacion: "igual",
      nota: "",
      responsable: "Comité de SST / SSO",
      evidencia: "Actas del Comité con seguimiento de inducciones",
    },
  ],
};
