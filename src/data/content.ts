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
  degrees: [
    { en: 'PhD in Computer Science, UBA', es: 'Doctor en Ciencias de la Computación, UBA' },
    { en: 'Licentiate in Biological Sciences (Neuroscience), UBA', es: 'Licenciado en Ciencias Biológicas (orientación Neurociencias), UBA' },
  ],
  email: 'gjuantorena@gmail.com',
  links: [
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=gcAKY2IAAAAJ' },
    { label: 'ORCID', url: 'https://orcid.org/0000-0001-8248-7630' },
    { label: 'GitHub', url: 'https://github.com/GEJ1' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/gustavo-juantorena/' },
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
  role: { en: 'Technical Project Manager · Laboratory of Applied Artificial Intelligence (LIAA)', es: 'Technical Project Manager · Laboratorio de Inteligencia Artificial Aplicada (LIAA)' },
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

// Experiencia previa en educación (se muestra debajo del trabajo actual)
export const previous = [
  {
    title: { en: 'Early warning system for school dropout', es: 'Sistema de Alerta Temprana de abandono escolar' },
    where: { en: 'Data Scientist · CAF – Development Bank of Latin America', es: 'Científico de datos · CAF – Banco de Desarrollo de América Latina y el Caribe' },
    period: '2021 – 2022',
    text: {
      en: 'Designed and implemented a machine learning early warning system for secondary school dropout in the province of Mendoza, built on its education management system (GEM).',
      es: 'Diseño e implementación de un sistema de alerta temprana basado en machine learning para prevenir el abandono en la secundaria en la provincia de Mendoza, sobre su sistema de gestión educativa (GEM).',
    },
    links: [
      { label: { en: 'CAF report', es: 'Informe de CAF' }, url: 'https://scioteca.caf.com/handle/123456789/2166' },
      { label: { en: 'Press', es: 'Prensa' }, url: 'https://www.mendozapost.com/sociedad/la-ia-detecto-que-estudiantes-de-mendoza-estan-en-alto-riesgo-de-abandonar/' },
    ],
  },
];

export const news = [
  { date: '2026-12', text: { en: 'The <a href="#research">pyxations paper</a> is out in the <em>Journal of Open Source Software</em>.', es: 'Salió el <a href="#research">paper de pyxations</a> en el <em>Journal of Open Source Software</em>.' } },
  { date: '2026-11', text: { en: 'Our mouse-based screening for mild cognitive impairment was covered by <a href="#media">30+ outlets, including CONICET and Infobae</a>.', es: 'Nuestro screening de deterioro cognitivo leve basado en el mouse salió en <a href="#media">más de 30 medios, entre ellos CONICET e Infobae</a>.' } },
  { date: '2026-10', text: { en: 'Defended my PhD in Computer Science (UBA) with highest honors.', es: 'Defendí mi doctorado en Ciencias de la Computación (UBA), con calificación Sobresaliente.' } },
  { date: '2026-07', text: { en: 'New paper in <em>Scientific Reports</em> on detecting MCI from mouse trajectories.', es: 'Nuevo paper en <em>Scientific Reports</em> sobre detección de DCL a partir de trayectorias del mouse.' } },
  { date: '2026-04', text: { en: 'Started as Technical Project Manager for educational assessment projects at LIAA.', es: 'Empecé como Technical Project Manager de proyectos de evaluación educativa en el LIAA.' } },
  { date: '2024-05', text: { en: 'Visiting PhD student at the Global Brain Health Institute, Trinity College Dublin, where I presented my work.', es: 'Estadía como doctorando visitante en el Global Brain Health Institute del Trinity College Dublin, donde presenté mi trabajo.' } },
];

// Papers publicados y preprints (con `preprint: true`). Se ordenan solos por año.
// `abstract` (en el idioma original) y `bibtex` alimentan los botones Resumen / Citar.
export const publications: { year: number; title: string; authors: string; venue: string; url: string; preprint?: boolean; note?: Text; abstract?: string; bibtex?: string }[] = [
  {
    year: 2026,
    title: 'Machine learning based digital assessment of mild cognitive impairment using mouse trajectories during the trail making test',
    authors: 'G. E. Juantorena, G. Capelo, B. D. Leon Vallejos, A. Ibáñez, A. Petroni, W. Berrios, M. C. Fernández, J. E. Kamienkowski',
    venue: 'Scientific Reports',
    url: 'https://doi.org/10.1038/s41598-026-62955-9',
    abstract: "One of the objectives of digital neuropsychology is to apply computational methods to improve the accuracy of traditional assessments. The Trail Making Test (TMT) is one of the most popular neuropsychological tests for executive functions assessment. Participants have to connect a sequence of items in order without lifting the pencil. In Part A (TMT-A) the items are identified with Arabic numerals. In Part B (TMT-B) they are identified with numbers and capital letters, and participants have to connect them in alternate order (1-A-2-B-…). We implemented a computerized TMT (cTMT) that preserves its original structure and records high-resolution mouse trajectories. Seventy-four older adults (41 with mild cognitive impairment and 33 healthy controls) completed the cTMT and a standard diagnostic battery. We also developed NeuroTask, a Python library that extracts features from cursor time series, including reaction times, speed and acceleration metrics, trajectory deviations, and state-based measures. We compared demographic, digital, and non-digital models using nested cross-validation and non-parametric permutation tests. Demographic models provided only modest discrimination (AUC = 0.56). Digital mouse features improved performance (AUC = 0.67), and combining them with demographics reached an AUC of 0.70, which approached the performance of the neuropsychological battery used to define the diagnosis (AUC = 0.76). In complementary regression analyses with digital plus demographic features, we obtained significant predictions for four out of seven target scores: MMSE, Digit Symbol, TMT-A and TMT-B. These results indicate that fine-grained mouse-movement features from the cTMT provide useful information for classifying mild cognitive impairment and for predicting multiple neuropsychological scores.",
    bibtex: `@article{juantorena2026mouse,
  title     = {Machine learning based digital assessment of mild cognitive impairment using mouse trajectories during the trail making test},
  author    = {Juantorena, Gustavo E. and Capelo, Gianluca and Leon Vallejos, Betsabe D. and Ibáñez, Agustín and Petroni, Agustín and Berrios, Waleska and Fernández, María Cecilia and Kamienkowski, Juan E.},
  journal   = {Scientific Reports},
  volume    = {16},
  year      = {2026},
  doi       = {10.1038/s41598-026-62955-9}
}`,
  },
  {
    year: 2026,
    title: 'Pyxations: organizing, parsing, and analyzing eye-movement data using Python',
    authors: 'G. Ruarte, G. E. Juantorena, J. González, J. E. Kamienkowski',
    venue: 'Journal of Open Source Software',
    url: 'https://doi.org/10.21105/joss.10899',
    abstract: 'Pyxations is a Python-based toolbox designed to unify the organization, parsing, and analysis of eye-movement data. It supports multiple common recording formats and detection algorithms, and offers integrated tools for preprocessing, visualization, and downstream analysis. Pyxations converts sample-level recordings from its supported eye trackers to the eye-tracking physiological format defined by BIDS and writes processed samples and detected eye movements to a linked, validator-tested BIDS Derivatives dataset using the general derivatives conventions and physiological recording file types. By standardizing these steps, Pyxations facilitates reproducibility and makes it easier to compare results across tasks, devices, and studies.',
    bibtex: `@article{ruarte2026pyxations,
  title     = {Pyxations: organizing, parsing, and analyzing eye-movement data using Python},
  author    = {Ruarte, Gonzalo and Juantorena, Gustavo and González, Joaquín and Kamienkowski, Juan Esteban},
  journal   = {Journal of Open Source Software},
  volume    = {11},
  number    = {128},
  pages     = {10899},
  year      = {2026},
  doi       = {10.21105/joss.10899}
}`,
  },
  {
    year: 2026,
    title: "Eye tracking as a diagnostic tool in Alzheimer's disease, mild cognitive impairment, and related dementias: a systematic review",
    authors: 'G. L. Verón, G. E. Juantorena, G. Keller, L. Crivelli, J. E. Kamienkowski',
    venue: "Alzheimer's & Dementia: Diagnosis, Assessment & Disease Monitoring",
    url: 'https://doi.org/10.1002/dad2.70238',
    abstract: "Alzheimer's disease (AD) pathology begins years before symptoms emerge, making early detection essential. Eye tracking offers a rapid, non‐invasive means of identifying early cognitive decline through oculomotor disturbances. This Preferred Reporting Items for Systematic Reviews and Meta‐Analyses (PRISMA)‐ and Population, Intervention, Comparison, and Outcome (PICO)‐guided systematic review evaluated studies from PubMed, ACM Digital Library, and Google Scholar on eye tracking in mild cognitive impairment (MCI), AD, and related dementias. Seventy‐one studies met the inclusion criteria. Antisaccade tasks consistently distinguished AD and MCI from healthy controls, with impaired accuracy, longer latencies, and reduced gain. Non‐saccadic paradigms (e.g., visual search, free viewing) indicated diminished exploratory behavior in AD, with mixed findings in MCI. A major limitation was the lack of cohorts defined by current biological criteria, hindering clinical translation. In a subset, classical machine‐learning (ML) models and deep neural networks reported accuracies of 0.72 to 0.97. Overall, antisaccade tasks show strong promise for early AD screening; future work should adopt biologically defined cohorts and scalable, accessible eye‐tracking technologies.",
    bibtex: `@article{veron2026eyetracking,
  title     = {Eye tracking as a diagnostic tool in Alzheimer's disease, mild cognitive impairment, and related dementias: a systematic review},
  author    = {Verón, Gustavo Luis and Juantorena, Gustavo Ezequiel and Keller, Greta and Crivelli, Lucía and Kamienkowski, Juan Esteban},
  journal   = {Alzheimer's \\& Dementia: Diagnosis, Assessment \\& Disease Monitoring},
  volume    = {18},
  number    = {1},
  year      = {2026},
  doi       = {10.1002/dad2.70238}
}`,
  },
  {
    year: 2025,
    title: 'DataPruebas: An Online Platform for Data Collection',
    authors: 'G. E. Juantorena, L. Gauder, P. Laciana, L. Ferrer, J. E. Kamienkowski',
    venue: 'ASAID 2025 · Argentine Symposium on Artificial Intelligence and Data Science (JAIIO 54)',
    url: 'https://sedici.unlp.edu.ar/handle/10915/190592',
    abstract: "We introduce DataPruebas, a user-friendly platform developed in Spanish, designed to streamline scientific data collection. The platform leverages public interest in contributing to scientific research. Participants can register, browse, and participate in various experiments either online with instant access or asynchronously through a flexible scheduling system. For researchers, the platform simplifies the process of uploading experimental protocols and specifying participant criteria based on demographic variables such as age, place of birth, and other relevant characteristics. It is compatible with multiple open-source experiment frameworks, including PsychoPy, jsPsych, and lab.js, allowing researchers to integrate existing paradigms with minimal adaptation. This flexibility makes it easy to migrate previously developed experiments or design new ones using familiar tools. The platform has already been utilised to collect data on decision-making, attention, memory, and survey-based studies, among others. In addition to supporting traditional behavioral experiments, DataPruebas is designed to facilitate the creation of high-quality datasets for machine learning research. It enables the collection of diverse data modalities, including audio recordings, webcam-based eye tracking, and mouse trajectories, allowing researchers to build multimodal datasets tailored to real-world applications.",
    bibtex: `@inproceedings{juantorena2025datapruebas,
  title     = {DataPruebas: An Online Platform for Data Collection},
  author    = {Juantorena, Gustavo E. and Gauder, Lara and Laciana, Pablo and Ferrer, Luciana and Kamienkowski, Juan E.},
  booktitle = {Simposio Argentino de Inteligencia Artificial y Ciencia de Datos (ASAID 2025), JAIIO 54},
  year      = {2025},
  issn      = {2451-7496},
  url       = {https://sedici.unlp.edu.ar/handle/10915/190592}
}`,
  },
  {
    year: 2024,
    title: 'Enhancing Cognitive Assessment: Integrating Hand and Eye Tracking in the Digital Trail-Making Test for Mild Cognitive Impairment',
    authors: 'G. Juantorena, W. Berrios, M. C. Fernández, A. Ibáñez, A. Petroni, J. E. Kamienkowski',
    venue: 'ETRA 2024 · ACM Symposium on Eye Tracking Research and Applications',
    url: 'https://dl.acm.org/doi/10.1145/3649902.3655648',
    abstract: "We introduce a novel application of a computerized version of the Trail Making Test (c-TMT), designed to track hand and eye movements during multiple trials to tackle the main limitations of the classic pen-and-pencil version. Adults with mild cognitive impairment (MCI) and a matched control group were studied to obtain fine-grained metrics during the task. Statistically significant differences between groups were found in the scanpath length, while more traditional measures, such as time to complete trials, were not discriminative. We advocate for using new complementary measurements and digital tools in neuropsychology to improve the precision of neuropsychological tests.",
    bibtex: `@inproceedings{juantorena2024etra,
  title     = {Enhancing Cognitive Assessment: Integrating Hand and Eye Tracking in the Digital Trail-Making Test for Mild Cognitive Impairment},
  author    = {Juantorena, Gustavo and Berrios, Waleska and Fernández, María Cecilia and Ibáñez, Agustín and Petroni, Agustín and Kamienkowski, Juan E.},
  booktitle = {Proceedings of the 2024 Symposium on Eye Tracking Research and Applications (ETRA '24)},
  pages     = {1--3},
  year      = {2024},
  publisher = {ACM},
  doi       = {10.1145/3649902.3655648}
}`,
  },
  {
    year: 2023,
    title: 'Web-based eye-tracking for remote cognitive assessments: The anti-saccade task as a case study',
    authors: 'G. E. Juantorena, F. Figari, A. Petroni, J. E. Kamienkowski',
    venue: 'bioRxiv',
    url: 'https://www.biorxiv.org/content/10.1101/2023.07.11.548447v1.abstract',
    abstract: "Over the last years, several developments of remote webcam-based eye tracking (ET) prototypes have emerged, testing their feasibility and potential for web-based experiments. This growing interest is mainly explained by the possibility to perform tasks remotely, which allows the study of larger and hard-to-reach populations and potential applications in telemedicine. Nevertheless, a decrease in the quality of the camera and a noisier environment bring new implementation challenges. In this study, we present a new prototype of remote webcam-based ET. First, we introduced improvements to the state-of-the-art remote ET prototypes for cognitive and clinical tasks, e.g. without the necessity of constant mouse interactions. Second, we assessed its spatiotemporal resolution and its reliability within an experiment. Third, we ran a classical experiment, the anti-saccade task, to assess its functionality and limitations. This cognitive test compares horizontal eye movements toward (pro-saccades) or away from (anti-saccades) a target, as a measure of inhibitory control. Our results replicated previous findings obtained with high-quality laboratory ETs. Briefly, higher error rates in anti-saccades compared to pro-saccades were observed, and incorrect responses presented faster reaction times. Our web-ET prototype showed a stable calibration over time and performed well in a classic cognitive experiment. Finally, we discussed the potential of this prototype for clinical applications and its limitations for experimental use.",
    bibtex: `@article{juantorena2023webet,
  title     = {Web-based eye-tracking for remote cognitive assessments: The anti-saccade task as a case study},
  author    = {Juantorena, Gustavo E. and Figari, Francisco and Petroni, Agustín and Kamienkowski, Juan E.},
  journal   = {bioRxiv},
  year      = {2023},
  doi       = {10.1101/2023.07.11.548447}
}`,
    preprint: true,
  },
  {
    year: 2026,
    title: 'Beyond completion time: predicting individual differences in executive functions using cursor trajectory features in an online Trail Making Test',
    authors: 'G. E. Juantorena, G. Capelo, J. E. Kamienkowski',
    venue: 'bioRxiv',
    url: 'https://www.biorxiv.org/content/10.1101/2026.08.04.742901v1',
    abstract: "The Trail-Making Test (TMT) is a widely used neuropsychological assessment designed to evaluate executive functions, which are critical for complex cognitive processes. Traditionally administered via pencil and paper, the TMT exhibits high sensitivity but low specificity. To cope with this deficit, we have implemented a computerized version of the TMT (cTMT), and validated with other standardized tests to measure different executive functions, such as the Change Detection Task for visual working memory, and Go/No-Go and Stop-Signal Tasks for inhibitory control. Moreover, to make these experiments accessible to different populations, a web platform was developed, where we collected data from over 300 participants performing the four tasks. Based on the trajectory of the cursor on the cTMT, several attributes were extracted to represent their performance on the cTMT. These attributes were used to predict the executive function capabilities, such as working memory or inhibitory control, measured by the other three specific tasks. We achieved significant predictions on the individual differences in executive functions in the general population. These results pave the way to expand this methodology for the early detection of neurodegenerative diseases associated with executive functions, such as Alzheimer's and other related dementias, using remote technologies.",
    bibtex: `@article{juantorena2026beyond,
  title     = {Beyond completion time: predicting individual differences in executive functions using cursor trajectory features in an online Trail Making Test},
  author    = {Juantorena, Gustavo E. and Capelo, Gianluca and Kamienkowski, Juan E.},
  journal   = {bioRxiv},
  year      = {2026},
  doi       = {10.1101/2026.08.04.742901}
}`,
    preprint: true,
  },
  {
    year: 2022,
    title: 'Unveiling Trail Making Test: visual and manual trajectories indexing multiple executive processes',
    authors: 'I. Linari*, G. E. Juantorena*, A. Ibáñez, A. Petroni, J. E. Kamienkowski',
    note: { en: '* Equal contribution (shared first authorship)', es: '* Primera autoría compartida' },
    venue: 'Scientific Reports',
    url: 'https://www.nature.com/articles/s41598-022-16431-9',
    abstract: "The Trail Making Test (TMT) is one of the most popular neuropsychological tests for executive functions (EFs) assessment. It presents several strengths: it is sensitive to executive dysfunction, it is easy to understand, and has a short administration. However, it has important limitations. First, the underlying EFs articulated during the task are not well discriminated, which makes it a test with low specificity. Second, the pen-and-paper version presents one trial per condition which introduces high variability. Third, only the total time is quantified, which does not allow for a detailed analysis. Fourth, it has a fixed spatial configuration per condition. We designed a computerised version of the TMT to overcome its main limitations and evaluated it in a group of neurotypical adults. Eye and hand positions are measured with high resolution over several trials, and spatial configuration is controlled. Our results showed a very similar performance profile compared to the traditional TMT. Moreover, it revealed differences in eye movements between parts A and B. Most importantly, based on hand and eye movements, we found an internal working memory measure that showed an association to a validated working memory task. Additionally, we proposed another internal measure as a potential marker of inhibitory control. Our results showed that EFs can be studied in more detail using traditional tests combined with powerful digital setups. The cTMT showed potential use in older adult populations and patients with EFs disorders.",
    bibtex: `@article{linari2022unveiling,
  title     = {Unveiling Trail Making Test: visual and manual trajectories indexing multiple executive processes},
  author    = {Linari, Ignacio and Juantorena, Gustavo E. and Ibáñez, Agustín and Petroni, Agustín and Kamienkowski, Juan E.},
  journal   = {Scientific Reports},
  volume    = {12},
  number    = {1},
  pages     = {14265},
  year      = {2022},
  doi       = {10.1038/s41598-022-16431-9}
}`,
  },
];
// Cómo aparece mi nombre en la lista de autores (se resalta en negrita)
export const selfAuthor = /G\.( E\.)? Juantorena\*?/;

export const software = [
  {
    name: 'DataPruebas',
    url: 'https://datapruebas.org/',
    text: { en: 'Online platform for collecting behavioral and cognitive data.', es: 'Plataforma en línea para la recolección de datos conductuales y cognitivos.' },
  },
  {
    name: 'pyxations',
    url: 'https://github.com/NeuroLIAA/pyxations',
    text: { en: 'Python library for processing eye-tracking data and events. Co-creator and lead maintainer.', es: 'Biblioteca de Python para procesar datos y eventos de eye tracking. Co-creador y mantenedor principal.' },
  },
];

// Tesis de grado co-dirigidas (Lic. en Ciencias de la Computación, UBA)
export const supervision: { student: string; title: Text; status: Text }[] = [
  { student: 'Francisco Figari', title: 'Aplicabilidad de eye tracking web remoto al diagnóstico de condiciones neuropsicológicas', status: { en: 'defended 2022', es: 'defendida en 2022' } },
  { student: 'Agustín Penas', title: 'Eye-tracking remoto: Detección automática de eventos y mejoras en la performance', status: { en: 'defended 2026', es: 'defendida en 2026' } },
  { student: 'Gianluca Capelo', title: 'Predicción de funciones ejecutivas con aprendizaje automático: Estudios de caso en cohortes online y contexto clínico presencial', status: { en: 'defended 2026', es: 'defendida en 2026' } },
];

// Jurado de tesis (títulos tal como figuran en el CV)
export const jury: { student: string; title: string; degree: Text; year: number }[] = [
  { student: 'Nicolás Kossacoff', title: 'Modelos secuenciales en prevención de fraude', degree: { en: "M.Sc. in Data Science, Universidad de San Andrés", es: 'Maestría en Ciencia de Datos, Universidad de San Andrés' }, year: 2026 },
  { student: 'Sebastián Cantini Budden', title: 'Procesamiento del lenguaje durante la lectura y los impactos de la fatiga', degree: { en: 'B.Sc. in Computer Science, UBA', es: 'Lic. en Ciencias de la Computación, UBA' }, year: 2025 },
  { student: 'Sofía Milena Goldberg', title: 'Aplicación de embeddings de BERT para detección automática de Alzheimer', degree: { en: 'B.Sc. in Computer Science, UBA', es: 'Lic. en Ciencias de la Computación, UBA' }, year: 2025 },
];

// Otras actividades académicas
export const activities: { text: Text; year: number | string }[] = [
  { text: { en: '<strong>Poster session judge</strong> — <em>Second South American NLP School: Natural Language Processing and AI in South America</em>, Ciudad Universitaria, Buenos Aires', es: '<strong>Jurado de la sesión de pósters</strong> — <em>Second South American NLP School: Natural Language Processing and AI in South America</em>, Ciudad Universitaria, Buenos Aires' }, year: 2026 },
  { text: { en: '<strong>Organizing team</strong> — Machine Learning competitions of the Escuela de Ciencias Informáticas (ECI), Department of Computer Science, FCEyN-UBA', es: '<strong>Parte de la organización</strong> — Competencias de Machine Learning de la Escuela de Ciencias Informáticas (ECI), Departamento de Computación, FCEyN-UBA' }, year: '2022, 2023 y 2024' },
];

export const press = [
  {
    outlet: 'MDZ',
    more: true,
    date: '2026-12-08',
    title: '¿Puede una computadora detectar señales de deterioro cognitivo por cómo movemos el mouse?',
    url: 'https://www.mdzol.com/sociedad/2026/12/8/puede-una-computadora-detectar-senales-de-deterioro-cognitivo-por-como-movemos-el-mouse-2000725.html',
  },
  {
    outlet: 'El Día',
    more: true,
    date: '2026-11-30',
    title: 'Deterioro cognitivo: detectan sus signos tempranos con el movimiento del mouse',
    url: 'https://www.eldia.com/informacion-general/deterioro-cognitivo-detectan-sus-signos-tempranos-con-el-movimiento-del-mouse-informacion-general_1796013444',
  },
  {
    outlet: 'Río Negro',
    more: true,
    date: '2026-11-28',
    title: 'En solo 10 minutos: el avance científico argentino que podría ayudar a detectar el deterioro cognitivo',
    url: 'https://www.rionegro.com.ar/tecnologia/en-solo-10-minutos-el-avance-cientifico-argentino-que-podria-ayudar-a-detectar-el-deterioro-cognitivo-4817497/',
  },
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
  {
    outlet: 'Mendoza Post',
    date: '2024-08-13',
    title: 'La IA detectó alto riesgo de abandono escolar en estudiantes de Mendoza',
    url: 'https://www.mendozapost.com/sociedad/la-ia-detecto-que-estudiantes-de-mendoza-estan-en-alto-riesgo-de-abandonar/',
  },
];

// Podcasts, entrevistas y charlas (YouTube: la miniatura se arma sola con el id)
export const talks = [
  { youtube: 'EIJ-9gLuiX8', kind: { en: 'Interview', es: 'Entrevista' }, title: { en: 'How to learn Data Science', es: 'Cómo aprender Data Science' }, url: 'https://youtu.be/EIJ-9gLuiX8' },
  { youtube: 'YEBiJxqIjdY', kind: { en: 'Talk', es: 'Charla' }, title: { en: 'Monitoring Alzheimer with Artificial Intelligence', es: 'Monitoreo del Alzheimer con Inteligencia Artificial' }, url: 'https://youtu.be/YEBiJxqIjdY' },
  { youtube: '0LT4kr-GPBA', kind: { en: 'Podcast', es: 'Podcast' }, title: { en: 'freeCodeCamp en Español, ep. 22: data science and neuroscience', es: 'freeCodeCamp en Español, ep. 22: ciencia de datos y neurociencia' }, url: 'https://www.youtube.com/watch?v=0LT4kr-GPBA' },
  { youtube: 'KP-okY7gt5c', kind: { en: 'Interview', es: 'Entrevista' }, title: { en: 'From Neuroscience to Data Science', es: 'De la neurociencia a la ciencia de datos' }, url: 'https://youtu.be/KP-okY7gt5c' },
];

// Docencia: `url` es opcional (material, repo o video del curso)
export const teaching: { title: Text; where: Text; period: string; url?: string; text?: Text }[] = [
  {
    title: { en: 'Machine Learning, Diploma in Cognitive Neuroscience', es: 'Machine Learning, Diplomatura en Neurociencias Cognitivas' },
    where: 'Neurotransmitiendo', period: '2024 –', url: 'https://github.com/GEJ1/curso-ml-neurotransmitiendo',
    text: { en: 'Designed and teach the machine learning module.', es: 'Armé y dicto el módulo de machine learning.' },
  },
  {
    title: { en: 'Data Science and Machine Learning with Python', es: 'Data Science y Machine Learning con Python' },
    where: 'Instituto CPE', period: '2022 –',
    text: { en: 'Data wrangling, data visualization and machine learning courses.', es: 'Cursos de data wrangling, visualización de datos y machine learning.' },
  },
  {
    title: { en: 'Teaching assistant, Thesis Workshop I', es: 'Docente auxiliar, Taller de Tesis I' },
    where: { en: "Master's in Data Mining and Knowledge Discovery, FCEyN-UBA", es: 'Maestría en Explotación de Datos y Descubrimiento del Conocimiento, FCEyN-UBA' }, period: '2022 – 2023',
  },
  {
    title: { en: 'Analysis and visualization with Python for Neuroscience', es: 'Análisis y visualización con Python para Neurociencias' },
    where: { en: 'Argentine Society for Neuroscience (SAN)', es: 'Sociedad Argentina de Investigación en Neurociencias (SAN)' }, period: '2022', url: 'https://github.com/gastonbujia/curso-visualizacion-datos-SAN-2022',
  },
  {
    title: 'Exactas Programa (Python)',
    where: 'FCEyN-UBA', period: '2022',
  },
  {
    title: { en: 'Python, web scraping and automation', es: 'Python, web scraping y automatización' },
    where: 'Instituto Humai', period: '2021 – 2022', url: 'https://youtu.be/IRGrqXHDMxM',
    text: { en: 'Course material and classes; the link is the Python automation workshop.', es: 'Material y clases; el link es el taller de automatización con Python.' },
  },
  {
    title: { en: 'Web scraping with Python', es: 'Web scraping con Python' },
    where: 'freeCodeCamp', period: '2021', url: 'https://github.com/GEJ1/web_scraping_freecodecamp',
  },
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
  previously: { en: 'Previously', es: 'Antes' },
  abstract: { en: 'Abstract', es: 'Resumen' },
  cite: { en: 'Cite', es: 'Citar' },
  copy: { en: 'Copy BibTeX', es: 'Copiar BibTeX' },
  copied: { en: 'Copied ✓', es: 'Copiado ✓' },
  preprints: { en: 'Preprints', es: 'Preprints' },
  scholarAll: { en: 'Full list, including conference abstracts, on Google Scholar →', es: 'Lista completa, con resúmenes de congresos, en Google Scholar →' },
  courses: { en: 'Courses', es: 'Cursos' },
  jury: { en: 'Thesis committee member', es: 'Jurado de tesis' },
  activities: { en: 'Other academic activities', es: 'Otras actividades académicas' },
  toTop: { en: 'Back to top', es: 'Volver arriba' },
  supervision: { en: 'Thesis co-supervision · B.Sc. in Computer Science, UBA', es: 'Co-dirección de tesis · Lic. en Ciencias de la Computación, UBA' },
  software: { en: 'Software', es: 'Software' },
  press: { en: 'In the press', es: 'En los medios' },
  pressMore: { en: 'The mouse study was covered by 30+ outlets, including', es: 'El estudio del mouse salió en más de 30 medios, entre ellos' },
  talks: { en: 'Podcasts, interviews & talks', es: 'Podcasts, entrevistas y charlas' },
  code: { en: 'code', es: 'código' },
  inSpanish: { en: 'in Spanish', es: '' },
  email: { en: 'Email', es: 'Email' },
};
