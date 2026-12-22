/* VERSIÓN PÚBLICA generada con preparar_publico.ps1 el 22/12/2026 11:29: sin notas del presentador. No editar aquí: edite el contenido.js original y vuelva a generar. */
/* =========================================================================
   CONTENIDO · Puerto Seco de San Román – Juliaca · diciembre 2026
   Fuente de verdad: «Puerto Seco de Juliaca.pptx» (7 láminas, en español). Inglés: traducción con el glosario institucional.
   Video de fondo: «video promoción Puerto Seco San Román.mp4» (Canva, 32 s), cortado en 8 clips (assets/video/clip-a … clip-h).
   Decisiones de datos y textos: REVISION-DATOS.md. Para cambiar textos, cifras o notas: edite este archivo.
   ========================================================================= */
window.DECK = {
  sinExcel: true,   // versión pública: sin datos.xlsx ni notas del presentador
  id: 'puerto-seco-san-roman-2026-12',
  titulo: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
  idiomaInicial: 'es',
  duracionMin: 15,
  estilos: ['assets/marca-oficial.css'],
  capitulos: [
    { id: 'apertura', es: 'Apertura', en: 'Opening' },
    { id: 'territorio', es: 'Por qué Juliaca', en: 'Why Juliaca' },
    { id: 'proyecto', es: 'El proyecto', en: 'The project' },
    { id: 'avance', es: 'Estado y próximos pasos', en: 'Status and next steps' },
    { id: 'cierre', es: 'Cierre', en: 'Closing' }
  ],
  escenas: [
    /* ======================= APERTURA ======================= */
    {
      id: 'portada', capitulo: 'apertura', tipo: 'heroe', min: 1,
      video: 'clip-h', velo: 'izq',
      titulo: { es: 'Portada', en: 'Cover' },
      kicker: { es: 'Corredor Estratégico de Inversión Sur | Puno', en: 'Southern Strategic Investment Corridor | Puno' },
      titulo1: { es: 'Puerto Seco', en: 'Dry Port' },
      titulo2: { es: 'de San Román – Juliaca', en: 'San Román – Juliaca' },
      chips: [{ es: 'Proyecto en Activos', en: 'Project in Assets' }, { es: 'Plataforma logística e intermodal', en: 'Logistics and intermodal platform' }]
    },

    /* ======================= POR QUÉ JULIACA ======================= */
    {
      id: 'nodo', capitulo: 'territorio', tipo: 'mapa', min: 1.5, transicion: 'acento',
      titulo: { es: 'Juliaca: el nodo logístico del sur del Perú', en: 'Juliaca: southern Peru’s logistics hub' },
      mapa: 'mapa-sudamerica.jpg',
      etiquetas: [{ x: 9, y: 45.5, t: { es: 'Océano<br>Pacífico', en: 'Pacific<br>Ocean' } }],
      marca: { x: 46.05, y: 72.7, t: { es: 'Puerto Seco en Juliaca', en: 'Dry Port in Juliaca' }, paso: 1 },
      recuadro: { img: 'mapa-juliaca.jpg', t: { es: 'Conectividad del Puerto Seco', en: 'Dry Port connectivity' }, paso: 2 },
      leyenda: [
        { ic: 'puertos', t: { es: 'Terminales portuarios marítimos', en: 'Maritime port terminals' } },
        { ic: 'navegable', t: { es: 'Terminales portuarios fluviales', en: 'River port terminals' } },
        { color: '#6A9BD1', t: { es: 'Sistema de transporte fluvial', en: 'River transport system' } },
        { color: 'linear-gradient(90deg,#C0262D 0 20%,#E2A62B 20% 40%,#8E3B8E 40% 60%,#5D9E3F 60% 80%,#1B2D5B 80%)', t: { es: 'Infraestructura vial', en: 'Road infrastructure' } }
      ]
    },
    {
      id: 'ubicacion', capitulo: 'territorio', tipo: 'mapa', min: 1.5, transicion: 'zoom',
      titulo: { es: 'Ubicación estratégica', en: 'Strategic location' },
      mapa: 'mapa-ubicacion.png',
      lista: [
        { icono: 'puertos', t: { es: 'Puertos', en: 'Ports' }, d: { es: 'Matarani (modernización) · Ilo · Corío', en: 'Matarani (modernization) · Ilo · Corío' } },
        { icono: 'aeropuertos', t: { es: 'Aeropuerto', en: 'Airport' }, d: { es: 'Juliaca (ampliación)', en: 'Juliaca (expansion)' } },
        { icono: 'ferroviario', t: { es: 'Carretera y líneas férreas', en: 'Road and railways' }, d: { es: 'IIRSA Sur · Tren andino', en: 'IIRSA Sur · Andean railway' } },
        { icono: 'region', t: { es: 'Zonas fronterizas', en: 'Border crossings' }, d: 'Iñapari · Desaguadero' }
      ]
    },

    /* ======================= EL PROYECTO ======================= */
    {
      id: 'plano', capitulo: 'proyecto', tipo: 'heroe', min: 0.75, transicion: 'acento',
      video: 'clip-a', videoVel: 0.75, velo: 'izq',
      titulo: { es: 'Del plano a la realidad', en: 'From blueprint to reality' },
      kicker: { es: 'El proyecto', en: 'The project' },
      titulo1: { es: 'Del plano a la realidad', en: 'From blueprint to reality' },
      sub: { es: 'Una plataforma logística e intermodal en San Román – Juliaca, nodo logístico del sur del Perú.', en: 'A logistics and intermodal platform in San Román – Juliaca, southern Peru’s logistics hub.' }
    },
    {
      id: 'funcionamiento', capitulo: 'proyecto', tipo: 'flujo', min: 2, transicion: 'disolver',
      video: 'clip-e',
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo: { es: '¿Cómo funcionará?', en: 'How will it work?' },
      cols: [
        { t: { es: 'Origen', en: 'Origin' }, icono: 'region', c: '#2E8B3E', paso: 0, items: [
          { t: { es: 'Brasil', en: 'Brazil' }, d: { es: 'Corredor IIRSA Sur (Carretera Interoceánica)', en: 'IIRSA Sur corridor (Interoceanic Highway)' } },
          { t: 'Bolivia', d: { es: 'Corredores hacia el Pacífico', en: 'Corridors to the Pacific' } },
          { t: { es: 'Sur del Perú', en: 'Southern Peru' }, d: 'Puno, Cusco, Arequipa, Apurímac, Madre de Dios, Tacna, Moquegua' }] },
        { t: { es: 'Puerto Seco', en: 'Dry Port' }, icono: 'engranaje', hub: true, paso: 1, items: [
          { t: { es: 'Consolidación y almacenamiento', en: 'Consolidation and storage' } },
          { t: { es: 'Aduanas e inspección', en: 'Customs and inspection' } },
          { t: { es: 'Transferencia intermodal', en: 'Intermodal transfer' } },
          { t: { es: 'Distribución regional', en: 'Regional distribution' } }] },
        { t: { es: 'Puertos del Pacífico', en: 'Pacific ports' }, icono: 'puertos', c: '#6A3D9A', paso: 2, items: [
          { t: 'Matarani', d: 'Arequipa' },
          { t: 'Ilo', d: 'Moquegua' },
          { t: 'Corío', tag: { es: 'Nuevo', en: 'New' }, d: 'Arequipa' }] },
        { t: { es: 'Salida internacional', en: 'International gateway' }, icono: 'navegable', c: '#1B3A6B', paso: 3, items: [
          { t: { es: 'Puertos del Callao', en: 'Callao ports' } },
          { t: { es: 'Puerto de Chancay', en: 'Port of Chancay' } },
          { t: { es: 'Mercados internacionales', en: 'International markets' }, d: { es: 'Exportaciones e importaciones: conexión eficiente con los principales mercados del mundo', en: 'Exports and imports: efficient connection with the world’s main markets' } }] }
      ]
    },
    {
      id: 'servicios', capitulo: 'proyecto', tipo: 'tarjetas', min: 1.5, transicion: 'disolver',
      video: 'clip-g', cols: 3, porPaso: 3,
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo: { es: 'Servicios de la plataforma', en: 'Platform services' },
      items: [
        { icono: 'inmuebles', t: { es: 'Consolidación de carga', en: 'Cargo consolidation' }, d: { es: 'Agrupación de mercancías para optimizar transporte y reducir costos.', en: 'Grouping goods to optimize transport and reduce costs.' } },
        { icono: 'hogar', t: { es: 'Almacenamiento', en: 'Storage' }, d: { es: 'Infraestructura moderna para almacenamiento seguro y eficiente.', en: 'Modern infrastructure for safe and efficient storage.' } },
        { icono: 'documento', t: { es: 'Servicios aduaneros', en: 'Customs services' }, d: { es: 'Trámites de importación, exportación y tránsito internacional.', en: 'Import, export and international transit procedures.' } },
        { icono: 'objetivo', t: { es: 'Inspección y control', en: 'Inspection and control' }, d: { es: 'Verificación de mercancías con tecnología y estándares internacionales.', en: 'Cargo verification with technology and international standards.' } },
        { icono: 'ferroviario', t: { es: 'Transferencia intermodal', en: 'Intermodal transfer' }, d: { es: 'Articulación carretera – ferrocarril para una logística más eficiente.', en: 'Road–rail integration for more efficient logistics.' } },
        { icono: 'transporte', t: { es: 'Distribución regional', en: 'Regional distribution' }, d: { es: 'Abastecimiento eficiente a las regiones del sur del Perú y países vecinos.', en: 'Efficient supply to southern Peru’s regions and neighboring countries.' } }
      ]
    },
    {
      id: 'componentes', capitulo: 'proyecto', tipo: 'tarjetas', min: 1, transicion: 'disolver',
      video: 'clip-f', disposicion: 'lista', porPaso: 3,
      kicker: { es: 'Plataforma logística e intermodal', en: 'Logistics and intermodal platform' },
      titulo: { es: 'Componentes', en: 'Components' },
      items: [
        { icono: 'rejilla', t: { es: 'Patios de contenedores', en: 'Container yards' } },
        { icono: 'inmuebles', t: { es: 'Almacenes y zona de carga / descarga', en: 'Warehouses and loading / unloading area' } },
        { icono: 'usuarios', t: { es: 'Zona de servicios', en: 'Services area' } },
        { icono: 'institucion', t: { es: 'Edificio administrativo', en: 'Administrative building' } },
        { icono: 'ferroviario', t: { es: 'Vía férrea', en: 'Railway' } },
        { icono: 'objetivo', t: { es: 'Acceso y control', en: 'Access and control' } }
      ]
    },
    {
      id: 'beneficios', capitulo: 'proyecto', tipo: 'tarjetas', min: 1, transicion: 'disolver',
      video: 'clip-b', disposicion: 'fila', cols: 5, porPaso: 5,
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo: { es: 'Beneficios clave', en: 'Key benefits' },
      items: [
        { icono: 'ferroviario', t: { es: 'Integración intermodal', en: 'Intermodal integration' } },
        { icono: 'engranaje', t: { es: 'Eficiencia operativa', en: 'Operational efficiency' } },
        { icono: 'mundo', t: { es: 'Conectividad estratégica', en: 'Strategic connectivity' } },
        { icono: 'acuerdo', t: { es: 'Competitividad', en: 'Competitiveness' } },
        { icono: 'grafico', t: { es: 'Desarrollo regional', en: 'Regional development' } }
      ]
    },

    /* ======================= ESTADO Y PRÓXIMOS PASOS ======================= */
    {
      id: 'cifras', capitulo: 'avance', tipo: 'kpis', min: 1, transicion: 'acento',
      video: 'clip-c',
      kicker: { es: 'Corredor Estratégico de Inversión Sur | Puno', en: 'Southern Strategic Investment Corridor | Puno' },
      titulo: { es: 'El proyecto en cifras', en: 'The project in figures' },
      items: [
        { icono: 'monto', pre: 'USD', num: 150, num2: 250, suf: { es: 'millones', en: 'million' }, l: { es: 'Inversión preliminar', en: 'Preliminary investment' } },
        { icono: 'region', num: 52, suf: 'ha', l: { es: 'Área del proyecto', en: 'Project area' } },
        { icono: 'documento', txt: { es: 'Proyecto en Activos', en: 'Project in Assets' }, l: { es: 'Modalidad de promoción', en: 'Promotion mechanism' } }
      ]
    },
    {
      id: 'estado', capitulo: 'avance', tipo: 'estado', min: 1.5,
      titulo: { es: 'Estado situacional', en: 'Current status' },
      sub: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      hitosTitulo: { es: 'Hitos alcanzados', en: 'Milestones achieved' },
      hitos: [
        { f: { es: '09 FEB 2026', en: 'FEB 9, 2026' }, t: { es: 'Convenio tripartito de encargo', en: 'Tripartite mandate agreement' }, d: { es: 'PROINVERSIÓN, Municipalidad Provincial de San Román y GORE Puno.', en: 'PROINVERSIÓN, Provincial Municipality of San Román and Puno Regional Government (GORE).' } },
        { f: { es: '21 SEP 2026', en: 'SEP 21, 2026' }, t: { es: 'Contrato de estudio de demanda', en: 'Demand study contract' }, d: { es: 'Suscrito con INFRAPLAN CONSULTORIA S.A.C.', en: 'Signed with INFRAPLAN CONSULTORIA S.A.C.' } }
      ],
      tablaTitulo: { es: 'Estado de los estudios', en: 'Status of the studies' },
      cols: [{ es: 'Estudio', en: 'Study' }, { es: 'Culminación', en: 'Completion' }, { es: 'Estado', en: 'Status' }],
      filas: [
        { t: { es: 'Estudio de demanda de carga', en: 'Cargo demand study' }, d: { es: 'Entregable final aprobado', en: 'Final deliverable approved' }, f: { es: '20 NOV 2026', en: 'NOV 20, 2026' }, estado: { es: 'Concluido', en: 'Completed' }, ok: true },
        { t: { es: 'Market Sounding de Puerto Seco', en: 'Dry Port Market Sounding' }, f: { es: 'ENE 2027', en: 'JAN 2027' }, estado: { es: 'En proceso', en: 'In progress' } },
        { t: { es: 'Informe de Evaluación (IE)', en: 'Evaluation Report (IE)' }, d: { es: 'Sustento: estudios de demanda y técnico', en: 'Based on the demand and technical studies' }, f: { es: 'MAY 2027', en: 'MAY 2027' }, estado: { es: 'En proceso', en: 'In progress' } }
      ],
      nota: { es: 'Fuente: Ayuda Memoria – Puerto Seco de San Román y actualización de estado y cronograma.', en: 'Source: Briefing note – San Román Dry Port, with updated status and schedule.' }
    },
    {
      id: 'proximos', capitulo: 'avance', tipo: 'hitos', min: 1, transicion: 'disolver',
      video: 'clip-d',
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo: { es: 'Próximos hitos', en: 'Next milestones' },
      etiqueta: { es: 'Cronograma referencial', en: 'Indicative schedule' },
      items: [
        { f: { es: 'Marzo 2027', en: 'March 2027' }, t: 'IPPIP', d: { es: 'Incorporación al Proceso de Promoción de la Inversión Privada', en: 'Incorporation into the Private Investment Promotion Process' } },
        { f: { es: 'Junio 2027', en: 'June 2027' }, t: { es: 'Convocatoria', en: 'Call for tenders' } },
        { f: { es: 'Septiembre 2027', en: 'September 2027' }, t: { es: 'Buena Pro', en: 'Award' } },
        { f: { es: 'Octubre 2027', en: 'October 2027' }, t: { es: 'Firma de contrato', en: 'Contract signing' } }
      ]
    },
    {
      id: 'demanda', capitulo: 'avance', tipo: 'acordeon', min: 2, transicion: 'disolver',
      video: 'clip-f',
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo: { es: 'Demanda y dimensionamiento', en: 'Demand and sizing' },
      paneles: [
        { icono: 'grafico', tipo: 'barras', t: { es: 'Demanda proyectada', en: 'Projected demand' }, unidad: { es: 'mil t/año', en: 'thousand t/year' }, clave: '439', claveL: { es: 'mil t/año<br>en 2055', en: 'kt/year<br>by 2055' },
          filas: [
            { a: '2028', v: 124, d: { es: 'Etapa inicial, sujeta a rampa de captación del modelo.', en: 'Initial stage, subject to the model’s ramp-up.' } },
            { a: '2029', v: 251, d: { es: 'Crecimiento proyectado, aún no contrastado con la operación real.', en: 'Projected growth, not yet tested against actual operations.' } },
            { a: '2032', v: 267, d: { es: 'Referencia para accesos, patio de espera y servicios de transferencia.', en: 'Reference for access roads, waiting yard and transfer services.' } },
            { a: '2040', v: 318, d: { es: 'Necesidad potencial de ampliar infraestructura si se verifica la demanda.', en: 'Potential need to expand infrastructure if demand is confirmed.' } },
            { a: '2055', v: 439, d: { es: 'Horizonte de expansión; integración internacional condicionada.', en: 'Expansion horizon; international integration is conditional.' } }] },
        { icono: 'agricultura', tipo: 'composicion', t: { es: 'Composición de la carga', en: 'Cargo mix' }, clave: { es: '60.1 %', en: '60.1%' }, claveL: { es: 'granel y<br>agro', en: 'bulk and<br>agro' },
          partes: [
            { v: 60.1, c: '#E1261D', t: { es: 'Granel seco y agroindustrial', en: 'Dry bulk and agro-industrial' } },
            { v: 38.3, c: '#575756', t: { es: 'Carga general e industrial', en: 'General and industrial cargo' } },
            { v: 1.7, c: '#9FA1A2', t: { es: 'Carga contenerizada', en: 'Containerized cargo' } }],
          chipsT: { es: 'Principales productos considerados', en: 'Main products considered' },
          chips: [{ es: 'Soya y derivados', en: 'Soy and by-products' }, { es: 'Fertilizantes', en: 'Fertilizers' }, { es: 'Acero', en: 'Steel' }, { es: 'Cerámicos', en: 'Ceramics' }, { es: 'Materiales de construcción', en: 'Construction materials' }] },
        { icono: 'vial', tipo: 'dato', t: { es: 'Accesibilidad vial', en: 'Road access' }, clave: '≈ 37', claveL: { es: 'camiones<br>al día', en: 'trucks<br>per day' },
          v: 37, l: { es: 'visitas diarias de camiones, aproximadamente, en 2032', en: 'truck visits per day, approximately, in 2032' },
          listaT: { es: 'Referencia inicial para analizar los requerimientos de:', en: 'Initial reference to assess the requirements for:' },
          lista: [
            { icono: 'vial', t: { es: 'Accesibilidad vial', en: 'Road access' } },
            { icono: 'transporte', t: { es: 'Circulación de vehículos pesados', en: 'Heavy vehicle circulation' } },
            { icono: 'engranaje', t: { es: 'Servicios de apoyo al transporte', en: 'Transport support services' } }] },
        { icono: 'region', tipo: 'areas', t: { es: 'Dimensionamiento', en: 'Site sizing' }, clave: '52 ha', claveL: { es: 'ámbito<br>referencial', en: 'reference<br>area' },
          items: [
            { v: 52, u: 'ha', c: '#D3D3D3', t: { es: 'Ámbito territorial referencial del proyecto, en Yocara–Cambraca.', en: 'Project’s reference area, in Yocara–Cambraca.' } },
            { v: 5, u: 'ha', pre: '≈ ', c: '#575756', t: { es: 'Terreno operativo de referencia, con reserva de crecimiento.', en: 'Reference operating site, including room for growth.' } },
            { v: 2.5, u: 'ha', pre: '≈ ', c: '#E1261D', t: { es: 'Recinto funcional útil propuesto por INFRAPLAN para 2032.', en: 'Usable functional precinct proposed by INFRAPLAN for 2032.' } }],
          pie: { es: 'La delimitación definitiva, el emplazamiento de las instalaciones y la eventual infraestructura ferroviaria se precisarán en las siguientes etapas técnicas.', en: 'Final boundaries, the location of facilities and any railway infrastructure will be defined in the next technical stages.' } }
      ],
      nota: { es: 'Fuente: INFRAPLAN (2026), Entregable N.º 3 del Estudio de Demanda de Carga Potencial. Escenario central, sujeto a los supuestos del estudio.', en: 'Source: INFRAPLAN (2026), Deliverable No. 3 of the Potential Cargo Demand Study. Central scenario, subject to the study’s assumptions.' }
    },
    /* ======================= CIERRE ======================= */
    {
      id: 'cierre', capitulo: 'cierre', tipo: 'heroe', min: 0.5, transicion: 'disolver',
      video: 'clip-h', velo: 'izq',
      titulo: { es: 'Gracias', en: 'Thank you' },
      kicker: { es: 'Puerto Seco de San Román – Juliaca', en: 'San Román – Juliaca Dry Port' },
      titulo1: { es: 'Gracias', en: 'Thank you' },
      contacto: { lineas: ['Calle Manuel Gonzales Olaechea 177', 'San Isidro, Lima', 'T: +51 1 200 1200 Anx 1201'], web: 'investinperu.pe' }
    },

    /* ======================= RESPALDO (fuera de la secuencia) ======================= */
    {
      id: 'modelo-infraplan', capitulo: 'cierre', tipo: 'imagen', min: 0, respaldo: true,
      titulo: { es: 'Modelo logístico del estudio de demanda', en: 'Demand study logistics model' },
      sub: { es: 'INFRAPLAN · Juliaca: mercado, demanda y desarrollo funcional', en: 'INFRAPLAN · Juliaca: market, demand and functional development' },
      img: 'modelo-infraplan.jpg',
      nota: { es: 'Captura de la herramienta de análisis del consultor (interfaz en español).', en: 'Screenshot of the consultant’s analysis tool (interface in Spanish).' }
    }
  ]
};
