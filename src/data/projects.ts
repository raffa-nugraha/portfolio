export type ProjectSlug =
  | 'derivo'
  | 'urgenly'
  | 'cctv-vehicle-counting'
  | 'nuvrix';

export interface SystemSpecItem {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
  readonly showStatusDot?: boolean;
}

export interface CapabilityGroup {
  readonly index: string;
  readonly title: string;
  readonly items: readonly string[];
}

export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

export interface ArchitectureStage {
  readonly stage: string;
  readonly title: string;
  readonly detail: string;
}

export interface EngineeringDecision {
  readonly title: string;
  readonly body: string;
}

export interface ProjectMedia {
  /** Header label displayed in the top bar of the 16:9 detail showcase */
  readonly label: string;
  /** Optional path to a demo video (e.g. "/demos/derivo.mp4"). When set, renders a native <video>. */
  readonly videoSrc?: string;
  /** Optional poster image shown before video playback */
  readonly posterSrc?: string;
  /** Optional fallback screenshot path (e.g. "/screenshots/derivo.png") when videoSrc is not set */
  readonly imageSrc?: string;
  /** Optional thumbnail override for homepage project cards */
  readonly cardImageSrc?: string;
  /** Accessible description for the media preview or screenshot */
  readonly imageAlt: string;
  /** Built-in SVG schematic preview used when neither videoSrc nor imageSrc is configured */
  readonly previewVariant: ProjectSlug;
  /** Technical HUD text shown inside the built-in dark frame preview */
  readonly cardHeaderLeft: string;
  readonly cardHeaderBadge: string;
  readonly cardFooterLeft: string;
  readonly cardFooterRight: string;
  readonly detailHudLeft: string;
  readonly detailHudRight: string;
}

export interface Project {
  readonly slug: ProjectSlug;
  readonly code: string;
  readonly cvLabel: string;
  readonly title: string;
  readonly tagline: string;
  readonly categoryLabel: string;
  readonly categoryBadges: readonly string[];
  readonly shortDescription: string;
  readonly cardKpiLabel: string;
  readonly cardKpiValue: string;
  readonly metrics: readonly string[];
  readonly techStack: readonly string[];
  readonly repoUrl: string;
  readonly repoDisplay: string;
  readonly role: string;
  readonly timeline: string;
  readonly media: ProjectMedia;
  readonly keyMetrics: readonly [
    ProjectMetric,
    ProjectMetric,
    ProjectMetric,
    ProjectMetric,
  ];
  readonly problem: readonly string[];
  readonly architectureOverview: string;
  readonly architectureFlowLabel: string;
  readonly architectureProtocol: string;
  readonly architectureStages: readonly [
    ArchitectureStage,
    ArchitectureStage,
    ArchitectureStage,
  ];
  readonly decisions: readonly EngineeringDecision[];
}

export interface SiteContent {
  readonly brand: string;
  readonly name: string;
  readonly roleHeadline: string;
  readonly statusBadge: string;
  readonly bio: string;
  readonly email: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly youtubeUrl: string;
  readonly youtubeLabel: string;
  readonly youtubeTagline: string;
  readonly youtubeDescription: string;
  readonly instagramUrl: string;
  readonly resumeUrl: string;
  readonly specRevision: string;
  readonly systemSpec: readonly SystemSpecItem[];
  readonly marqueeItems: readonly string[];
  readonly capabilities: readonly CapabilityGroup[];
  readonly footerHeadline: string;
  readonly copyrightLine: string;
}

