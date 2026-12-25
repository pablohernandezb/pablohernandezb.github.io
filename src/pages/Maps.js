/* eslint-disable  import/no-unresolved */
import React from 'react';
import { Link } from 'react-router-dom';
import { SlideshowLightbox } from 'lightbox.js-react';

import Main from '../layouts/Main';
import Prose from '../components/Template/Prose';
import ScrollToTopButton from '../components/Template/ScrollToTopButton';
import { useLanguage } from '../i18n/LanguageContext';

const ARCGIS = 'https://www.esri.com/en-us/arcgis/products/arcgis-pro/overview';
const EMAIL = '[hi[at]pablohernandezb.dev](mailto:hi@pablohernandezb.dev)';

// `cover: true` crops the image to a uniform tile in the gallery.
const galleries = {
  arcgis: [
    { src: '/images/maps/map_caprockcanions.webp', alt: { en: 'Caprock Canyons', es: 'Parque Estatal Caprock Canyons' } },
    { src: '/images/maps/map_tornado_damage_anderson_tx.webp', alt: { en: 'Tornado Damage in Anderson, TX', es: 'Daños por tornado en Anderson, TX' } },
    { src: '/images/maps/map_affected_areas_galveston_tx.webp', alt: { en: 'Affected Areas in Galveston, TX', es: 'Zonas afectadas en Galveston, TX' } },
    { src: '/images/maps/map_hurricane_galveston_tx.webp', alt: { en: 'Hurricane Damage in Galveston, TX', es: 'Daños por huracán en Galveston, TX' } },
  ],
  earthEngine: [
    { src: '/images/maps/gee_lubbock_landsat.webp', alt: { en: 'Landsat. Lubbock, TX.', es: 'Landsat. Lubbock, TX.' } },
    { src: '/images/maps/gee_lubbock_NDVI_Explorer_App.webp', alt: { en: 'NDVI Explorer App. Lubbock, TX.', es: 'Aplicación NDVI Explorer. Lubbock, TX.' } },
    { src: '/images/maps/gee_lubbock_medianSR.webp', alt: { en: 'Median SR. Lubbock, TX.', es: 'Reflectancia superficial mediana. Lubbock, TX.' } },
    { src: '/images/maps/gee_machine_learning.webp', alt: { en: 'Machine Learning. Lubbock, TX.', es: 'Aprendizaje automático. Lubbock, TX.' } },
  ],
  orinoco: [
    { src: '/images/maps/gee_oma_truecolor_2021.webp', alt: { en: 'Truecolor. OMA, Bolivar, Venezuela.', es: 'Color verdadero. AMO, Bolívar, Venezuela.' } },
    { src: '/images/maps/gee_oma_RF_classification_2021.webp', alt: { en: 'RF Classification. OMA, Bolivar, Venezuela.', es: 'Clasificación RF. AMO, Bolívar, Venezuela.' } },
    { src: '/images/maps/gee_oma_ndvi_2016_2021.webp', alt: { en: 'NDVI. OMA, Bolivar, Venezuela.', es: 'NDVI. AMO, Bolívar, Venezuela.' } },
    { src: '/images/maps/gee_oma_infrared_2021.webp', alt: { en: 'Infrared. OMA, Bolivar, Venezuela.', es: 'Infrarrojo. AMO, Bolívar, Venezuela.' } },
  ],
  spatialR: [
    { src: '/images/maps/3d_power_plant_venezuela_color_PRINT.webp', cover: true, alt: { en: 'Power Plants of Venezuela.', es: 'Plantas eléctricas de Venezuela.' } },
    { src: '/images/maps/venezuela-3d-river-basins_PRINT.webp', cover: true, alt: { en: 'River Basins of Venezuela.', es: 'Cuencas hidrográficas de Venezuela.' } },
    { src: '/images/maps/map_3d_relief_VE.webp', cover: true, alt: { en: 'Tanaka Relief Map, Venezuela.', es: 'Mapa de relieve Tanaka, Venezuela.' } },
    { src: '/images/maps/venezuela-bivariate-3d-PRINT.webp', cover: true, alt: { en: 'Temperature and Precipitation (1981-2010), Venezuela.', es: 'Temperatura y precipitación (1981-2010), Venezuela.' } },
  ],
  socioeconomic: [
    { src: '/images/maps/caracas_grdi.webp', cover: true, alt: { en: 'Poverty in the Caracas Metropolitan Area.', es: 'Pobreza en el Área Metropolitana de Caracas.' } },
    { src: '/images/maps/lake_of_valencia_PRINT.webp', cover: true, alt: { en: 'Bathymetry of Lake Valencia, Venezuela.', es: 'Batimetría del Lago de Valencia, Venezuela.' } },
    { src: '/images/maps/venezuela-population-change-PRINT.webp', cover: true, alt: { en: 'Population Change (2015-2025), Venezuela.', es: 'Cambio poblacional (2015-2025), Venezuela.' } },
    { src: '/images/maps/shipping_traffic_bytype_VENEZUELA_with_ports_PRINT.webp', cover: true, alt: { en: 'Shipping Traffic by type, Venezuela.', es: 'Tráfico marítimo por tipo de embarcación, Venezuela.' } },
  ],
};

