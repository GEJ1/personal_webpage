// ─────────────────────────────────────────────────────────────
//  TODO EL CONTENIDO DEL SITIO VIVE ACÁ.
//  Para actualizar la página, editá este archivo y hacé push a main.
//  Los textos traducibles son { en, es }; los que no, un string.
// ─────────────────────────────────────────────────────────────

export type Lang = 'en' | 'es';
export type Text = string | { en: string; es: string };
export const t = (x: Text, lang: Lang) => (typeof x === 'string' ? x : x[lang]);

export const profile = {
  name: 'Gustavo Juantorena',
  photo: '/gus.jpg',
  role: { en: 'Technical Project Manager', es: 'Technical Project Manager' },
  affiliation: 'LIAA · ICC (UBA–CONICET)',
  degree: { en: 'PhD in Computer Science, Universidad de Buenos Aires', es: 'Doctor en Ciencias de la Computación, Universidad de Buenos Aires' },
  email: 'gjuantorena@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/GEJ1' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gustavo-juantorena-1674b2a4/' },
    { label: 'Substack', url: 'https://gustavojuantorena.substack.com' },
    { label: 'Medium', url: 'https://medium.com/@gjuantorena' },
    { label: 'X / Twitter', url: 'https://twitter.com/GJuantorena' },
  ],
};

export const about: Text[] = [
  {
    en: 'I am a neuroscientist with a PhD in Computer Science from the Universidad de Buenos Aires. I work at the <a href="http://liaa.dc.uba.ar/">Laboratory of Applied Artificial Intelligence</a> (LIAA, ICC, UBA–CONICET), where I lead technology projects in educational assessment.',
    es: 'Soy neurocientífico y doctor en Ciencias de la Computación por la Universidad de Buenos Aires. Trabajo en el <a href="http://liaa.dc.uba.ar/">Laboratorio de Inteligencia Artificial Aplicada</a> (LIAA, ICC, UBA–CONICET), donde lidero proyectos de tecnología para la evaluación educativa.',
  },
  {
    en: 'My doctoral research focused on computational psychiatry and digital neuropsychology: using high-precision hand and eye movements recorded during neuropsychological tests to detect early signs of cognitive impairment. I co-created and maintain <a href="https://github.com/NeuroLIAA/pyxations">pyxations</a>, a Python library for eye-tracking data.',
    es: 'Mi investigación doctoral se centró en psiquiatría computacional y neuropsicología digital: usar movimientos de mano y de ojos de alta precisión, registrados durante pruebas neuropsicológicas, para detectar signos tempranos de deterioro cognitivo. Soy co-creador y mantenedor de <a href="https://github.com/NeuroLIAA/pyxations">pyxations</a>, una biblioteca de Python para datos de eye tracking.',
  },
];

// Lo que estoy haciendo ahora (sección destacada)
export const current = {
  title: { en: 'Technology for educational assessment', es: 'Tecnología para la evaluación educativa' },
  role: { en: 'Technical Project Manager · LIAA', es: 'Technical Project Manager · LIAA' },
  period: { en: 'Apr 2026 – present', es: 'abr. 2026 – actualidad' },
  body: [
    {
      en: 'I lead technology projects in educational assessment, from product definition to delivery, bridging research and engineering.',
      es: 'Lidero proyectos de tecnología en evaluación educativa, desde la definición del producto hasta la entrega, como puente entre la investigación y la ingeniería.',
    },
    {
      en: 'The work spans digital platforms where students take assessments at scale, results reports for schools and education authorities, and the data pipelines in between.',
      es: 'El trabajo abarca plataformas digitales donde los estudiantes rinden evaluaciones a gran escala, reportes de resultados para escuelas y autoridades educativas, y los procesos de datos que los conectan.',
    },
  ] as Text[],
};

export const news = [
  { date: '2026-11', text: { en: 'Our mouse-based screening for mild cognitive impairment was covered by <a href="#media">CONICET and Infobae</a>.', es: 'Nuestro screening de deterioro cognitivo leve basado en el mouse salió en <a href="#media">CONICET e Infobae</a>.' } },
  { date: '2026-10', text: { en: 'Defended my PhD in Computer Science (UBA) with highest honors.', es: 'Defendí mi doctorado en Ciencias de la Computación (UBA), con calificación Sobresaliente.' } },
  { date: '2026-07', text: { en: 'New paper in <em>Scientific Reports</em> on detecting MCI from mouse trajectories.', es: 'Nuevo paper en <em>Scientific Reports</em> sobre detección de DCL a partir de trayectorias del mouse.' } },
  { date: '2026-04', text: { en: 'Started as Technical Project Manager for educational assessment projects at LIAA.', es: 'Empecé como Technical Project Manager de proyectos de evaluación educativa en el LIAA.' } },
];