export const SITE_CONTENT: SiteContent = {
  brand: 'RAFFA.NUGRAHA',
  name: 'RAFFA NUGRAHA',
  roleHeadline: 'Machine Learning & Full-Stack AI Engineer.',
  statusBadge: 'OPEN FOR ML / CV INTERNSHIPS',
  bio: 'Engineering real-time computer vision pipelines, applied ML systems, and low-latency inference APIs. Turning raw datasets and research baselines into reliable production software.',
  email: 'raffanugraha1302@gmail.com',
  githubUrl: 'https://github.com/raffa-nugraha',
  linkedinUrl: 'https://www.linkedin.com/in/raffa-nugraha',
  youtubeUrl: 'https://www.youtube.com/channel/UC_4FyltJH9iZ71eD5Xj-dtA',
  youtubeLabel: 'YOUTUBE // RAFFA NUGRAHA',
  youtubeTagline: 'AI Tech & Trends Explained',
  youtubeDescription:
    'Exploring the latest AI developments, emerging models, and how artificial intelligence is shaping modern tech.',
  instagramUrl: 'https://www.instagram.com/raffa_n13/',
  resumeUrl: '/resume.pdf',
  specRevision: 'REV 2026.12',
  systemSpec: [
    {
      label: 'FOCUS',
      value: 'Computer Vision · Applied ML · Full-Stack AI',
    },
    {
      label: 'CORE STACK',
      value: 'PyTorch · YOLOv8 · FastAPI · React · TypeScript',
    },
    {
      label: 'LOCATION',
      value: 'Indonesia (UTC+7) · Remote & Hybrid Ready',
    },
    {
      label: 'AVAILABILITY',
      value: 'Immediate · ML / CV Internships',
      highlight: true,
      showStatusDot: true,
    },
  ],
  marqueeItems: [
    'PYTORCH',
    'YOLOV8',
    'FASTAPI',
    'REACT',
    'TYPESCRIPT',
    'OPENCV',
    'SCIKIT-LEARN',
    'ONNX RUNTIME',
    'POSTGRESQL',
    'DOCKER',
  ],
  capabilities: [
    {
      index: '01',
      title: 'ML & Computer Vision',
      items: [
        'PyTorch',
        'YOLOv8 / Ultralytics',
        'YOLO-World (Zero-Shot)',
        'OpenCV',
        'Scikit-Learn',
        'LightGBM / XGBoost',
        'ByteTrack',
        'ONNX Runtime',
      ],
    },
    {
      index: '02',
      title: 'Full-Stack & APIs',
      items: [
        'FastAPI',
        'React 19',
        'TypeScript',
        'Next.js',
        'Tailwind CSS',
        'REST / OpenAPI',
        'Pytest',
        'Web Workers',
      ],
    },
    {
      index: '03',
      title: 'Data & Tooling',
      items: [
        'Pandas / Polars',
        'NumPy',
        'PostgreSQL',
        'DuckDB',
        'Docker',
        'Git & GitHub Actions',
        'Linux / Bash',
        'Vite',
      ],
    },
  ],
  footerHeadline: "LET'S BUILD SOMETHING USEFUL.",
  copyrightLine: '© 2026 RAFFA NUGRAHA · MACHINE LEARNING & FULL-STACK AI ENGINEER',
};

