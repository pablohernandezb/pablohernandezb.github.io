// Translatable fields are { en, es } pairs; links, images and dates are shared.
const data = [
  {
    title: {
      en: 'Automated Regime Transformation Monitor',
      es: 'Monitor automatizado de transformación de régimen',
    },
    link: 'https://github.com/pablohernandezb/umbral-monitor',
    legend: {
      en: 'Analytical platform monitoring regime transformation in Venezuela through real-time data visualization and expert scenario consensus.',
      es: 'Plataforma analítica que monitorea la transformación del régimen en Venezuela mediante visualización de datos en tiempo real y el consenso de expertos sobre escenarios.',
    },
    image: '/images/projects/project_umbral.png',
    date: '2026-02-04',
    overview: {
      en: 'Umbral is a high-tech monitoring platform designed to track and visualize the complex dynamics of regime transformation. '
        + 'It aggregates fragmented data—from internet connectivity outages and GDELT media signals to political prisoner statistics—into a '
        + 'cohesive dashboard. The project bridges the gap between raw data science and political analysis, providing stakeholders with '
        + 'quantifiable metrics on potential transition scenarios.',
      es: 'Umbral es una plataforma de monitoreo de alta tecnología diseñada para rastrear y visualizar las complejas dinámicas de la transformación de un régimen. '
        + 'Agrega datos fragmentados —desde interrupciones de conectividad a internet y señales mediáticas de GDELT hasta estadísticas de presos políticos— en un '
        + 'tablero cohesivo. El proyecto tiende un puente entre la ciencia de datos y el análisis político, y ofrece a los actores interesados '
        + 'métricas cuantificables sobre posibles escenarios de transición.',
    },
    dataset: {
      en: [
        'Integrates multi-source data including IODA (Internet Outage Detection and Analysis) for real-time connectivity tracking.',
        'Utilizes GDELT Project Big Data to monitor media instability, sentiment tone, and international attention volume.',
        'Incorporates historical V-Dem (Varieties of Democracy) indices and the Democratic Episodes Event Dataset (DEED).',
        'Aggregates expert and public sentiment via a Likert-scale survey system to track perceived scenario probabilities.',
      ],
      es: [
        'Integra datos de múltiples fuentes, incluido IODA (Internet Outage Detection and Analysis), para el seguimiento de la conectividad en tiempo real.',
        'Utiliza los macrodatos del Proyecto GDELT para monitorear la inestabilidad mediática, el tono del sentimiento y el volumen de atención internacional.',
        'Incorpora los índices históricos de V-Dem (Varieties of Democracy) y el Democratic Episodes Event Dataset (DEED).',
        'Agrega la percepción de expertos y del público mediante un sistema de encuestas con escala Likert para dar seguimiento a la probabilidad percibida de cada escenario.',
      ],
    },
    tech: {
      en: [
        'Built with Next.js 15 (App Router), TypeScript, and Tailwind CSS for a modern, responsive interface.',
        'Backend powered by Supabase (PostgreSQL) with Row Level Security (RLS) and real-time subscriptions.',
        'Implements a STAR (Score Then Automatic Runoff) voting algorithm to derive daily consensus from expert and citizen submissions.',
        'Features a subnational Leaflet-based GIS dashboard with choropleth maps and horizon heatmaps for state-level analysis.',
      ],
      es: [
        'Construido con Next.js 15 (App Router), TypeScript y Tailwind CSS para una interfaz moderna y adaptable.',
        'Backend basado en Supabase (PostgreSQL) con seguridad a nivel de fila (RLS) y suscripciones en tiempo real.',
        'Implementa un algoritmo de votación STAR (Score Then Automatic Runoff) para obtener un consenso diario a partir de las respuestas de expertos y ciudadanos.',
        'Incluye un tablero SIG subnacional basado en Leaflet, con mapas coropléticos y mapas de calor de horizonte para el análisis a nivel estatal.',
      ],
    },
    challenges: {
      en: [
        'Managing high-frequency data ingestion within Vercel’s 10-second serverless execution limit required implementing aggressive parallel fetch patterns and cron job spacing.',
        'Developing a "Mock Mode" fallback system allowed for seamless development and testing without constant database dependency.',
        'Normalizing disparate data sources (RSS feeds, X API, IODA, and GDELT) into a unified bilingual (ES/EN) schema.',
      ],
      es: [
        'Gestionar la ingesta de datos de alta frecuencia dentro del límite de 10 segundos de ejecución serverless de Vercel requirió implementar patrones agresivos de solicitudes en paralelo y espaciar las tareas cron.',
        'Desarrollar un sistema de respaldo en "modo simulado" (Mock Mode) permitió desarrollar y probar sin fricciones, sin depender constantemente de la base de datos.',
        'Normalizar fuentes de datos dispares (feeds RSS, API de X, IODA y GDELT) en un esquema bilingüe (ES/EN) unificado.',
      ],
    },
    retrospective: {
      en: [
        'This project highlights the necessity of real-time monitoring in volatile political contexts, where traditional static reports become obsolete quickly.',
        'The inclusion of both expert and public "STAR voting" consensus panels successfully quantified the "vibe shift" in political expectations over time.',
        'Future development could involve using Claude-based NLP to perform deeper automated sentiment analysis on the aggregated news feed beyond simple categorization.',
      ],
      es: [
        'Este proyecto resalta la necesidad del monitoreo en tiempo real en contextos políticos volátiles, donde los informes estáticos tradicionales quedan obsoletos rápidamente.',
        'La inclusión de paneles de consenso con "votación STAR", tanto de expertos como del público, logró cuantificar el "cambio de ánimo" en las expectativas políticas a lo largo del tiempo.',
        'El desarrollo futuro podría incluir el uso de PLN basado en Claude para realizar un análisis de sentimiento automatizado más profundo sobre el flujo de noticias agregado, más allá de la simple categorización.',
      ],
    },
  },
  {
    title: {
      en: 'Dynamic Flow Explorer',
      es: 'Explorador dinámico de flujos',
    },
    link: 'https://github.com/pablohernandezb/sankey-diagram-alumnusb',
    legend: {
      en: 'Interactive dashboard visualizing the cash flow and resource allocation of the USB Alumni Association (AlumnUSB).',
      es: 'Tablero interactivo que visualiza el flujo de caja y la asignación de recursos de la Asociación de Egresados de la USB (AlumnUSB).',
    },
    image: '/images/projects/project_alumnusb_flow_explorer.png',
    date: '2025-10-01', // *Adjust date as needed*
    overview: {
      en: 'This project was developed to bring transparency and insight to the USB Alumni Association\'s financial ecosystem. '
        + 'It visualizes the complete lifecycle of charitable donations, tracking funds from their specific sources (donor cohorts, regions) '
        + 'to their final destination (scholarships, infrastructure, student programs). '
        + 'The tool replaces static reports with an interactive experience, allowing stakeholders to explore year-over-year trends in philanthropic support.',
      es: 'Este proyecto se desarrolló para aportar transparencia y comprensión al ecosistema financiero de la Asociación de Egresados de la USB. '
        + 'Visualiza el ciclo de vida completo de las donaciones benéficas, rastreando los fondos desde sus fuentes específicas (cohortes de donantes, regiones) '
        + 'hasta su destino final (becas, infraestructura, programas estudiantiles). '
        + 'La herramienta reemplaza los informes estáticos con una experiencia interactiva que permite a los actores interesados explorar las tendencias interanuales del apoyo filantrópico.',
    },
    dataset: {
      en: [
        'The data consists of internal financial and donor records provided by AlumnUSB.',
        'Data processing involved cleaning and aggregating transaction logs to categorize funds by "Source" (Alumni Year/Group) and "Target" (Program/Allocation).',
        'The dataset is structured to support temporal filtering, allowing users to view cash flows for specific fiscal years.',
      ],
      es: [
        'Los datos consisten en registros financieros internos y de donantes proporcionados por AlumnUSB.',
        'El procesamiento incluyó la limpieza y agregación de los registros de transacciones para clasificar los fondos por "Origen" (año/grupo de egresados) y "Destino" (programa/asignación).',
        'El conjunto de datos está estructurado para permitir filtros temporales, de modo que los usuarios puedan ver los flujos de caja de años fiscales específicos.',
      ],
    },
    tech: {
      en: [
        'Built using R and Shiny for the interactive web framework.',
        'Utilizes Plotly and custom D3.js integration to render the Sankey diagram, offering fine-grained control over node positioning and flow visualization.',
        'Implements a bilingual UI (English/Spanish) to serve the international alumni community.',
      ],
      es: [
        'Construido con R y Shiny como framework web interactivo.',
        'Utiliza Plotly y una integración personalizada con D3.js para renderizar el diagrama de Sankey, con un control detallado sobre la posición de los nodos y la visualización de los flujos.',
        'Implementa una interfaz bilingüe (inglés/español) para atender a la comunidad internacional de egresados.',
      ],
    },
    challenges: {
      en: [
        'One technical challenge was bridging the gap between R/Shiny and custom JavaScript to achieve specific layout requirements for the Sankey nodes that standard libraries could not handle.',
        'Ensuring the visualization remained readable and responsive across different devices while handling complex, multi-tiered financial flows.',
      ],
      es: [
        'Un desafío técnico fue integrar R/Shiny con JavaScript personalizado para lograr requisitos específicos de disposición de los nodos del diagrama de Sankey que las bibliotecas estándar no podían manejar.',
        'Garantizar que la visualización siguiera siendo legible y adaptable en distintos dispositivos mientras maneja flujos financieros complejos de varios niveles.',
      ],
    },
    retrospective: {
      en: [
        'This project demonstrates the value of "Data Storytelling" in the non-profit sector, turning dry financial spreadsheets into an engaging narrative.',
        'Future iterations could include predictive modeling to forecast donation trends based on historical alumni engagement patterns.',
        'The integration of multimedia elements (video testimonials linked to specific data nodes) successfully humanized the data, connecting dollars to actual student impact.',
      ],
      es: [
        'Este proyecto demuestra el valor de la "narrativa con datos" (data storytelling) en el sector sin fines de lucro, al convertir áridas hojas de cálculo financieras en una narrativa atractiva.',
        'Futuras versiones podrían incluir modelos predictivos para pronosticar tendencias de donaciones a partir de los patrones históricos de participación de los egresados.',
        'La integración de elementos multimedia (testimonios en video vinculados a nodos de datos específicos) logró humanizar los datos, conectando cada dólar con su impacto real en los estudiantes.',
      ],
    },
  },
  {
    title: {
      en: 'Causal Impact Analysis of Policy Changes',
      es: 'Análisis de impacto causal de cambios de política',
    },
    link: 'https://github.com/pablohernandezb/the-crisis-of-divided-government',
    legend: {
      en: 'Result from the Synthetic Control Method experiment on Legislative constraints in the executive index in Venezuela (1959-2021); the treatment year is 1998.',
      es: 'Resultado del experimento con el Método de Control Sintético sobre el índice de restricciones legislativas al Ejecutivo en Venezuela (1959-2021); el año de tratamiento es 1998.',
    },
    image: '/images/projects/project_crisis_divided_govt.png',
    date: '2023-04-01',
    overview: {
      en: 'This project examines the dynamics between the executive and the legislature during democratic backsliding, '
       + 'specifically focusing on Venezuela. It investigates how legislative constraints on the executive branch are affected '
       + 'during episodes of democratic breakdown and regressed autocracy. The study reveals '
       + 'how aspiring autocrats diminish legislative constraints and alter executive-legislative relations. It aims to determine '
       + 'and quantify the decline of legislative constraints and their sub-components during democratic backsliding.',
      es: 'Este proyecto examina la dinámica entre el Ejecutivo y el Legislativo durante el retroceso democrático, '
       + 'con especial atención a Venezuela. Investiga cómo se ven afectadas las restricciones legislativas sobre el Poder Ejecutivo '
       + 'durante episodios de quiebre democrático y de autocracia regresiva. El estudio revela '
       + 'cómo los aspirantes a autócratas reducen las restricciones legislativas y alteran las relaciones entre el Ejecutivo y el Legislativo. '
       + 'Su objetivo es determinar y cuantificar el declive de las restricciones legislativas y de sus subcomponentes durante el retroceso democrático.',
    },
    dataset: {
      en: [
        'This project primarily uses data from the Varieties of Democracy (V-Dem) project and the Episodes of Regime Transition (ERT) datasets.',
        'The V-Dem dataset provides panel data on democratization and autocratization processes, including measurements of democracy and executive-legislative relations.',
        'The resulting dataset includes 37 countries from 1959 to 2019.',
      ],
      es: [
        'Este proyecto utiliza principalmente datos del proyecto Varieties of Democracy (V-Dem) y de las bases Episodes of Regime Transition (ERT).',
        'La base de datos de V-Dem ofrece datos de panel sobre procesos de democratización y autocratización, incluidas mediciones de la democracia y de las relaciones Ejecutivo-Legislativo.',
        'El conjunto de datos resultante incluye 37 países entre 1959 y 2019.',
      ],
    },
    tech: {
      en: [
        'This project relies mainly on the Synthetic Control Method (SCM).',
        'This method involves constructing a "synthetic" Venezuela, a combination of other countries that closely resembles Venezuela in political, social, and economic aspects before the onset of democratic backsliding.',
        'The SCM is used to compare the actual post-treatment outcomes in Venezuela with the counterfactual outcomes that would have been expected had the democratic backsliding not occurred.',
      ],
      es: [
        'Este proyecto se basa principalmente en el Método de Control Sintético (SCM, por sus siglas en inglés).',
        'Este método consiste en construir una Venezuela "sintética": una combinación de otros países que se asemeja estrechamente a Venezuela en aspectos políticos, sociales y económicos antes del inicio del retroceso democrático.',
        'El SCM se utiliza para comparar los resultados reales de Venezuela posteriores al tratamiento con los resultados contrafactuales que se habrían esperado si el retroceso democrático no hubiera ocurrido.',
      ],
    },
    challenges: {
      en: [
        'One of the main limitations was the difficulty of finding countries similar to Venezuela during the period of study. The V-Dem project datasets helped overcome the issue of not having data that could be collected on the field.',
        'The timeframe from this project was less than six months, which diminished the expectation of doing field work but opened the opportunity for causal inference approaches such as SCM.',
      ],
      es: [
        'Una de las principales limitaciones fue la dificultad de encontrar países similares a Venezuela durante el período de estudio. Las bases de datos del proyecto V-Dem ayudaron a superar la falta de datos que pudieran recolectarse en campo.',
        'El plazo de este proyecto fue de menos de seis meses, lo que redujo la posibilidad de hacer trabajo de campo, pero abrió la oportunidad de aplicar enfoques de inferencia causal como el SCM.',
      ],
    },
    retrospective: {
      en: [
        'With a more mixed-method approach, this project could be expanded in the future to include study cases such as Hungary in Europe.',
        'Another limitation and opportunity for this project should be focused on comparing the four different legislatures (2000-2006, 2006-2011, 2011-2016, and 2016-2021) during the historical period known as Bolivarian Revolution when Chávez came to power in 1998.',
        'I produced research results relying on computer experiments and curated dataset at a fast pace, which allowed me to comply with the time restrictions.',
      ],
      es: [
        'Con un enfoque de métodos mixtos, este proyecto podría ampliarse en el futuro para incluir casos de estudio como Hungría en Europa.',
        'Otra limitación, y a la vez oportunidad, de este proyecto está en comparar las cuatro legislaturas (2000-2006, 2006-2011, 2011-2016 y 2016-2021) del período histórico conocido como la Revolución Bolivariana, que comenzó cuando Chávez llegó al poder en 1998.',
        'Produje resultados de investigación a un ritmo acelerado, apoyándome en experimentos computacionales y en un conjunto de datos curado, lo que me permitió cumplir con las restricciones de tiempo.',
      ],
    },
  },
  {
    title: {
      en: 'Network Graph Analysis for Corruption & Fraud Detection',
      es: 'Análisis de redes para la detección de corrupción y fraude',
    },
    link: 'https://github.com/pablohernandezb/the-long-trace-of-oil-money',
    image: '/images/projects/project_long_trace.png',
    legend: {
      en: 'Graphical representation of the corruption network in Venezuela: On the left, '
       + 'corruption networks by actors with international trials; red nodes have trials '
       + 'while blue not. Size of the nodes indicates the number of countries they operate. '
       + 'On the right, corruption groups by edge betweenness and the relations between them.',
      es: 'Representación gráfica de la red de corrupción en Venezuela. A la izquierda, '
       + 'redes de corrupción según los actores con juicios internacionales: los nodos rojos tienen juicios '
       + 'y los azules no; el tamaño de los nodos indica el número de países en los que operan. '
       + 'A la derecha, grupos de corrupción según la intermediación de aristas (edge betweenness) y las relaciones entre ellos.',
    },
    date: '2021-05-01',
    overview: {
      en: 'It uses social network analysis (SNA) to identify key actors and the resilience of these networks. '
        + 'The study aims to provide knowledge on how these connections are formed and propose policy reforms to hinder their formation. '
        + 'The object of this project has both academic and political implications. '
        + 'It tests theoretical expectations of SNA in the context of corruption networks. '
        + 'The study assesses the international community\'s behavior in disrupting corruption networks, comparing it to the US\'s behavior.',
      es: 'Utiliza el análisis de redes sociales (ARS) para identificar a los actores clave y la resiliencia de estas redes. '
        + 'El estudio busca aportar conocimiento sobre cómo se forman estas conexiones y proponer reformas de política pública que dificulten su formación. '
        + 'El objeto de este proyecto tiene implicaciones tanto académicas como políticas. '
        + 'Pone a prueba expectativas teóricas del ARS en el contexto de las redes de corrupción. '
        + 'El estudio evalúa el comportamiento de la comunidad internacional para desarticular redes de corrupción y lo compara con el de Estados Unidos.',
    },
    dataset: {
      en: [
        'The primary data source is the Transparency International (2020) report, "Chavismo Inc.", in collaboration with Alianza Rebelde Investiga (ARI) and CONNECTAS.',
        'The report covers 86 investigation cases across 61 countries, involving 751 agents (persons of interest) and 239 institutions.',
        'The social network includes over 3,900 relationships, including occupied functions, corruption denunciations, enablers, family ties, business connections, international trials, company connections, sanctions, contracts, friendships, student connections, enemies, company integration, human rights violations, and designations by public officials.',
      ],
      es: [
        'La fuente principal de datos es el informe de Transparencia Internacional (2020) "Chavismo Inc.", elaborado en colaboración con Alianza Rebelde Investiga (ARI) y CONNECTAS.',
        'El informe abarca 86 casos de investigación en 61 países, con 751 agentes (personas de interés) y 239 instituciones.',
        'La red social incluye más de 3900 relaciones, entre ellas: funciones ejercidas, denuncias de corrupción, facilitadores, lazos familiares, conexiones de negocios, juicios internacionales, conexiones entre empresas, sanciones, contratos, amistades, vínculos estudiantiles, enemistades, integración empresarial, violaciones de derechos humanos y designaciones por parte de funcionarios públicos.',
      ],
    },
    tech: {
      en: [
        'The research employs the Statnet package in R and associated libraries for network analysis.',
        'Techniques for assessing and disrupting dark networks are used, drawing from the sub-discipline within Social Network Analysis (SNA).',
        'Quadratic Assignment Procedure (QAP) and logistic regression are used to determine tie formation and the likelihood of international or US trials for corruption.',
        'Factor analysis is employed on centrality measurements.',
      ],
      es: [
        'La investigación emplea el paquete Statnet de R y bibliotecas asociadas para el análisis de redes.',
        'Se utilizan técnicas para evaluar y desarticular redes oscuras (dark networks), provenientes de esta subdisciplina del análisis de redes sociales (ARS).',
        'Se usan el Procedimiento de Asignación Cuadrática (QAP) y la regresión logística para determinar la formación de vínculos y la probabilidad de juicios por corrupción a nivel internacional o en Estados Unidos.',
        'Se aplica análisis factorial a las medidas de centralidad.',
      ],
    },
    challenges: {
      en: [
        'Data limitations are a significant challenge when studying dark networks.',
        'The hidden nature of corruption networks makes it difficult to assess their organization and power distribution.',
        'The study seeks to fill the gap in determining the actual brokers of the network and delving into its functioning.',
        'Addresses the need to move beyond descriptive analysis based on observational data and centrality measurements to draw causal links.',
      ],
      es: [
        'Las limitaciones de datos son un desafío importante al estudiar redes oscuras.',
        'La naturaleza oculta de las redes de corrupción dificulta evaluar su organización y la distribución del poder.',
        'El estudio busca llenar el vacío en la identificación de los verdaderos intermediarios (brokers) de la red y profundizar en su funcionamiento.',
        'Atiende la necesidad de ir más allá del análisis descriptivo basado en datos observacionales y medidas de centralidad para establecer vínculos causales.',
      ],
    },
    retrospective: {
      en: [
        'Learned that measuring prestige using cutpoint strength and brokerage level in addition to centrality offers a more precise method to determine the most important actors within the network.',
        'More data is needed to better characterize the actors. A more holistic approach that includes different measures.',
        'A potential gap to fill in future studies relates to the social dimension, given the limited data on friends, enemies, and student colleagues within the network.',
      ],
      es: [
        'Aprendí que medir el prestigio mediante la fuerza de los puntos de corte (cutpoints) y el nivel de intermediación, además de la centralidad, ofrece un método más preciso para identificar a los actores más importantes de la red.',
        'Se necesitan más datos para caracterizar mejor a los actores, con un enfoque más holístico que incluya distintas medidas.',
        'Un posible vacío por llenar en estudios futuros tiene que ver con la dimensión social, dados los escasos datos sobre amigos, enemigos y compañeros de estudios dentro de la red.',
      ],
    },
  },
];

export default data;