export const publications = [
  {
    year: 2026,
    title: 'Machine learning based digital assessment of mild cognitive impairment using mouse trajectories during the trail making test',
    authors: 'G. E. Juantorena, G. Capelo, B. D. Leon Vallejos, A. Ibáñez, A. Petroni, W. Berrios, M. C. Fernández, J. E. Kamienkowski',
    venue: 'Scientific Reports',
    url: 'https://doi.org/10.1038/s41598-026-62955-9',
  },
  {
    year: 2024,
    title: 'Enhancing Cognitive Assessment: Integrating Hand and Eye Tracking in the Digital Trail-Making Test for Mild Cognitive Impairment',
    authors: 'G. Juantorena, W. Berrios, M. C. Fernández, A. Ibáñez, A. Petroni, J. E. Kamienkowski',
    venue: 'ETRA 2024 · ACM Symposium on Eye Tracking Research and Applications',
    url: 'https://dl.acm.org/doi/10.1145/3649902.3655648',
  },
  {
    year: 2023,
    title: 'Web-based eye-tracking for remote cognitive assessments: The anti-saccade task as a case study',
    authors: 'G. E. Juantorena, F. Figari, A. Petroni, J. E. Kamienkowski',
    venue: 'bioRxiv (preprint)',
    url: 'https://www.biorxiv.org/content/10.1101/2023.07.11.548447v1.abstract',
  },
  {
    year: 2022,
    title: 'Unveiling Trail Making Test: visual and manual trajectories indexing multiple executive processes',
    authors: 'I. Linari, G. E. Juantorena, A. Ibáñez, A. Petroni, J. E. Kamienkowski',
    venue: 'Scientific Reports',
    url: 'https://www.nature.com/articles/s41598-022-16431-9',
  },
];
// Cómo aparece mi nombre en la lista de autores (se resalta en negrita)
export const selfAuthor = /G\.( E\.)? Juantorena/;

export const software = [
  {
    name: 'pyxations',
    url: 'https://github.com/NeuroLIAA/pyxations',
    text: { en: 'Python library for processing eye-tracking data and events. Co-creator and lead maintainer.', es: 'Biblioteca de Python para procesar datos y eventos de eye tracking. Co-creador y mantenedor principal.' },
  },
];

export const press = [
  {
    outlet: 'Infobae',
    date: '2026-11-28',
    title: 'Una IA argentina detecta señales tempranas de deterioro cognitivo a través del uso del mouse de la computadora',
    url: 'https://www.infobae.com/salud/ciencia/2026/11/28/una-ia-argentina-detecta-senales-tempranas-de-deterioro-cognitivo-a-traves-del-uso-del-mouse-de-la-computadora/',
  },
  {
    outlet: 'CONICET',
    date: '2026-11-27',
    title: 'Una IA podría detectar los primeros signos de deterioro cognitivo a partir del movimiento del mouse',
    url: 'https://www.conicet.gov.ar/una-ia-que-podria-detectar-los-primeros-signos-de-deterioro-cognitivo-a-partir-del-movimiento-del-mouse/',
  },
];

// Podcasts, entrevistas y charlas (YouTube: la miniatura se arma sola con el id)
export const talks = [
  { youtube: 'EIJ-9gLuiX8', kind: { en: 'Interview', es: 'Entrevista' }, title: { en: 'How to learn Data Science', es: 'Cómo aprender Data Science' }, url: 'https://youtu.be/EIJ-9gLuiX8' },
  { youtube: 'YEBiJxqIjdY', kind: { en: 'Talk', es: 'Charla' }, title: { en: 'Monitoring Alzheimer with Artificial Intelligence', es: 'Monitoreo del Alzheimer con Inteligencia Artificial' }, url: 'https://youtu.be/YEBiJxqIjdY' },
  { youtube: '0LT4kr-GPBA', kind: { en: 'Podcast', es: 'Podcast' }, title: { en: 'freeCodeCamp en Español, ep. 22: data science and neuroscience', es: 'freeCodeCamp en Español, ep. 22: ciencia de datos y neurociencia' }, url: 'https://www.youtube.com/watch?v=0LT4kr-GPBA' },
  { youtube: 'KP-okY7gt5c', kind: { en: 'Interview', es: 'Entrevista' }, title: { en: 'From Neuroscience to Data Science', es: 'De la neurociencia a la ciencia de datos' }, url: 'https://youtu.be/KP-okY7gt5c' },
];