// Page copy is markdown: [text](url) makes a link.
const content = {
  en: {
    title: 'Maps',
    description: "Learn about Pablo Hernandez Borges's maps.",
    subtitle: 'Mapping the world, one data point at a time',
    arcgis: {
      heading: 'Crafting Spatial Narratives',
      intro: `My cartographic journey began with [ArcGIS Pro](${ARCGIS}), a powerful tool for transforming raw geospatial data into compelling visual stories. These maps highlight my ability to analyze complex datasets, from satellite imagery to demographic layers, revealing hidden patterns in landscapes and societies. Whether mapping vegetation health with NDVI indices or creating 3D relief models of rugged terrains, each project pushed the boundaries of design and functionality, blending science with artistry to communicate insights that drive informed decisions.`,
      outro: `Through [ArcGIS Pro](${ARCGIS}), I've honed skills in geoprocessing, symbology, and layout design, ensuring every map is not just accurate but also intuitive and engaging. This foundation ignited my passion for spatial storytelling, inspiring me to explore how maps can bridge data and human experience.`,
    },
    earthEngine: {
      heading: 'Planetary-Scale Remote Sensing',
      intro: 'As the scale of my questions grew, I moved into the cloud. Using [Google Earth Engine](https://earthengine.google.com/) (GEE), I harness petabytes of satellite imagery (Landsat, Sentinel, MODIS) to monitor environmental change over decades. By writing custom JavaScript API scripts, I bypass the limitations of local hardware to perform multi-spectral analysis, land-cover classification, and time-series monitoring at a global scale.',
    },
    orinoco: {
      heading: 'Orinoco Mining Arc Study',
      intro: "In this targeted GEE project, I analyzed the Orinoco Mining Arc in Venezuela, leveraging high-resolution satellite data to assess mining impacts on ecosystems. By integrating Landsat and Sentinel imagery with machine learning algorithms, I mapped NDVI, surface reflectance, RF classification, and forest loss, revealing the human footprint on one of the world's richest mineral regions. This work sharpened my expertise in environmental justice and policy-driven cartography, inspiring me to advocate for sustainable resource management through data-driven narratives.",
    },
    spatialR: {
      heading: 'Spatial Data Science',
      intro: 'The peak of my spatial workflow is [R](https://cran.rstudio.com/) and [RStudio](https://posit.co/download/rstudio-desktop/). Moving to a code-first approach allows for 100% reproducibility and the integration of advanced statistics into map-making. Using packages like sf, elevatr, terra, and rayshader, I treat every map as a statistical graphic, ensuring that the visual output is as mathematically rigorous as it is aesthetically compelling.',
    },
    socioeconomic: {
      heading: 'Socio-Economic Analytics & Global Trends',
      intro: 'Beyond aesthetics, I use [R](https://cran.rstudio.com/) to solve complex spatial problems. I focus on mapping human systems: modeling poverty through proxy data, analyzing maritime traffic density from AIS data, and visualizing local GDP. These maps are designed to inform policy and uncover the hidden spatial patterns of human activity.',
    },
    closing: {
      heading: 'The Path Ahead',
      intro: `My journey with cartography is always evolving. If you'd like to discuss the intersection of data and geography or need help visualizing spatial patterns, please feel free to email me at ${EMAIL}.`,
    },
  },
  es: {
    title: 'Mapas',
    description: 'Conoce los mapas de Pablo Hernández Borges.',
    subtitle: 'Cartografiando el mundo, un dato a la vez',
    arcgis: {
      heading: 'Construyendo narrativas espaciales',
      intro: `Mi recorrido cartográfico comenzó con [ArcGIS Pro](${ARCGIS}), una poderosa herramienta para transformar datos geoespaciales en bruto en historias visuales convincentes. Estos mapas muestran mi capacidad para analizar conjuntos de datos complejos, desde imágenes satelitales hasta capas demográficas, revelando patrones ocultos en paisajes y sociedades. Ya sea mapeando la salud de la vegetación con índices NDVI o creando modelos de relieve 3D de terrenos escarpados, cada proyecto llevó al límite el diseño y la funcionalidad, combinando ciencia y arte para comunicar hallazgos que impulsan decisiones informadas.`,
      outro: `Con [ArcGIS Pro](${ARCGIS}) perfeccioné mis habilidades en geoprocesamiento, simbología y diseño de composiciones, para que cada mapa no solo sea preciso, sino también intuitivo y atractivo. Esta base encendió mi pasión por la narrativa espacial y me inspiró a explorar cómo los mapas pueden tender puentes entre los datos y la experiencia humana.`,
    },
    earthEngine: {
      heading: 'Teledetección a escala planetaria',
      intro: 'A medida que crecía la escala de mis preguntas, me mudé a la nube. Con [Google Earth Engine](https://earthengine.google.com/) (GEE) aprovecho petabytes de imágenes satelitales (Landsat, Sentinel, MODIS) para monitorear cambios ambientales a lo largo de décadas. Mediante scripts personalizados con su API de JavaScript, supero las limitaciones del hardware local para realizar análisis multiespectrales, clasificación de la cobertura terrestre y monitoreo de series de tiempo a escala global.',
    },
    orinoco: {
      heading: 'Estudio del Arco Minero del Orinoco',
      intro: 'En este proyecto específico en GEE analicé el Arco Minero del Orinoco en Venezuela, aprovechando datos satelitales de alta resolución para evaluar el impacto de la minería en los ecosistemas. Al integrar imágenes Landsat y Sentinel con algoritmos de aprendizaje automático, mapeé el NDVI, la reflectancia superficial, la clasificación con Random Forest (RF) y la pérdida de bosque, revelando la huella humana en una de las regiones minerales más ricas del mundo. Este trabajo afinó mi experiencia en justicia ambiental y cartografía orientada a políticas públicas, y me inspiró a abogar por una gestión sostenible de los recursos a través de narrativas basadas en datos.',
    },
    spatialR: {
      heading: 'Ciencia de datos espaciales',
      intro: 'La cima de mi flujo de trabajo espacial es [R](https://cran.rstudio.com/) con [RStudio](https://posit.co/download/rstudio-desktop/). Adoptar un enfoque basado en código permite una reproducibilidad del 100% y la integración de estadística avanzada en la creación de mapas. Con paquetes como sf, elevatr, terra y rayshader, trato cada mapa como un gráfico estadístico, de modo que el resultado visual sea tan riguroso matemáticamente como atractivo estéticamente.',
    },
    socioeconomic: {
      heading: 'Analítica socioeconómica y tendencias globales',
      intro: 'Más allá de la estética, uso [R](https://cran.rstudio.com/) para resolver problemas espaciales complejos. Me enfoco en mapear sistemas humanos: modelar la pobreza mediante datos indirectos (proxies), analizar la densidad del tráfico marítimo a partir de datos AIS y visualizar el PIB local. Estos mapas están diseñados para orientar políticas públicas y descubrir los patrones espaciales ocultos de la actividad humana.',
    },
    closing: {
      heading: 'El camino por delante',
      intro: `Mi camino en la cartografía está en constante evolución. Si quieres conversar sobre la intersección entre datos y geografía, o necesitas ayuda para visualizar patrones espaciales, no dudes en escribirme a ${EMAIL}.`,
    },
  },
};