export const PROJECTS: readonly Project[] = [
  {
    slug: 'derivo',
    code: 'DERIVO',
    cvLabel: 'DERIVO | 0.99',
    title: 'Derivo',
    tagline: 'Zero-Shot Image Auto-Annotation & YOLO Dataset Generator',
    categoryLabel: 'COMPUTER VISION // FULL-STACK AI',
    categoryBadges: ['COMPUTER VISION', 'FULL-STACK'],
    shortDescription:
      'Open-vocabulary auto-annotation workbench that runs single-pass YOLOv8s-Worldv2 inference with instant 0 ms client-side threshold filtering and one-click YOLO/COCO export.',
    cardKpiLabel: 'PIPELINE ENGINE',
    cardKpiValue: 'Zero-Shot · 0 ms Filter',
    metrics: ['Zero-Shot', '0 ms Filter', 'YOLOv8s-Worldv2'],
    techStack: [
      'Python',
      'YOLOv8s-Worldv2',
      'PyTorch',
      'FastAPI',
      'React',
      'TypeScript',
      'Tailwind CSS',
    ],
    repoUrl: 'https://github.com/raffa-nugraha/derivo',
    repoDisplay: 'github.com/raffa-nugraha/derivo',
    role: 'ML & Full-Stack Engineer',
    timeline: '6 Weeks · 2026',
    media: {
      label: 'DERIVO_DEMO.MP4 · ZERO-SHOT AUTO-ANNOTATOR',
      videoSrc: '/demos/derivo.mp4',
      posterSrc: '/screenshots/derivo.png',
      imageSrc: '/screenshots/derivo.png',
      cardImageSrc: '/screenshots/derivo.png',
      imageAlt:
        'Derivo zero-shot bounding box annotation canvas preview detecting custom classes',
      previewVariant: 'derivo',
      cardHeaderLeft: 'DERIVO // AUTO_ANNOTATOR',
      cardHeaderBadge: 'ZERO-SHOT',
      cardFooterLeft: 'MODEL: YOLOv8s-Worldv2',
      cardFooterRight: 'FILTER: 0 MS',
      detailHudLeft: 'CLASSES: [forklift, safety_vest, pallet_jack]',
      detailHudRight: 'CONF THRESHOLD: 0.45 · 0 MS FILTER',
    },
    keyMetrics: [
      { label: 'MODEL', value: 'YOLOv8s-Worldv2' },
      { label: 'FILTERING', value: '0 ms Client-Side' },
      { label: 'EXPORT', value: 'YOLO + COCO .zip' },
      { label: 'WORKFLOW', value: 'Zero-Shot Pipeline', highlight: true },
    ],
    problem: [
      'Bootstrapping object detection datasets for niche domains—such as warehouse equipment, local traffic, or retail shelves—hits a cold-start wall. Standard closed-set detectors cannot label classes outside COCO without prior training, forcing engineers to draw thousands of bounding boxes by hand before any model-assisted labeling can begin.',
      'Existing cloud auto-annotation tools introduce round-trip latency every time an engineer adjusts a confidence threshold, and lock exported labels behind proprietary schemas rather than ready-to-train YOLO or COCO archives.',
    ],
    architectureOverview:
      'Derivo decouples open-vocabulary GPU inference from interactive threshold tuning across a deterministic 3-stage pipeline. Engineers upload raw image batches, supply plain-text class prompts, inspect boxes instantaneously in the browser, and export a training-ready bundle in one click.',
    architectureFlowLabel: 'ARCHITECTURE_FLOW // 3-STAGE PIPELINE',
    architectureProtocol: 'ASYNC REST',
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Batch Ingest & Prompts',
        detail: 'Multipart image upload + plain-text custom class tokenization',
      },
      {
        stage: 'STAGE 02',
        title: 'YOLOv8s-Worldv2',
        detail: 'FastAPI single-pass inference cached at a 0.05 confidence floor',
      },
      {
        stage: 'STAGE 03',
        title: 'Filter & .zip Export',
        detail: '0 ms browser filtering + Ultralytics YOLO & COCO serializer',
      },
    ],
    decisions: [
      {
        title: 'Raw Prediction Caching for 0 ms Client-Side Filtering',
        body: 'Instead of re-querying the FastAPI backend whenever a user drags the confidence or IoU slider, the server runs YOLOv8s-Worldv2 once at a permissive 0.05 floor and returns all candidate boxes. The React canvas filters and renders updates in memory with zero network overhead.',
      },
      {
        title: 'YOLOv8s-Worldv2 Over Heavy Vision-Language Models',
        body: 'Larger grounding transformers deliver strong zero-shot recall but saturate VRAM on batch uploads. Choosing YOLOv8s-Worldv2 keeps inference fast on a single consumer GPU while preserving open-vocabulary prompt flexibility via offline text embeddings.',
      },
      {
        title: 'In-Memory Dual-Format Dataset Bundler',
        body: 'Exported annotations are normalized into both Ultralytics YOLO .txt coordinates (paired with a generated data.yaml) and standard COCO JSON inside a single streamed .zip archive, eliminating post-processing scripts before training.',
      },
    ],
  },
  {
    slug: 'urgenly',
    code: 'URGENLY',
    cvLabel: 'URGENLY | 0.98',
    title: 'Urgenly',
    tagline: 'Smart Helpdesk Triage & SLA Predictor',
    categoryLabel: 'APPLIED NLP // FULL-STACK ML',
    categoryBadges: ['APPLIED NLP', 'FULL-STACK API'],
    shortDescription:
      'Automated support ticket triage platform classifying urgency tiers and predicting SLA breach risk from unstructured ticket text with a fully verified FastAPI backend.',
    cardKpiLabel: 'VALIDATION SCORE',
    cardKpiValue: '91.67% Accuracy',
    metrics: ['91.67% Accuracy', '22/22 API Tests'],
    techStack: [
      'Python',
      'Scikit-Learn',
      'TF-IDF / NLP',
      'FastAPI',
      'Pytest',
      'React',
      'TypeScript',
    ],
    repoUrl: 'https://github.com/raffa-nugraha/urgenly',
    repoDisplay: 'github.com/raffa-nugraha/urgenly',
    role: 'ML & Backend Engineer',
    timeline: '4 Weeks · 2026',
    media: {
      label: 'URGENLY_DEMO.MP4 · HELPDESK TRIAGE & SLA',
      videoSrc: '/demos/urgenly.mp4',
      posterSrc: '/screenshots/urgenly.png',
      imageSrc: '/screenshots/urgenly.png',
      cardImageSrc: '/screenshots/urgenly.png',
      imageAlt:
        'Urgenly helpdesk triage queue preview showing ticket priority classification and SLA breach predictions',
      previewVariant: 'urgenly',
      cardHeaderLeft: 'URGENLY // TRIAGE_QUEUE',
      cardHeaderBadge: 'SLA PREDICTOR',
      cardFooterLeft: 'ACCURACY: 91.67%',
      cardFooterRight: 'TESTS: 22/22 PASS',
      detailHudLeft: 'PIPELINE: TEXT_NORM -> PRIORITY_CLF -> SLA_ESTIMATOR',
      detailHudRight: 'ACCURACY: 91.67% · 22/22 API TESTS',
    },
    keyMetrics: [
      { label: 'CLASSIFICATION', value: '91.67% Accuracy' },
      { label: 'TEST SUITE', value: '22/22 API Tests' },
      { label: 'OUTPUTS', value: 'Priority + SLA Risk' },
      { label: 'API CONTRACT', value: 'FastAPI + OpenAPI', highlight: true },
    ],
    problem: [
      'Support teams spend hours manually reading incoming helpdesk tickets to separate critical production outages from routine account questions. Misclassified P1 incidents sit behind low-priority requests until SLA timers are already breached.',
      'Many prototype ML classifiers stop inside Jupyter notebooks with brittle preprocessing, uncalibrated confidence scores, and no contract tests protecting API consumers against schema drift.',
    ],
    architectureOverview:
      'Urgenly wraps a calibrated NLP classification and SLA risk pipeline inside a strongly typed FastAPI service backed by automated integration tests. Incoming tickets are cleaned, vectorized, scored for priority and breach risk, and routed to an operational triage queue.',
    architectureFlowLabel: 'ARCHITECTURE_FLOW // TRIAGE PIPELINE',
    architectureProtocol: 'FASTAPI REST',
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Ticket Ingest & Clean',
        detail: 'Pydantic schema validation + text normalization & metadata parsing',
      },
      {
        stage: 'STAGE 02',
        title: 'Priority & SLA Model',
        detail: 'NLP feature extraction + multi-class urgency & SLA risk scoring',
      },
      {
        stage: 'STAGE 03',
        title: 'Queue & Audit API',
        detail: 'Ranked triage endpoints verified by 22 automated Pytest checks',
      },
    ],
    decisions: [
      {
        title: 'Lightweight Interpretable NLP Over Heavy LLM Calls',
        body: 'Calling external LLM APIs for every incoming ticket introduces unpredictable latency, recurring token cost, and non-deterministic labels. A dedicated local NLP pipeline delivers 91.67% validation accuracy with millisecond deterministic inference and inspectable feature weights.',
      },
      {
        title: 'Unified Preprocessing Artifact Serialized With the Model',
        body: 'Bundling the tokenizer, feature transformer, and classifier into a single reproducible scikit-learn pipeline eliminates training-serving skew when raw production tickets contain noisy signatures or formatting artifacts.',
      },
      {
        title: 'Contract-First FastAPI Verification (22/22 Passing Tests)',
        body: 'Every prediction route, validation failure edge case, batch triage endpoint, and health check is covered by a 22-test Pytest suite so model updates can be shipped with confidence in API stability.',
      },
    ],
  },
  {
    slug: 'cctv-vehicle-counting',
    code: 'CCTV-V8',
    cvLabel: 'CCTV_TRACKER | 0.97',
    title: 'CCTV Vehicle Counting',
    tagline: 'Day & Night Traffic Analytics',
    categoryLabel: 'COMPUTER VISION // TRAFFIC ANALYTICS',
    categoryBadges: ['COMPUTER VISION', 'OBJECT TRACKING'],
    shortDescription:
      'Multi-class traffic analytics system pairing fine-tuned YOLOv8 detection with ByteTrack tripwire counting, engineered to remain accurate under harsh night-time glare.',
    cardKpiLabel: 'DETECTION & NIGHT GAIN',
    cardKpiValue: '0.791 mAP50-95',
    metrics: ['0.791 mAP50-95', 'Night Error 56.8% -> 15.9%'],
    techStack: [
      'PyTorch',
      'YOLOv8',
      'ByteTrack',
      'OpenCV',
      'Python',
      'ONNX Runtime',
    ],
    repoUrl: 'https://github.com/raffa-nugraha',
    repoDisplay: 'github.com/raffa-nugraha',
    role: 'Computer Vision Engineer',
    timeline: '8 Weeks · 2026',
    media: {
      label: 'CCTV_DEMO.MP4 · DAY & NIGHT TRAFFIC ANALYTICS',
      videoSrc: '/demos/cctv.mp4',
      posterSrc: '/screenshots/cctv.png',
      imageSrc: '/screenshots/cctv.png',
      cardImageSrc: '/screenshots/cctv.png',
      imageAlt:
        'CCTV vehicle counting preview with virtual tripwire line and multi-class bounding boxes',
      previewVariant: 'cctv-vehicle-counting',
      cardHeaderLeft: 'CAM_04 // TRAFFIC_FEED',
      cardHeaderBadge: 'DAY & NIGHT',
      cardFooterLeft: 'mAP50-95: 0.791',
      cardFooterRight: 'NIGHT ERR: 15.9%',
      detailHudLeft: 'TRACKER: YOLOv8 + BYTETRACK · VIRTUAL TRIPWIRE',
      detailHudRight: '0.791 mAP50-95 · NIGHT ERR 56.8% -> 15.9%',
    },
    keyMetrics: [
      { label: 'DETECTION', value: '0.791 mAP50-95' },
      { label: 'BASELINE NIGHT ERR', value: '56.8% Error' },
      { label: 'IMPROVED NIGHT ERR', value: '15.9% Error' },
      { label: 'ERROR REDUCTION', value: '-40.9 pts Night', highlight: true },
    ],
    problem: [
      'Off-the-shelf vehicle detectors perform well on bright daytime CCTV feeds, but degrade sharply after sunset. Headlight bloom, motion blur, and low-contrast silhouettes caused baseline counting error to spike to 56.8% on night-time footage.',
      'Naive frame-by-frame detections also double-count slow or occluded vehicles near intersections unless persistent track IDs and directional crossing logic are carefully tuned.',
    ],
    architectureOverview:
      'The traffic analytics pipeline processes raw CCTV streams through low-light-aware training augmentations, a fine-tuned YOLOv8 detector, and ByteTrack multi-object tracking across calibrated virtual tripwires for directional vehicle counting.',
    architectureFlowLabel: 'ARCHITECTURE_FLOW // CV TRACKING PIPELINE',
    architectureProtocol: 'VIDEO STREAM',
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Day/Night Ingestion',
        detail: 'RTSP / video frame decoding + ROI masking & glare-resilient framing',
      },
      {
        stage: 'STAGE 02',
        title: 'Fine-Tuned YOLOv8',
        detail: 'Domain-adapted multi-class detector reaching 0.791 mAP50-95',
      },
      {
        stage: 'STAGE 03',
        title: 'ByteTrack Tripwire',
        detail: 'Persistent track ID association + directional line-crossing counts',
      },
    ],
    decisions: [
      {
        title: 'Targeted Night-Domain Data Curation & Augmentation',
        body: 'Error analysis revealed that generic daytime datasets under-represented headlight streaks and dark vehicle silhouettes. Incorporating hard night-time frames with controlled brightness, gamma, and motion-blur augmentations drove night counting error down from 56.8% to 15.9%.',
      },
      {
        title: 'ByteTrack Association With Low-Score Track Recovery',
        body: 'Vehicles momentarily obscured by glare or passing trucks experience brief confidence dips. ByteTrack retains low-confidence detections during second-stage matching, cutting ID switches and preventing duplicate tripwire triggers.',
      },
      {
        title: 'Directional Hysteresis Zone on Virtual Counting Lines',
        body: 'Replacing a single-pixel threshold line with a directional crossing state machine eliminates jitter-induced double counts when vehicles crawl through congested lanes.',
      },
    ],
  },
  {
    slug: 'nuvrix',
    code: 'NUVRIX',
    cvLabel: 'NUVRIX | 0.99',
    title: 'Nuvrix',
    tagline: 'Zero-Backend Browser CSV Profiler & Cleaner',
    categoryLabel: 'DATA TOOLING // CLIENT-SIDE ENGINE',
    categoryBadges: ['DATA TOOLING', 'CLIENT-SIDE'],
    shortDescription:
      'Privacy-first in-browser data workbench that profiles, inspects, and cleans 500K-row CSV files in 1.8 seconds with zero server uploads or backend infrastructure.',
    cardKpiLabel: 'LOCAL BENCHMARK',
    cardKpiValue: '500K Rows in 1.8s',
    metrics: ['500K Rows in 1.8s', '100% Client-Side'],
    techStack: [
      'TypeScript',
      'React',
      'Web Workers',
      'Streaming Parser',
      'Tailwind CSS',
      'Vite',
    ],
    repoUrl: 'https://github.com/raffa-nugraha',
    repoDisplay: 'github.com/raffa-nugraha',
    role: 'Frontend & Data Tooling Engineer',
    timeline: '5 Weeks · 2026',
    media: {
      label: 'NUVRIX_DEMO.MP4 · ZERO-BACKEND CSV PROFILER',
      videoSrc: '/demos/nuvrix.mp4',
      posterSrc: '/screenshots/nuvrix.png',
      imageSrc: '/screenshots/nuvrix.png',
      cardImageSrc: '/screenshots/nuvrix.png',
      imageAlt:
        'Nuvrix zero-backend browser CSV profiler showing column throughput and local schema profiling bars',
      previewVariant: 'nuvrix',
      cardHeaderLeft: 'NUVRIX // CSV_PROFILER',
      cardHeaderBadge: '100% LOCAL',
      cardFooterLeft: '500K ROWS / 1.8S',
      cardFooterRight: 'ZERO BACKEND',
      detailHudLeft: 'RUNTIME: BROWSER WEB WORKER · ZERO DATA EGRESS',
      detailHudRight: '500K ROWS IN 1.8S · 100% CLIENT-SIDE',
    },
    keyMetrics: [
      { label: 'THROUGHPUT', value: '500K Rows in 1.8s' },
      { label: 'PRIVACY', value: '100% Client-Side' },
      { label: 'INFRASTRUCTURE', value: 'Zero Backend' },
      { label: 'UI THREAD', value: 'Non-Blocking Worker', highlight: true },
    ],
    problem: [
      'Inspecting raw CSV exports for missing values, type drift, and duplicate keys usually means spinning up a Python environment or uploading sensitive company spreadsheets to third-party web services.',
      'Meanwhile, naive browser CSV tools parse entire files synchronously on the main UI thread, freezing the tab once datasets cross a few tens of thousands of rows.',
    ],
    architectureOverview:
      'Nuvrix streams local CSV files directly inside the browser using dedicated Web Workers and chunked columnar passes, keeping the UI responsive while generating column distributions, null audits, and cleaned CSV exports completely offline.',
    architectureFlowLabel: 'ARCHITECTURE_FLOW // LOCAL ENGINE',
    architectureProtocol: 'ZERO-BACKEND',
    architectureStages: [
      {
        stage: 'STAGE 01',
        title: 'Chunked File Stream',
        detail: 'Incremental browser File API slicing without full-string duplication',
      },
      {
        stage: 'STAGE 02',
        title: 'Web Worker Profiler',
        detail: 'Off-thread schema inference, null ratios, and histogram stats in 1.8s',
      },
      {
        stage: 'STAGE 03',
        title: 'Clean & Local Export',
        detail: 'Deterministic transform rules + direct Blob CSV download',
      },
    ],
    decisions: [
      {
        title: 'Dedicated Web Worker Execution for 60 FPS Responsiveness',
        body: 'Offloading tokenization, type inference, and column aggregation to a background Web Worker keeps scrolling, filtering, and cleaning controls completely responsive even while processing 500,000 rows.',
      },
      {
        title: 'Single-Pass Streaming Statistics to Curb Heap Spikes',
        body: 'Computing cardinality bounds, null counts, min/max ranges, and numeric summaries incrementally per chunk avoids allocating massive intermediate row-object arrays and keeps profiling under 1.8 seconds.',
      },
      {
        title: 'Strict Zero-Backend Privacy Architecture',
        body: 'Because zero bytes leave the user’s browser, analysts and engineers can safely audit confidential operational or financial CSV datasets with no authentication setup or cloud storage costs.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: ProjectSlug): Project {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  const nextIndex = (index + 1) % PROJECTS.length;
  return PROJECTS[nextIndex] ?? PROJECTS[0]!;
}