export const teaching = [
  { title: { en: 'Machine Learning module, Neurodiplomatura', es: 'Módulo de Machine Learning, Neurodiplomatura' }, where: 'Neurotransmitiendo · 2026', url: 'https://github.com/GEJ1/curso-ml-neurotransmitiendo' },
  { title: { en: 'Analysis and visualization with Python for Neuroscience', es: 'Análisis y visualización con Python para Neurociencias' }, where: 'SAN 2022', url: 'https://github.com/gastonbujia/curso-visualizacion-datos-SAN-2022' },
  { title: { en: 'Web scraping with Python', es: 'Web scraping con Python' }, where: 'freeCodeCamp', url: 'https://github.com/GEJ1/web_scraping_freecodecamp' },
  { title: { en: 'Python automation', es: 'Automatización con Python' }, where: 'YouTube', url: 'https://youtu.be/IRGrqXHDMxM' },
];

// Artículos (todos en español salvo que se indique). `code` es opcional.
export const writing = [
  { title: 'Construyendo un buscador semántico para LinkedIn con Streamlit y Sentence Transformers', where: 'Substack', url: 'https://gustavojuantorena.substack.com/p/construyendo-un-buscador-semantico', code: 'https://github.com/GEJ1/buscador-linkedin/' },
  { title: 'Listas (y otros tipos) por comprensión en Python', where: 'Substack', url: 'https://gustavojuantorena.substack.com/p/listas-y-otros-tipos-por-comprension', code: 'https://github.com/GEJ1/substack/blob/main/comprension.ipynb' },
  { title: 'Los métodos mágicos de Python', where: 'Substack', url: 'https://gustavojuantorena.substack.com/p/los-metodos-magicos-de-python-que', code: 'https://github.com/GEJ1/substack/blob/main/Metodos_Magicos_Python.ipynb' },
  { title: '*args y **kwargs en Python', where: 'Substack', url: 'https://gustavojuantorena.substack.com/p/args-y-kwargs-en-python', code: 'https://github.com/GEJ1/substack/blob/main/args_kwargs.ipynb' },
  { title: 'The not so short tutorial for studying ERPs using EEGLAB and custom MATLAB scripting', where: 'Medium', url: 'https://gjuantorena.medium.com/the-not-so-short-tutorial-for-study-erps-using-eeglab-custom-scripting-in-matlab-7d6800ec62ef' },
  { title: 'Cómo programar fácilmente experimentos comportamentales online utilizando jsPsych', where: 'Medium', url: 'https://gjuantorena.medium.com/como-programar-f%C3%A1cilmente-experimentos-comportamentales-online-utilizando-jspysch-2a9d5c8c3b5' },
  { title: 'Cómo subir experimentos comportamentales a la web fácil y gratis con jsPsych y Cognition.run', where: 'Medium', url: 'https://gjuantorena.medium.com/como-subir-experimentos-comportamentales-a-la-web-f%C3%A1cil-y-gratis-con-jspsych-y-cognition-run-c8631a3fccb7' },
  { title: 'Cómo empezar a analizar datos con Python usando Google Colab', where: 'Medium', url: 'https://gjuantorena.medium.com/como-empezar-a-analizar-datos-con-python-usando-google-colab-1e3cf68cba' },
  { title: 'Por qué se ven así los DataFrames de pandas en un Jupyter Notebook', where: 'Medium', url: 'https://gjuantorena.medium.com/por-qu%C3%A9-se-ven-as%C3%AD-los-dataframes-de-pandas-en-un-jupyter-notebook-e411878a82f5' },
];

// Textos de la interfaz
export const ui = {
  nav: { about: { en: 'About', es: 'Sobre mí' }, current: { en: 'Current work', es: 'Trabajo actual' }, research: { en: 'Research', es: 'Investigación' }, media: { en: 'Media', es: 'Prensa' }, teaching: { en: 'Teaching', es: 'Docencia' }, writing: { en: 'Writing', es: 'Escritos' } },
  news: { en: 'News', es: 'Novedades' },
  publications: { en: 'Publications', es: 'Publicaciones' },
  software: { en: 'Software', es: 'Software' },
  press: { en: 'In the press', es: 'En los medios' },
  talks: { en: 'Podcasts, interviews & talks', es: 'Podcasts, entrevistas y charlas' },
  code: { en: 'code', es: 'código' },
  inSpanish: { en: 'in Spanish', es: '' },
  email: { en: 'Email', es: 'Email' },
};
