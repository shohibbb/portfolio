export type Locale = "en" | "id";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: string;
  location: string;
  period: LocalizedText;
  type: "work" | "program" | "leadership";
  highlights: LocalizedList;
  metrics?: string[];
  link?: {
    label: LocalizedText;
    url: string;
  };
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: LocalizedText;
  period: string;
  highlights: LocalizedList;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: "nlp-security" | "machine-learning" | "web-mobile";
  categoryLabel: LocalizedText;
  objective: LocalizedText;
  techniques: string[];
  modeling: LocalizedText;
  achievement: LocalizedText;
  metrics?: string[];
  image?: string;
  gallery?: string[];
  links: {
    label: LocalizedText;
    url: string;
    type: "docs" | "colab" | "demo" | "github" | "poster" | "paper";
  }[];
  embedUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  category: "certificate" | "documentation" | "pdf";
  previewImage?: string;
  gallery?: string[];
  pdfUrls?: {
    label: LocalizedText;
    url: string;
  }[];
  description: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: "Akmal Shahib Maulana",
  headline: {
    en: "AI Engineer & Data Scientist building reliable ML systems and automated workflows.",
    id: "AI Engineer & Data Scientist yang membangun sistem ML andal dan otomasi alur kerja.",
  },
  roleTag: {
    en: "ETL Specialist & Capstone Advisor",
    id: "ETL Specialist & Capstone Advisor",
  },
  location: "Malang, East Java, Indonesia",
  email: "akmalshahibmaulana@gmail.com",
  linkedin: "https://www.linkedin.com/in/akmshbm",
  github: "https://github.com/shohibbb",
  avatar: "/images/profile.webp",
  skillsetPdf: "/docs/skillset-ai-engineer.pdf",
  about: {
    en: [
      "I focus on turning data and machine learning models into practical, maintainable systems—from automated n8n operational pipelines and ETL workflows to NLP adversarial robustness research.",
      "Across my work at DOT Indonesia, Dicoding Indonesia, and intensive AI programs, I have built sentiment analysis models (81.30% accuracy), computer vision classifiers (97% accuracy), clustering pipelines, and guided capstone teams to an 88% graduation rate.",
    ],
    id: [
      "Saya berfokus mengubah data dan model machine learning menjadi sistem yang praktis dan terukur—mulai dari otomasi pipeline operasional menggunakan n8n dan ETL hingga riset ketahanan model NLP terhadap serangan adversarial.",
      "Melalui peran di DOT Indonesia, Dicoding Indonesia, serta program intensif AI, saya membangun model analisis sentimen (akurasi 81,30%), klasifikasi citra (akurasi 97%), pipeline clustering, serta membimbing tim capstone hingga tingkat kelulusan 88%.",
    ],
  },
  publication: {
    title:
      "Exploiting Vulnerabilities of Machine Learning Models on Medical Text via Generative Adversarial Attacks",
    venue: {
      en: "KINETIK Journal (Vol. 10, No. 3) — DOI: 10.22219/kinetik.v10i3.2280",
      id: "Jurnal KINETIK (Vol. 10, No. 3) — DOI: 10.22219/kinetik.v10i3.2280",
    },
    docsUrl: "https://doi.org/10.22219/kinetik.v10i3.2280",
  },
  languages: [
    {
      name: { en: "Indonesian", id: "Bahasa Indonesia" },
      level: { en: "Native / Bilingual", id: "Penutur Asli" },
    },
    {
      name: { en: "English", id: "Bahasa Inggris" },
      level: { en: "Professional Working", id: "Profesional" },
    },
    {
      name: { en: "Arabic", id: "Bahasa Arab" },
      level: { en: "Elementary", id: "Dasar" },
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "data-ai",
    title: { en: "Data Science & AI", id: "Data Science & AI" },
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP & Adversarial AI",
      "Computer Vision (CNN)",
      "Scikit-Learn",
      "TensorFlow",
    ],
  },
  {
    id: "data-eng",
    title: {
      en: "Data Engineering & Analytics",
      id: "Data Engineering & Analitik",
    },
    items: [
      "ETL Pipelines (Apache NiFi)",
      "n8n Automation",
      "SQL (MySQL & PostgreSQL)",
      "Google Apps Script",
      "Data Visualization",
      "Google Looker",
    ],
  },
  {
    id: "software",
    title: { en: "Engineering & Deployment", id: "Engineering & Deployment" },
    items: [
      "Python",
      "TypeScript / React.js",
      "Next.js",
      "Streamlit",
      "GitLab CI/CD Workflows",
      "Flutter",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "dot-etl",
    role: {
      en: "ETL Specialist",
      id: "ETL Specialist",
    },
    organization: "DOT Indonesia",
    location: "Malang, East Java, Indonesia",
    period: { en: "Jul 2026 – Present", id: "Jul 2026 – Sekarang" },
    type: "work",
    highlights: {
      en: [
        "Designed, configured, and maintained ETL data pipelines using Apache NiFi to ensure smooth and reliable data ingestion and transformation across systems.",
        "Authored and optimized SQL queries across MySQL and PostgreSQL databases, maintaining data integrity, schema consistency, and overall database health.",
      ],
      id: [
        "Merancang, mengonfigurasi, dan mengelola pipeline ETL menggunakan Apache NiFi untuk memastikan alur ekstraksi, transformasi, dan pemuatan data berjalan andal.",
        "Menulis serta mengoptimalkan kueri SQL pada database MySQL dan PostgreSQL guna menjaga integritas data, konsistensi skema, dan performa sistem database yang baik.",
      ],
    },
  },
  {
    id: "dot-ai-intern",
    role: {
      en: "AI Engineer Intern",
      id: "AI Engineer Intern",
    },
    organization: "DOT Indonesia",
    location: "Malang, East Java, Indonesia",
    period: { en: "Mar 2026 – Jul 2026", id: "Mar 2026 – Jul 2026" },
    type: "work",
    highlights: {
      en: [
        "Architected and deployed end-to-end automated workflows using n8n to streamline critical operational processes, including automated GitLab ticketing systems and continuous deployment pipelines.",
        "Developed an automated monthly broadcasting system for the Human Capital (HC) team utilizing Google Apps Script to ensure reliable and timely distribution of internal updates.",
        "Acted as a core development team member for an AI Clipper web application, collaborating across functional roles to align technical implementation with system requirements and user needs.",
      ],
      id: [
        "Merancang dan men-deploy alur kerja otomasi end-to-end dengan n8n untuk proses operasional inti, termasuk sistem tiket GitLab otomatis dan pipeline continuous deployment.",
        "Membangun sistem siaran bulanan otomatis untuk tim Human Capital (HC) menggunakan Google Apps Script agar distribusi informasi internal berjalan tepat waktu.",
        "Berperan sebagai anggota inti tim pengembangan aplikasi web AI Clipper, berkolaborasi lintas fungsi untuk menyelaraskan implementasi teknis dengan kebutuhan sistem dan pengguna.",
      ],
    },
  },
  {
    id: "dicoding-code-reviewer",
    role: {
      en: "Code Reviewer",
      id: "Code Reviewer",
    },
    organization: "Dicoding Indonesia",
    location: "Bandung, West Java, Indonesia",
    period: { en: "Dec 2025 – Present", id: "Des 2025 – Sekarang" },
    type: "work",
    link: {
      label: { en: "Dicoding Profile", id: "Profil Dicoding" },
      url: "https://www.dicoding.com/users/shohibbb/academies",
    },
    highlights: {
      en: [
        "Reviewed and evaluated students' Python submissions in data analysis, machine learning, and AI with a focus on code quality, correctness, and reproducibility.",
        "Provided structured, actionable feedback and alternative approaches to help learners meet evaluation standards and strengthen their technical skills.",
      ],
      id: [
        "Mereview dan mengevaluasi submission Python peserta di bidang analisis data, machine learning, dan AI dengan fokus pada kualitas kode, ketepatan logika, dan reproduksibilitas.",
        "Memberikan umpan balik terstruktur dan saran pendekatan alternatif agar peserta memenuhi standar evaluasi dan mengasah kemampuan teknisnya.",
      ],
    },
  },
  {
    id: "dicoding-capstone-advisor",
    role: {
      en: "Capstone Advisor",
      id: "Capstone Advisor",
    },
    organization: "Dicoding Indonesia",
    location: "Bandung, West Java, Indonesia",
    period: { en: "May 2026", id: "Mei 2026" },
    type: "work",
    metrics: [
      "5.00/5.00 Mentee Rating",
      "88% Graduation Rate (+3,000 Learners)",
    ],
    highlights: {
      en: [
        "Guided several capstone project teams across 6 intensive mentoring sessions on AI engineering and technical implementations.",
        "Achieved a 5.00/5.00 satisfaction rating from mentees and contributed to the overall program's 88% graduation rate across +3,000 learners.",
      ],
      id: [
        "Membimbing beberapa tim proyek capstone dalam 6 sesi mentoring intensif seputar AI engineering dan implementasi teknis.",
        "Meraih rating kepuasan 5.00/5.00 dari mentee dan berkontribusi pada tingkat kelulusan program sebesar 88% di antara lebih dari 3.000 peserta.",
      ],
    },
  },
  {
    id: "idcamp",
    role: {
      en: "Expert Student — Machine Learning Engineer",
      id: "Expert Student — Machine Learning Engineer",
    },
    organization: "Indosat Ooredoo Hutchison Digital Camp (IDCamp)",
    location: "Bandung, West Java, Indonesia",
    period: { en: "Sep 2024 – Jul 2025", id: "Sep 2024 – Jul 2025" },
    type: "program",
    metrics: [
      "81.30% GRU Sentiment",
      "97% Image Classification",
      "0.88 PCA Silhouette",
    ],
    highlights: {
      en: [
        "Built a GRU-based sentiment analysis model on Google Play reviews achieving 81.30% accuracy, and an animal image classifier reaching 97% accuracy.",
        "Developed an unsupervised clustering & classification pipeline with PCA feature selection (0.88 silhouette score), plus XGBoost and Logistic Regression models.",
        "Implemented content-based & collaborative filtering recommendation systems and studied scalable ML system design.",
      ],
      id: [
        "Membangun model analisis sentimen berbasis GRU pada ulasan Google Play dengan akurasi 81,30%, serta model klasifikasi gambar dengan akurasi 97%.",
        "Mengembangkan pipeline clustering dan klasifikasi dengan seleksi fitur PCA (silhouette score 0,88), serta model XGBoost dan Logistic Regression.",
        "Mengimplementasikan sistem rekomendasi content-based & collaborative filtering serta mempelajari desain sistem ML yang skalabel.",
      ],
    },
  },
  {
    id: "bisa-ai",
    role: {
      en: "Student Trainee — Data Science & AI",
      id: "Student Trainee — Data Science & AI",
    },
    organization: "BISA AI Academy (MSIB Batch 6)",
    location: "Depok, West Java, Indonesia",
    period: { en: "Feb 2024 – Jul 2024", id: "Feb 2024 – Jul 2024" },
    type: "program",
    highlights: {
      en: [
        "Implemented NLP models (TF-IDF, Word2Vec, FastText, GloVe, LSTM, Bi-LSTM) and CNN-based computer vision pipelines.",
        "Designed interactive dashboards in Google Looker and deployed AI models using Streamlit, HTML, CSS, JavaScript, and React.js.",
        "Served as Frontend Developer (Hipster) for the NUSA BATIK Capstone Project and delivered 2 public webinars on Data Visualization and Regression Analysis.",
      ],
      id: [
        "Mengimplementasikan model NLP (TF-IDF, Word2Vec, FastText, GloVe, LSTM, Bi-LSTM) serta pipeline computer vision berbasis CNN.",
        "Merancang dashboard interaktif dengan Google Looker dan men-deploy model AI menggunakan Streamlit, HTML, CSS, JavaScript, dan React.js.",
        "Berperan sebagai Frontend Developer (Hipster) pada proyek capstone NUSA BATIK serta menjadi pembicara di 2 webinar Data Visualization dan Regression Analysis.",
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "umm",
    institution: "University of Muhammadiyah Malang",
    degree: {
      en: "Bachelor of Computer Science (Informatics)",
      id: "Sarjana Ilmu Komputer (Informatika)",
    },
    period: "Aug 2021 – May 2025",
    highlights: {
      en: [
        "Focused on data science, machine learning, and artificial intelligence.",
        "Capstone research: Exploiting Vulnerabilities of Machine Learning Models on Medical Text via Generative Adversarial Attacks.",
      ],
      id: [
        "Berfokus pada data science, machine learning, dan kecerdasan buatan.",
        "Riset tugas akhir: Exploiting Vulnerabilities of Machine Learning Models on Medical Text via Generative Adversarial Attacks.",
      ],
    },
  },
  {
    id: "dicoding-academy",
    institution: "Dicoding Academy",
    degree: {
      en: "Machine Learning Path",
      id: "Alur Belajar Machine Learning",
    },
    period: "Sep 2024 – Mar 2025",
    highlights: {
      en: [
        "Completed end-to-end supervised & unsupervised learning, preprocessing, and model evaluation.",
        "Hands-on implementation with Python, Pandas, Scikit-Learn, and TensorFlow.",
      ],
      id: [
        "Menyelesaikan pembelajaran terstruktur supervised & unsupervised learning, preprocessing, dan evaluasi model.",
        "Implementasi langsung menggunakan Python, Pandas, Scikit-Learn, dan TensorFlow.",
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gaa-medical-text",
    title: {
      en: "Generative Adversarial Attacks on Medical Text Classification",
      id: "Serangan Adversarial Generatif pada Klasifikasi Teks Medis",
    },
    category: "nlp-security",
    categoryLabel: { en: "NLP & AI Security", id: "NLP & Keamanan AI" },
    objective: {
      en: "Evaluate the vulnerability of classical machine learning and transformer-based NLP models on medical text classification tasks.",
      id: "Mengevaluasi kerentanan model machine learning klasik dan transformer-based NLP pada tugas klasifikasi teks medis.",
    },
    techniques: [
      "TextAttack",
      "TextFooler",
      "Transformers",
      "Adversarial Perturbation",
      "Python",
    ],
    modeling: {
      en: "Classical ML classifiers & Transformer-based NLP models tested under semantic-preserving adversarial perturbations.",
      id: "Klasifikator ML klasik & model NLP berbasis Transformer yang diuji dengan perturbasi adversarial penjaga makna.",
    },
    achievement: {
      en: "Published in KINETIK Journal; uncovered critical vulnerabilities in medical NLP models under subtle, clinically readable text perturbations.",
      id: "Dipublikasikan di Jurnal KINETIK; mengungkap kerentanan model NLP medis terhadap perubahan teks kecil yang tetap menjaga keterbacaan klinis.",
    },
    links: [
      {
        label: { en: "Paper (DOI)", id: "Jurnal (DOI)" },
        url: "https://doi.org/10.22219/kinetik.v10i3.2280",
        type: "paper",
      },
      {
        label: { en: "Documentation", id: "Dokumentasi" },
        url: "https://gaa-on-med-text-doc.readthedocs.io/en/latest/index.html",
        type: "docs",
      },
    ],
  },
  {
    id: "nusa-batik",
    title: {
      en: "NUSA BATIK – Batik Pattern Classification Website",
      id: "NUSA BATIK – Web Klasifikasi Pola Batik",
    },
    category: "web-mobile",
    categoryLabel: { en: "Web & Computer Vision", id: "Web & Computer Vision" },
    objective: {
      en: "Build an educational web platform to detect and introduce Indonesian batik patterns interactively.",
      id: "Membangun platform web edukatif untuk mendeteksi dan mengenalkan pola batik Indonesia secara interaktif.",
    },
    techniques: [
      "CNN",
      "Image Classification",
      "HTML",
      "Bootstrap",
      "JavaScript",
    ],
    modeling: {
      en: "Convolutional Neural Network (CNN) integrated into a responsive web interface.",
      id: "Convolutional Neural Network (CNN) yang terintegrasi ke antarmuka web responsif.",
    },
    achievement: {
      en: "Delivered an interactive web-based batik pattern classifier with responsive UI as Frontend Developer (Hipster).",
      id: "Menghasilkan sistem klasifikasi pola batik berbasis web yang interaktif dan responsif sebagai Frontend Developer (Hipster).",
    },
    image: "/images/nusa-batik-intro.webp",
    gallery: ["/images/nusa-batik-intro.webp", "/images/nusa-batik-deck.webp"],
    links: [
      {
        label: { en: "Live Demo", id: "Demo Web" },
        url: "https://shohibbb.github.io/Nusa-Batik/",
        type: "demo",
      },
    ],
  },
  {
    id: "tokopedia-sentiment",
    title: {
      en: "Sentiment Analysis on Tokopedia Mobile Apps",
      id: "Analisis Sentimen Aplikasi Mobile Tokopedia",
    },
    category: "nlp-security",
    categoryLabel: { en: "NLP & Deep Learning", id: "NLP & Deep Learning" },
    objective: {
      en: "Analyze user sentiment toward the Tokopedia app using Google Play Store reviews.",
      id: "Menganalisis sentimen pengguna terhadap aplikasi Tokopedia berdasarkan ulasan di Google Play.",
    },
    techniques: ["TF-IDF", "FastText", "GloVe", "SVM", "Random Forest", "GRU"],
    modeling: {
      en: "Comparative evaluation of SVM, Random Forest, and GRU deep learning models.",
      id: "Perbandingan model SVM, Random Forest, dan deep learning berbasis GRU.",
    },
    achievement: {
      en: "Built and benchmarked multiple sentiment classifiers, achieving 81.30% accuracy with the GRU model.",
      id: "Membangun dan membandingkan beberapa model klasifikasi sentimen dengan akurasi mencapai 81,30% pada model GRU.",
    },
    metrics: ["81.30% GRU Accuracy"],
    links: [
      {
        label: { en: "Colab Notebook", id: "Notebook Colab" },
        url: "https://drive.google.com/drive/folders/17a1R3NZeBc3aYN0vJSDB9Zlp-4Z8oRBy?usp=sharing",
        type: "colab",
      },
    ],
  },
  {
    id: "fashion-retail-clustering",
    title: {
      en: "Clustering & Classification on Fashion Retail Sales",
      id: "Clustering & Klasifikasi Penjualan Fashion Retail",
    },
    category: "machine-learning",
    categoryLabel: { en: "Machine Learning", id: "Machine Learning" },
    objective: {
      en: "Identify customer purchasing segments from unlabeled fashion retail transaction data.",
      id: "Mengidentifikasi pola pembelian pelanggan pada data penjualan fashion retail tanpa label.",
    },
    techniques: [
      "PCA",
      "Clustering",
      "XGBoost",
      "Logistic Regression",
      "Scikit-Learn",
    ],
    modeling: {
      en: "PCA feature reduction combined with unsupervised clustering and supervised classification.",
      id: "Reduksi fitur PCA yang dipadukan dengan clustering dan klasifikasi terawasi.",
    },
    achievement: {
      en: "Achieved a 0.88 silhouette score during clustering and built a predictive customer category classifier.",
      id: "Mencapai silhouette score 0,88 pada tahap clustering serta membangun model prediksi kategori pelanggan.",
    },
    metrics: ["0.88 Silhouette Score"],
    links: [
      {
        label: { en: "Colab Notebook", id: "Notebook Colab" },
        url: "https://drive.google.com/drive/folders/15U54ZY3geHv3jqVnBrX-fhzHl36d0Kxd?usp=sharing",
        type: "colab",
      },
    ],
  },
  {
    id: "netflix-regression",
    title: {
      en: "Regression Analysis on Netflix Movies & TV Shows",
      id: "Analisis Regresi Rating Film & TV Shows Netflix",
    },
    category: "machine-learning",
    categoryLabel: {
      en: "Data Analysis & Stats",
      id: "Analisis Data & Statistik",
    },
    objective: {
      en: "Investigate key statistical factors influencing movie and TV show ratings on Netflix.",
      id: "Mengetahui faktor-faktor statistik yang memengaruhi rating film dan TV shows di Netflix.",
    },
    techniques: [
      "EDA",
      "Regression Modeling",
      "Statistical Analysis",
      "Python",
    ],
    modeling: {
      en: "Exploratory Data Analysis and regression modeling across content metadata.",
      id: "Exploratory Data Analysis dan pemodelan regresi pada metadata konten.",
    },
    achievement: {
      en: "Identified statistically significant variables contributing to Netflix content ratings and summarized findings in a research poster.",
      id: "Mengidentifikasi variabel signifikan yang berkontribusi terhadap rating Netflix dan merangkumnya dalam poster riset.",
    },
    embedUrl:
      "https://drive.google.com/file/d/1e1JwdKT5rbnaXMUZIA18f5VCooPl05bx/preview",
    links: [
      {
        label: { en: "Research Poster", id: "Poster Riset" },
        url: "https://drive.google.com/file/d/1e1JwdKT5rbnaXMUZIA18f5VCooPl05bx/preview",
        type: "poster",
      },
    ],
  },
  {
    id: "mycomic-flutter",
    title: {
      en: "MyComic – Flutter Mobile Application",
      id: "MyComic – Aplikasi Mobile Flutter",
    },
    category: "web-mobile",
    categoryLabel: { en: "Mobile App", id: "Aplikasi Mobile" },
    objective: {
      en: "Develop a mobile application for reading digital comics with integrated authentication.",
      id: "Mengembangkan aplikasi mobile untuk membaca komik digital dengan autentikasi terintegrasi.",
    },
    techniques: ["Flutter", "GetX", "Firebase", "Appwrite"],
    modeling: {
      en: "Clean GetX state architecture backed by Firebase and Appwrite services.",
      id: "Arsitektur state GetX yang terintegrasi dengan layanan Firebase dan Appwrite.",
    },
    achievement: {
      en: "Shipped a cross-platform mobile comic reader with authentication and cloud data management.",
      id: "Membangun aplikasi pembaca komik lintas platform dengan sistem autentikasi dan manajemen data cloud.",
    },
    links: [
      {
        label: { en: "GitHub Repo", id: "Repo GitHub" },
        url: "https://github.com/shohibbb/Mobile",
        type: "github",
      },
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "dot-ai-intern-cert",
    title: {
      en: "AI Engineer Intern Certificate (Batch 1 2026)",
      id: "Sertifikat Magang AI Engineer (Batch 1 2026)",
    },
    issuer: "DOT Indonesia",
    year: "2026",
    category: "certificate",
    previewImage: "/certificates/dot-ai-engineer-intern.webp",
    description: {
      en: "Internship completion certificate as AI Engineer Intern at DOT Indonesia.",
      id: "Sertifikat penyelesaian magang sebagai AI Engineer Intern di DOT Indonesia.",
    },
  },
  {
    id: "capstone-advisor-cert",
    title: {
      en: "Capstone Advisor — Appreciation & Final Recap (RC26-424)",
      id: "Capstone Advisor — Sertifikat Apresiasi & Rekap Akhir (RC26-424)",
    },
    issuer: "Dicoding Indonesia",
    year: "2026",
    category: "certificate",
    previewImage: "/certificates/rc26-apresiasi.webp",
    gallery: [
      "/certificates/rc26-apresiasi.webp",
      "/certificates/rc26-final-recap.webp",
    ],
    description: {
      en: "Appreciation certificate and final mentoring recap as Capstone Advisor (5.00/5.00 mentee rating).",
      id: "Sertifikat apresiasi dan rekap akhir mentoring sebagai Capstone Advisor (rating mentee 5.00/5.00).",
    },
  },
  {
    id: "msib-6-combined",
    title: {
      en: "MSIB Batch 6 — Independent Study Certificates & Transcript",
      id: "MSIB Batch 6 — Sertifikat & Transkrip Studi Independen",
    },
    issuer: "BISA AI Academy & Kemendikbudristek",
    year: "2024",
    category: "certificate",
    previewImage: "/docs/sertifikat-studi-independen.webp",
    pdfUrls: [
      {
        label: {
          en: "Company Certificate & Transcript (BISA AI)",
          id: "Sertifikat & Transkrip Perusahaan (BISA AI)",
        },
        url: "/docs/sertifikat-transkrip-msib-6.pdf",
      },
    ],
    description: {
      en: "Official MSIB Batch 6 Independent Study certificate (Kemendikbudristek) and company certificate & transcript (BISA AI Academy).",
      id: "Sertifikat resmi MSIB Batch 6 Studi Independen (Kemendikbudristek) beserta sertifikat & transkrip perusahaan (BISA AI Academy).",
    },
  },
  {
    id: "aibiz",
    title: {
      en: "Artificial Intelligence BIZ (AIBIZ)",
      id: "Artificial Intelligence BIZ (AIBIZ)",
    },
    issuer: "CertNexus / BISA AI",
    year: "2024",
    category: "certificate",
    previewImage: "/certificates/aibiz.webp",
    description: {
      en: "Foundational certification in Artificial Intelligence concepts for business.",
      id: "Sertifikasi dasar penerapan Artificial Intelligence untuk kebutuhan bisnis.",
    },
  },
  {
    id: "dsbiz",
    title: {
      en: "Data Science BIZ (DSBIZ)",
      id: "Data Science BIZ (DSBIZ)",
    },
    issuer: "CertNexus / BISA AI",
    year: "2024",
    category: "certificate",
    previewImage: "/certificates/dsbiz.webp",
    description: {
      en: "Certification covering data science principles and analytical workflows.",
      id: "Sertifikasi prinsip dasar data science dan alur kerja analitik.",
    },
  },
  {
    id: "narasumber-1",
    title: {
      en: "Public Speaker — Data Visualization Webinar",
      id: "Sertifikat Narasumber — Webinar Data Visualization",
    },
    issuer: "BISA AI Academy",
    year: "2024",
    category: "certificate",
    previewImage: "/certificates/narasumber-1.webp",
    description: {
      en: "Speaker certificate for delivering 'DATA VISUALIZATION: Visualizing Data for Better Understanding'.",
      id: "Sertifikat narasumber webinar 'DATA VISUALIZATION: Visualizing Data for Better Understanding'.",
    },
  },
  {
    id: "narasumber-2",
    title: {
      en: "Public Speaker — Regression Analysis Webinar",
      id: "Sertifikat Narasumber — Webinar Analisis Regresi",
    },
    issuer: "BISA AI Academy",
    year: "2024",
    category: "certificate",
    previewImage: "/certificates/narasumber-2.webp",
    description: {
      en: "Speaker certificate for delivering 'Demystifying Regression: A Practical Approach to Data-Driven Decision Making'.",
      id: "Sertifikat narasumber webinar 'Demystifying Regression: A Practical Approach to Data-Driven Decision Making'.",
    },
  },
  {
    id: "doc-pesmaba-lo",
    title: {
      en: "PESMABA Committee — Liaison Officer (LO) Division",
      id: "Panitia PESMABA — Divisi Liaison Officer (LO)",
    },
    issuer: "University of Muhammadiyah Malang",
    year: "2023",
    category: "documentation",
    previewImage: "/images/pesmaba-committee.webp",
    gallery: ["/images/pesmaba-committee.webp", "/images/lo-participant.webp"],
    description: {
      en: "Committee documentation from the PESMABA orientation event serving in the Liaison Officer (LO) division alongside participants.",
      id: "Dokumentasi kepanitiaan PESMABA saat bertugas sebagai divisi Liaison Officer (LO) bersama peserta.",
    },
  },
];