const coverStyle = { width: '50%', objectFit: 'cover', objectPosition: 'center' };

const Maps = () => {
  const { lang, localize } = useLanguage();
  const c = localize(content);
  const g = localize(galleries);

  // Remount on language change so the lightbox picks up the new alt text.
  const gallery = (images) => (
    <p>
      <SlideshowLightbox key={lang} className="images" showThumbnails theme="lightbox">
        {images.map(({ src, alt, cover }) => (
          <img key={src} alt={alt} src={src} style={cover ? coverStyle : undefined} />
        ))}
      </SlideshowLightbox>
    </p>
  );

  return (
    <Main title={c.title} description={c.description}>
      <article className="post" id="maps">
        <header>
          <div className="title">
            <h2>
              <Link to="/maps">{c.title}</Link>
            </h2>
            <p>{c.subtitle}</p>
          </div>
        </header>
        <h3>{c.arcgis.heading}</h3>
        <Prose>{c.arcgis.intro}</Prose>
        {gallery(g.arcgis)}
        <Prose>{c.arcgis.outro}</Prose>
        <h3>{c.earthEngine.heading}</h3>
        <Prose>{c.earthEngine.intro}</Prose>
        {gallery(g.earthEngine)}
        <h3>{c.orinoco.heading}</h3>
        <Prose>{c.orinoco.intro}</Prose>
        {gallery(g.orinoco)}
        <h3>{c.spatialR.heading}</h3>
        <Prose>{c.spatialR.intro}</Prose>
        {gallery(g.spatialR)}
        <h3>{c.socioeconomic.heading}</h3>
        <Prose>{c.socioeconomic.intro}</Prose>
        {gallery(g.socioeconomic)}
        <h3>{c.closing.heading}</h3>
        <Prose>{c.closing.intro}</Prose>
        <ScrollToTopButton />
      </article>
    </Main>
  );
};

export default Maps;
