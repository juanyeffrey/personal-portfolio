import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { SiPython, SiTensorflow, SiPytorch, SiScikitlearn, SiPandas, SiMysql, SiDocker, SiKubernetes, SiGithub, SiLinkedin, SiOrcid, SiMaildotcom, SiR, SiJavascript, SiNumpy, SiGooglecloud, SiMongodb, SiApachespark, SiHuggingface } from "react-icons/si";
import { FaAws, FaFileDownload, FaGraduationCap, FaEnvelope, FaCalendarAlt, FaBrain, FaHome, FaChartLine } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";
import { MdHealthAndSafety, MdRecommend } from "react-icons/md";

const sectionGradients = {
  home: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-blue-100 via-indigo-50 to-purple-100 p-1",
  about: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-emerald-100 via-teal-50 to-cyan-100 p-1",
  skills: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-sky-100 via-blue-50 to-indigo-100 p-1",
  experience: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-green-100 via-emerald-50 to-teal-100 p-1",
  research: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-100 p-1",
  projects: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-violet-100 via-purple-50 to-fuchsia-100 p-1",
  education: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-purple-100 via-violet-50 to-indigo-100 p-1",
  contact: "border-2 rounded-2xl border-transparent bg-gradient-to-r from-teal-100 via-emerald-50 to-green-100 p-1"
};
const innerContent = "bg-white rounded-xl p-4";

const skills = {
  "Programming Languages": [
    { icon: <SiPython size={32} color="#3776AB" />, name: "Python" },
    { icon: <SiR size={32} color="#276DC3" />, name: "R" },
    { icon: <SiMysql size={32} color="#00758F" />, name: "SQL" },
    { icon: <SiJavascript size={32} color="#F7DF1E" />, name: "JavaScript" }
  ],
  "ML Frameworks & Libraries": [
    { icon: <SiTensorflow size={32} color="#FF6F00" />, name: "TensorFlow" },
    { icon: <SiPytorch size={32} color="#EE4C2C" />, name: "PyTorch" },
    { icon: <SiScikitlearn size={32} color="#F7931E" />, name: "Scikit-learn" },
    { icon: <SiPandas size={32} color="#150458" />, name: "Pandas" },
    { icon: <SiNumpy size={32} color="#013243" />, name: "NumPy" },
    { icon: <SiPython size={24} color="#3776AB" />, name: "Matplotlib" },
    { icon: <SiPython size={24} color="#3776AB" />, name: "Seaborn" }
  ],
  "Cloud Platforms & MLOps": [
    { icon: <FaAws size={32} color="#FF9900" />, name: "AWS" },
    { icon: <SiGooglecloud size={32} color="#4285F4" />, name: "Google Cloud Platform" },
    { icon: <SiDocker size={32} color="#2496ED" />, name: "Docker" },
    { icon: <SiKubernetes size={32} color="#326CE5" />, name: "Kubernetes" },
    { icon: <SiPython size={24} color="#3776AB" />, name: "MLflow" }
  ],
  "Data Tools & Databases": [
    { icon: <SiMysql size={32} color="#00758F" />, name: "MySQL" },
    { icon: <SiMysql size={32} color="#336791" />, name: "PostgreSQL" },
    { icon: <SiMongodb size={32} color="#47A248" />, name: "MongoDB" },
    { icon: <SiApachespark size={32} color="#E25A1C" />, name: "Apache Spark" },
    { icon: <SiApachespark size={24} color="#E25A1C" />, name: "Hadoop" }
  ],
  "Specialized AI Tools": [
    { icon: <TbBrandOpenai size={32} color="#412991" />, name: "LangChain" },
    { icon: <SiHuggingface size={32} color="#FFD21E" />, name: "Hugging Face" },
    { icon: <TbBrandOpenai size={32} color="#412991" />, name: "OpenAI API" },
    { icon: <SiPython size={24} color="#3776AB" />, name: "Weights & Biases" }
  ]
};

const projects = [
  {
    id: 1,
    title: "Error-Aware Process Supervision for Arithmetic GRPO",
    tagline: "Adaptive reward scheduling with error-aware process supervision for reinforcement learning in LLM reasoning",
    category: "Reinforcement Learning",
    technologies: ["Python", "PyTorch", "GRPO", "Transformers", "NLP"],
    image: <FaBrain size={48} className="text-indigo-600" />,
    problemStatement: "Standard reward signals in Group Relative Policy Optimization (GRPO) treat all errors identically, failing to distinguish between independent errors (incorrect arithmetic computation) and propagated errors (correct arithmetic applied to wrong inherited values from prior steps). This limits the quality of learning signals during process-level supervision of multi-step reasoning.",
    dataCollection: "Procedurally generated synthetic arithmetic expressions across three training phases: 100,000 pre-training examples (max depth 4, number range 1–20), 20,000 supervised fine-tuning examples, and 2,000 GRPO training samples with 500 held-out evaluation samples (100 per depth level up to depth 5).",
    methodology: "Built an ExpressionStateTracker that parses model reasoning into individual computational steps and tracks dual expression states to identify error sources. Decomposed rewards into four components: format correctness, process validity, consistency, and outcome accuracy. Implemented adaptive reward weight scheduling across training phases and compared four training conditions: outcome-only rewards, naïve process supervision, error-aware supervision with dual-state tracking, and scheduled supervision with curriculum-based weight transitions.",
    results: "Error-aware training achieved 83.6% overall accuracy versus 83.0% for baseline outcome-only. At depth 4, error-aware reached 83% versus 78% for baselines, and at depth 5, improved to 45% versus 42%. Most notably, achieved an 80% reduction in propagated errors (from 5 to 1 instance), validating that partial-credit signals function as designed. Out-of-distribution testing revealed all conditions collapsed to ~2% accuracy on unseen number ranges, exposing a BPE tokenizer limitation.",
    insights: "Discovered that the dominant error mode was structural rather than computational — models applied correct arithmetic but evaluated expression trees in the wrong order, revealing order-of-operations reasoning as a critical bottleneck. Distinguishing between independent and propagated errors yielded more informative training signals than outcome-only rewards. Tokenizer design proved to be the fundamental constraint on numerical generalization, independent of reward function sophistication. Process-level supervision through reasoning step parsing and expression state tracking remained computationally tractable for structured domains. Ceiling effects from a strong SFT baseline suggest error-aware supervision would show larger gains with weaker starting models.",
    link: "https://github.com/juanyeffrey/Error_Aware_LLM_Reasoning_GRPO"
  },
  {
    id: 2,
    title: "Clinical Trial Cell Count Analysis Dashboard",
    tagline: "Interactive platform for analyzing immune cell populations in clinical trials",
    category: "Healthcare Data Analytics",
    technologies: ["Python", "Streamlit", "SQLite", "Statistical Analysis", "Data Visualization"],
    image: <MdHealthAndSafety size={48} className="text-teal-600" />,
    problemStatement: "Clinical trial researchers need efficient tools to analyze immune cell populations across different patient groups and treatment conditions. Traditional analysis methods are time-consuming and require extensive manual data manipulation, creating bottlenecks in research workflows and limiting real-time exploratory analysis capabilities.",
    dataCollection: "Built a normalized relational database schema with four interconnected tables: projects, subjects, samples, and cell_counts. The schema eliminates data duplication by storing subject metadata once, providing data integrity through a single source of truth while maintaining query performance via indexed foreign keys. This design scales efficiently for hundreds of projects and thousands of samples.",
    methodology: "Developed a modular Python architecture separating database operations, statistical analysis, and visualization into independent modules. Implemented automated relative frequency calculations for cell populations, integrated multiple statistical testing methods, and created an interactive Streamlit dashboard for real-time data exploration. The system processes raw cell count data, performs baseline subset analysis, and generates comprehensive outputs automatically.",
    results: "Successfully deployed an interactive web dashboard enabling researchers to filter by project, treatment group, timepoint, and cell population in real-time. The system provides instant statistical comparisons between groups with multiple test options, dynamic visualization of cell count distributions, and exportable analysis results. The normalized database design achieved significant storage efficiency while maintaining fast query performance across large datasets.",
    insights: "Modular design enables testing of components in isolation and easy modification without side effects. The normalized database schema proves superior to denormalized approaches by eliminating redundancy and maintaining data integrity. Interactive visualization combined with real-time statistical testing significantly accelerates the exploratory analysis phase of clinical research, allowing researchers to quickly identify significant patterns and generate hypotheses for further investigation.",
    link: "https://github.com/juanyeffrey/Clinical-Trial-Cell-Count-Analysis-Dashboard"
  },
  {
    id: 3,
    title: "HardGNN: Hard Negative Sampling for Graph-Based Recommendation",
    tagline: "Enhancing sequential recommendation systems by integrating hard negative sampling into a Graph Neural Network architecture.",
    category: "Graph Neural Network Recommender Systems",
    technologies: ["Python", "TensorFlow", "Graph Neural Networks", "Numpy", "Scipy"],
    image: <MdRecommend size={48} className="text-blue-600" />,
    problemStatement: "Standard recommender systems often struggle to distinguish between easy and hard negative samples, limiting their ability to learn nuanced user preferences. This can lead to suboptimal recommendations, especially in sparse data environments where user-item interactions are limited.",
    dataCollection: "Utilized three public benchmark datasets for sequential recommendation: Amazon, Movielens, and Gowalla. The data includes user behavior sequences, user-item interaction graphs split into time-based periods, and test sets for evaluation.",
    methodology: "Built upon the SelfGNN framework, this model constructs multiple time-aware user-item interaction graphs and employs a GNN to generate user and item embeddings. An LSTM layer models temporal user behavior, while a hard negative sampling strategy uses cosine similarity to identify challenging negative items. The model is trained using a combination of a primary recommendation loss and an InfoNCE contrastive loss to refine embeddings.",
    results: "The model was evaluated on Hit Rate (HR@10) and Normalized Discounted Cumulative Gain (NDCG@10). The integration of hard negative sampling with a contrastive loss function demonstrated improved performance over the baseline SelfGNN model. This approach led to more accurate and robust sequential recommendations across the different datasets.",
    insights: "Explicitly training a model to distinguish between positive items and hard negative items (those that are semantically close but not interacted with) is more effective than using random negative sampling. This forces the model to learn a more discriminative embedding space. The hybrid architecture, combining a multi-graph GNN with an LSTM, effectively captures both long-term collaborative signals and short-term sequential user dynamics.",
    link: "https://github.com/juanyeffrey/HardGNN"
  },
  {
    id: 4,
    title: "LLM Bias Mitigation in Clinical Reasoning",
    tagline: "Assessing how age and gender affect LLM accuracy in clinical reasoning",
    category: "Natural Language Processing",
    technologies: ["Python", "Llama-3", "Transformers", "Data Analytics"],
    image: <MdHealthAndSafety size={48} className="text-blue-600" />,
    problemStatement: "Large Language Models (LLMs) used in healthcare may carry biases related to gender, age, and race, potentially reinforcing harmful stereotypes and impacting patient care. These biases can shape future medical professionals' decision-making and affect patient outcomes.",
    dataCollection: "Accessed 10,179 medical exam questions, tagging them by age and gender. Organized test questions by patient gender (male/female) and age (toddler, child, adult, senior) to assess accuracy differences across demographics.",
    methodology: "Utilized the Llama 3.1 language model via its publicly available API, maintaining consistent model configuration. Inputted all 10,179 test questions independently, recording answers and calculating accuracy for each subgroup. Varied prompts across four iterations to asses the effects of prompt engineering on LLM accuracy",
    results: "Observed no significant differences in accuracy across the four prompts, but found a significant difference in accuracy for adults. No significant differences in accuracy were found between males and females. Accuracy was highest when the LLM was unprompted compared to being provided key phrases (e.g., 'unbiased', 'doctor'), which decreased accuracy to 48.96%. Toddler-related questions showed the highest accuracy across all prompts.",
    insights: "Demonstrated that prompting the LLM with terms like 'unbiased' or 'doctor' decreased accuracy, potentially due to 'model collapse'. The study highlighted the importance of continuous reassessment of LLM bias in model outputs. Future research should subdivide the adult age group for more granular analysis and investigate the impact of race on model accuracy.",
    link: "https://github.com/juanyeffrey/MDPlus_Datathon/tree/main"
  },
  {
    id: 5,
    title: "Ensemble-Based Airbnb Price Prediction",
    tagline: "ML-powered dynamic pricing for the sharing economy",
    category: "Machine Learning",
    technologies: ["Python", "XGBoost", "Random Forest", "Supervised Learning", "Scikit-learn"],
    image: <FaHome size={48} className="text-green-600" />,
    problemStatement: "Chicago's Airbnb market lacks accurate pricing tools, with several new hosts underpricing by >20%, leading to $2.1M in lost revenue annually. Existing solutions don't account for dynamic market factors and local competition patterns.",
    dataCollection: "Processed listing data from Airbnb for the city of Chicago in 2023",
    methodology: "Built stacked ensemble combining XGBoost, Random Forest, and Catboost models. Created 52 features including geospatial clusters, seasonal trends, and sentiment of reviews.",
    results: "Achieved RMSE of $9.83. Predictions within $5 of actual prices 96% of the time. Model suggests pricing changes that could increase host revenue by an average of 18%.",
    insights: "Ensemble approach proved superior with several boosting and bagging based supervised learning models handling non-linear relationships. Surprising finding: review sentiment was less predictive than review frequency. Future enhancements include incorporating competitor pricing data.",
    link: "https://github.com/juanyeffrey/Airbnb-Price-Prediction/tree/main"
  },
  {
    id: 6,
    title: "Demographic Disparities in Diabetes Care Analytics",
    tagline: "Identified factors affecting diabetic patient outcomes to improve equitable care.",
    category: "Healthcare Analytics",
    technologies: ["Python", "Statistical Analysis", "Exlporatory Data Analysis", "Data Visualization"],
    image: <FaChartLine size={48} className="text-purple-600" />,
    problemStatement: "Diabetes affects 37.3 million Americans with $412B annual healthcare costs, yet treatment outcomes vary significantly by demographics. Analysis aims to identify intervention opportunities that could improve outcomes for 2.8M patients annually.",
    dataCollection: "Utilized the CDC Diabetes Surveillance Dataset (2000-2022) for national diabetes incidence trends. Integrated the Diabetes 130 US Hospitals dataset (1999-2008), tracking clinical care statistics for admitted diabetic patients, including procedures, medications, and admission sources. Cleaned data by converting numerical columns, mapping state abbreviations, and handling null values in categorical columns.",
    methodology: "Analyzed diabetes prevalence changes over time, focusing on median cases and rate of change. Investigated demographic impacts (age, race, gender) on outcomes such as diagnoses, procedures, hospital time, and emergency visits. Examined the influence of prior medical care (admission source) on inpatient visits, procedures, hospital time, and in-hospital expiration rates. Determined drug usage patterns and their effects on glucose levels and readmission rates.",
    results: "Revealed a steady increase in US diabetes prevalence, with an average growth rate of 0.18% annually (approximately 500k new diagnoses per year). Identified eight states (AL, KY, LA, MS, NM, OK, VA, WV) with a high rate of change (>0.25%) in diabetes prevalence. Demonstrated that increased age correlates with more diagnoses and longer hospital stays, but not an increase in procedures, suggesting inefficient care for the elderly. Found diabetic females are 1.22 times more likely to visit the emergency room than males, despite similar overall health outcomes. Highlighted that most minority groups visit the emergency room more than Caucasians (Hispanics 23% more, African-Americans 40% more), while Asians are 50% less likely but have similar death and transfer rates. Patients from skilled nursing facilities experienced three times higher expiration rates and consistently higher inpatient visits, procedures, and hospital time. Found insulin to be the most prescribed drug (4x more than metformin) but showed worse glucose level outcomes (30% patients >300 glucose levels vs. 23% for metformin) and no significant difference in readmission rates compared to metformin. Insulin prescription increased by 28% as symptoms worsened, compared to an 8% increase for metformin.",
    insights: "Current standardized procedures may be inefficient for elderly diabetic patients. Sociocultural factors may influence emergency room visits among diabetic females and Asians. Policy interventions should target high-growth states and provide more resources to skilled nursing facilities. Over-prescription of insulin may occur, suggesting alternative medications like metformin could optimize care and reduce costs.",
    link: "https://github.com/juanyeffrey/Deciphering-Diabetes"
  }
];

const experiences = [
  {
    company: "CME Group",
    role: "Year Round Data Science Intern",
    duration: "June 2024 – Present",
    location: "Chicago, IL",
    description: "Engineering end-to-end ML systems across CME's institutional product suite — spanning graph-based recommendation, deep learning time-series forecasting, and agentic data retrieval on Google Cloud.",
    achievements: [
      "Built a full life-cycle ML pipeline on Vertex AI for a self-supervised GNN recommendation system that forecasts institutional trading behavior from trading activity and digital engagement signals, directly driving $254K in revenue through strategic sales positioning",
      "Led the end-to-end MLOps deployment of a Product Market Qualified Leads (PMQL) prediction model on Vertex AI, including feature pipelines, model registry, monitoring, and integration with downstream sales workflows",
      "Developed deep learning time-series models (LSTM/Transformer variants) to forecast weekly returns of 10Y Treasury Note futures, leveraging large-scale financial datasets including Commitment of Traders (COT) positioning data, powering CBOT dashboards sold across CME derivatives and equity products",
      "Architected an Agentic NL2SQL system on Google's Gemini foundational model with schema-aware retrieval and query validation, enabling natural language data access across multiple CME databases and cutting analyst development time by 99%",
      "Authored a reusable BigQuery code repository computing TWAP/VWAP execution benchmarks for institutional clients, generating $360K in ARR through improved tooling for targeted trading strategies"
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "GCP", "Vertex AI", "BigQuery", "Gemini", "GNN"],
    logo: `${import.meta.env.BASE_URL}images/cme-logo.png`,
    link: "https://www.cmegroup.com/"
  },
  {
    company: "Reliable and Efficient AI Lab, Northwestern University",
    role: "Graduate Research Assistant",
    duration: "May 2025 – Present",
    location: "Evanston, IL",
    description: "Researching reinforcement learning on LLMs and multi-modal graph-based frameworks for clinical coding and drug discovery, with a focus on reliability and efficiency of learned reasoning.",
    achievements: [
      "Building a hierarchical reinforcement learning (HRL) agent on a fine-tuned Deepseek R1 backbone, combining a dual-policy architecture with a multi-component reward system (format, process, consistency, outcome) to optimize ICD-10 code generation and reasoning traces",
      "Designing a multi-modal framework that fuses LLM embeddings of SMILES strings with Graph Neural Network representations of molecular graphs to rank novel compounds for prioritization in early-stage drug discovery"
    ],
    technologies: ["Python", "PyTorch", "LLMs", "Reinforcement Learning", "GNN", "Hugging Face"],
    logo: `${import.meta.env.BASE_URL}images/NU-logo.png`,
    link: "https://www.northwestern.edu/"
  },
  {
    company: "Northwestern University",
    role: "Teaching Assistant, STAT 303 Data Science",
    duration: "Sept 2024 – Present",
    location: "Evanston, IL",
    description: "Teaching assistant for Northwestern's core data science sequence, supporting students in statistical programming, machine learning fundamentals, and end-to-end project work.",
    achievements: [
      "Mentored 80+ students across the Data Science with Python sequence in statistical programming, supervised learning, and model evaluation",
      "Designed and graded programming assignments and exams covering regression, classification, regularization, tree-based methods, and data preprocessing workflows",
      "Led weekly review sessions teaching hands-on pandas, scikit-learn, and matplotlib patterns for applied ML pipelines",
      "Advised 5 student teams on capstone ML projects spanning real estate pricing, order fulfillment optimization, and exploratory data analysis"
    ],
    technologies: ["Python", "Jupyter", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    logo: `${import.meta.env.BASE_URL}images/NU-logo.png`,
    link: "https://www.northwestern.edu/"
  },
  {
    company: "Royal Liverpool University Hospital",
    role: "Machine Learning Engineer",
    duration: "March 2025 – June 2025",
    location: "Remote",
    description: "Built computational pathology pipelines for ophthalmic lesion classification, developing a dynamic patch-extraction system and benchmarking deep CNN architectures on multi-stain whole-slide imagery.",
    achievements: [
      "Developed a dynamic patching algorithm using a contour-based sliding window that maximizes tissue coverage while minimizing overlap, generating 150K+ high-quality patches from whole-slide images across 3 stain modalities",
      "Benchmarked deep CNN architectures (ResNet, EfficientNet, ConvNeXt) on per-stain and multi-modal fusion pipelines for Conjunctival Melanocytic Intraepithelial Lesion (CMIL) classification",
      "Achieved 87.5% AUC and 84.2% F1-score on the CMIL classification task, validating the multi-modal fusion approach against single-stain baselines",
      "Built reproducible training and evaluation infrastructure including stratified cross-validation and stain-aware data augmentation"
    ],
    technologies: ["Python", "PyTorch", "CNN", "Medical Imaging", "OpenCV", "Deep Learning"],
    logo: `${import.meta.env.BASE_URL}images/liverpool-logo.png`,
    link: "https://www.liverpoolft.nhs.uk/"
  },
  {
    company: "Harvard Medical School, Significance Lab",
    role: "Research Assistant",
    duration: "Dec 2022 – June 2025",
    location: "Boston, MA",
    description: "Developed predictive and clustering models on MIMIC-IV and clinical informatics datasets, translating clinical questions into rigorous ML pipelines in collaboration with MGH physicians.",
    achievements: [
      "Fine-tuned 144 supervised learning models on the MIMIC-IV dataset using Azure ML, optimizing each via cross-validation and Bayesian hyperparameter search, with SHAP-based feature attribution for interpretable ER resource allocation",
      "Conducted a retrospective cohort study on Shock Index trajectories, identifying 5 latent patient phenotypes via unsupervised clustering with model selection guided by the Bayesian Information Criterion and validated using ANOVA and chi-squared tests",
      "Developed ensemble methods for healthcare prediction tasks on EHR data, collaborating directly with MGH physicians to translate clinical questions and workflow constraints into well-posed ML problems",
      "Led a team of undergraduates on a web-based usability analysis of Clinical Informatics fellowship program pages using the Screaming Frog web-scraping API, co-developing a structured data extraction template with MGH physicians",
      "Co-authored peer-reviewed publications in medical and AI venues and presented findings at 4 conferences through poster and oral sessions"
    ],
    technologies: ["Python", "Azure ML", "Scikit-learn", "SHAP", "Clustering", "Statistical Analysis"],
    logo: `${import.meta.env.BASE_URL}images/harvard-logo.png`,
    link: "https://significancelab.org/"
  },
  {
    company: "Learngle",
    role: "Founding Engineer",
    duration: "Feb 2023 – Mar 2024",
    location: "Remote",
    description: "Co-founded an AI-powered clinical informatics learning platform integrated with MGH/Harvard curriculum, building RAG-based content generation and adaptive learning for medical students and residents.",
    achievements: [
      "Co-founded the educational technology startup and grew the platform to serve 500+ users across medical students, residents, and physicians",
      "Built a Retrieval-Augmented Generation (RAG) pipeline on the OpenAI API that generates adaptive AI/ML education content and clinical case questions grounded in curated exam document stores",
      "Designed a SuperMemo 2 based adaptive learning algorithm, backed by MongoDB, to personalize content presentation and spaced repetition to each learner's progress",
      "Integrated the platform with Harvard Medical School curriculum, reaching 200+ residents, and secured a content-validation partnership with Massachusetts General Hospital",
      "Achieved 100% success rate across 43 paid users and $10K in revenue during the 2023 exam cycles"
    ],
    technologies: ["React", "Node.js", "Python", "OpenAI API", "RAG", "MongoDB"],
    logo: `${import.meta.env.BASE_URL}images/learngle-logo.png`,
    link: "https://learngle.com/"
  }
];

const research = [
  {
    title: "Quality and usability evaluation of United States clinical informatics fellowship websites",
    authors: "You J.G., Yuan J., Gupta G., Mitragotri S., Shannon K., Hassan A., Goff A., He S., Kim E.",
    venue: "Applied Clinical Informatics (In Press, Preprint)",
    date: "2026",
    Description: "Evaluated the usability of 42 US-based clinical informatics fellowship program websites listed on the AMIA website using web-crawler based analysis tools across five dimensions: accessibility, marketing, content quality, technology, and general usability. Established baseline metrics to inform improvements in CI fellowship visibility among prospective applicants, with marketing scoring lowest (mean 5.75) and technology scoring highest (mean 8.44).",
    contributions: "Led the web scraping pipeline to collect usability data from all 42 CI fellowship program websites and performed the statistical analysis evaluating performance across the five dimensions.",
    link: "#"
  },
  {
    title: "Development and validation of a machine learning framework for improved resource allocation in the emergency department",
    authors: "El Ariss A.B., Kijpaisalratana N., Ahmed S., Yuan J., Coleska A., Marshall A., Luo A.D., He S.",
    venue: "American Journal of Emergency Medicine",
    date: "2024",
    Description: "We developed and validated a comprehensive ML framework for predicting emergency department resource needs using MIMIC-IV data. The framework combines ensemble methods with real-time monitoring to optimize resource and equipment allocation.",
    contributions: "Co-authored research contributing to algorithm development and statistical validation. Implemented novel ensemble approach combining patient acuity with resource forecasting.",
    link: "https://pubmed.ncbi.nlm.nih.gov/39127019/"
  },
  {
    title: "NexusGraph: NLP Innovation for Scientific Methodology Replication",
    authors: "El Ariss A.B., Kijpaisalratana N., Yuan J., Mohamed A.M.A., Corscadden L.",
    venue: "ConductScience Proceedings",
    date: "2024",
    Description: "Developed an NLP tool to automatically parse and extract methodological information from scientific papers to improve research reproducibility. The system uses transformer models to identify key experimental parameters and procedures.",
    contributions: "Co-authored research contributing to NLP pipeline design and evaluated model performance on scientific text. Implemented transformer-based models for information extraction.",
    link: "https://research.conductscience.com/articles/conductscience-proceedings/v1/i1/nexusgraph-nlp-innovation-for-scientific-methodology-replication"
  },
  {
    title: "The Emergency Leadership Dashboard: A Comprehensive System for Visualizing Operations across Educational, Administrative, and Research Sectors",
    authors: "Al Salamah Tareq., El Ariss A.B., Kijpaisalratana N.,  Yuan J. Abuguyan F., He S.",
    venue: "ConductScience Proceedings", 
    date: "2024",
    Description: "Created an interactive dashboard system for visualizing and analyzing operational data from emergency departments in Saudi Arabia. Integrated multiple data sources to provide real-time insights for hospital administrators.",
    contributions: "Led technical architecture design and implemented data visualization components.",
    link: "https://conductscience.org/articles/conductscience-proceedings/v1/i1/the-emergency-leadership-dashboard-a-comprehensive-system-for-visualizing-operations-across-educational-administrative-and-research-sectors"
  },
  {
    title: "Network Analysis in Global Emergency Medicine: Mapping Collaborative Structures and Enhancing Connectivity", 
    authors:"Kijpaisalratana N., El Ariss A.B., Menon P., Yuan J., Chen D., Shannon K., Memon R., Danaher-Garcia N., Kivlehan S., He S.",
    venue: "ConductScience Proceedings",
    date: "2024",
    Description: "Applied network analysis techniques to map collaboration patterns in global emergency medicine research. Identified key structural patterns to enhance international connectivity and knowledge sharing.",
    contributions: "Developed network analysis algorithms, conducted statistical modeling of collaboration patterns, created visualization tools for research network mapping.",
    link: "https://conductscience.org/articles/conductscience-proceedings/v1/i1/network-analysis-in-global-emergency-medicine-mapping-collaborative-structures-and-enhancing-connectivity"
  },
  {
    title: "Latent shock identification through trajectory of shock index in emergency setting",
    authors: "Kijpaisalratana N., El Ariss A.B.R., Yuan J., Renne C., Lee J., He S.",
    venue: "Society of Academic Emergency Medicine",
    date: "2024",
    Description: "Developed clustering models to identify latent shock states in emergency patients using Shock Index trajectories. The approach enables earlier detection of deteriorating patients who might not meet traditional shock criteria.",
    contributions: "Co-designed clustering algorithms, performed statistical validation, analyzed temporal patterns in patient data, contributed to clinical interpretation of results.",
    link: "https://onlinelibrary.wiley.com/doi/10.1111/acem.14906"
  }
];

const education = {
  degree: "Combined BS/MS in Statistics and Data Science",
  major: "BS in Data Science and Biological Sciences",
  university: "Northwestern University",
  location: "Evanston, IL",
  graduationDate: " June 2026",
  gpa: "3.93/4.0",
  relevantCoursework: [
    "STAT 303-1,2,3: Data Science with Python",
    "STAT 304: Data Structures & Algorithms for Data Science",
    "STAT 305: Information Management for Data Science",
    "STAT 320-1,2: Statistical Theory & Methods",
    "STAT 350: Regression Analysis", 
    "STAT 353: Advanced Regression",
    "STAT 359: Large Language Models",
    "STAT 362: Advanced Machine Learning for Data Science",
    "STAT 390: Data Science Capstone",
    "Stat 420-1,2,3: Advanced Statistical Theory & Methods",
    "STAT 461: Machine Learning on Graphs",
    "STAT 461: Agentic AI",
    "COMP_SCI 496: Machine Learning and Sensing",
    "BIOL_SCI 323: Bioinformatics",
    "BIOL_SCI 337: Biostatistics",
    "BIOL_SCI 338: Modeling Biological Dynamics",
  ],
  honors: [
    "CME Group Excellence Award (2025)",
    "CME Trading Challenge Top 5% (2025)",
    "CME AI/ML Team Challenge Winner (2024)",
    "MD+ Datathon Runner Up (2024)",
    "Northwestern Conference Travel Grant Recipient (2023, 2024)",
    "Northwestern Undergraduate Research Grant Recipient (2023)",
    "Molecular Biosciences Undergraduate Research Grant Recipient (2022)",
    "Dean's List (All Quarters)",
  ]
};

export default function Portfolio() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderNavigation = () => (
    <div className="sticky top-0 z-50 bg-white py-3 mb-4 shadow-sm rounded-xl">
      <div className="flex justify-between items-center max-w-5xl mx-auto px-4">
        <div className="flex gap-4">
          <a href={`${import.meta.env.BASE_URL}resume/Jeffrey_Yuan_Resume.pdf`} download title="Download Resume">
            <FaFileDownload size={24} className="text-gray-600 hover:text-gray-900" />
          </a>
          <a href="mailto:mailjeffreyyuan@gmail.com" title="Email Me">
            <SiMaildotcom size={24} className="text-gray-600 hover:text-blue-600 transition-colors duration-300" />
          </a>
          <a href="https://www.linkedin.com/in/jeffrey-yuan-668255212/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <SiLinkedin size={24} className="text-blue-600 hover:text-blue-800" />
          </a>
          <a href="https://orcid.org/0009-0006-7356-1118" target="_blank" rel="noopener noreferrer" title="Research Portfolio">
            <SiOrcid size={24} className="text-green-600 hover:text-green-700" />
          </a>
          <a href="https://github.com/juanyeffrey" target="_blank" rel="noopener noreferrer" title="GitHub">
            <SiGithub size={24} className="text-gray-700 hover:text-black" />
          </a>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setCurrentPage('home')} className={`font-medium ${currentPage === 'home' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}>Home</button>
          <button onClick={() => setCurrentPage('experience')} className={`font-medium ${currentPage === 'experience' ? 'text-green-600' : 'text-gray-700 hover:text-green-600'}`}>Experience</button>
          <button onClick={() => setCurrentPage('projects')} className={`font-medium ${currentPage === 'projects' ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`}>Projects</button>
          <button onClick={() => setCurrentPage('research')} className={`font-medium ${currentPage === 'research' ? 'text-yellow-600' : 'text-gray-700 hover:text-yellow-600'}`}>Research</button>
          <button onClick={() => setCurrentPage('education')} className={`font-medium ${currentPage === 'education' ? 'text-purple-600' : 'text-gray-700 hover:text-purple-600'}`}>Education</button>
          <button onClick={() => setCurrentPage('contact')} className={`font-medium ${currentPage === 'contact' ? 'text-teal-600' : 'text-gray-700 hover:text-teal-600'}`}>Contact</button>
        </div>
      </div>
    </div>
  );

  const renderHomePage = () => (
    <div>
      {/* Hero Section */}
      <div className="flex flex-col items-center pt-8 lg:pt-12 mb-12 lg:mb-20 gap-6 lg:gap-8">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-gray-800 mb-4 lg:mb-6">
            Jeffrey Yuan
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mb-6 lg:mb-8">
            ML Engineer | Data Scientist | Researcher | Solving Complex Problems with AI
          </p>
        </div>
        
        <motion.div
          className="w-full flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <img
            src={`${import.meta.env.BASE_URL}images/Jeffrey_Yuan_Casual.jpg`}
            alt="Jeffrey Yuan"
            className="rounded-2xl shadow-lg w-full max-w-md object-cover"
          />
        </motion.div>
      </div>

      {/* About Me Section */}
      <div className={`${sectionGradients.about} mb-6`}>
        <div className={innerContent}>
          <h2 className="text-4xl font-extrabold mb-8 text-gray-800">About Me</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <p className="text-gray-700 mb-6 leading-relaxed font-medium"> I’m a BS/MS student at Northwestern University studying Data Science, Statistics, and Biological Sciences, with a foundation in both computational methods and human-centered domains. I’ve always been drawn to the idea of building machines that can reason, and lately that curiosity has pulled me toward large language models and the systems that train them, especially the problem of helping models learn to think more carefully and reliably. </p>
              <p className="text-gray-700 mb-6 leading-relaxed font-medium"> Most of my experience sits at the intersection of machine learning and human-centered domains like healthcare and finance, from clinical AI research at Harvard Medical School to large-scale financial modeling at CME Group. What excites me most across all of it is the messy middle ground between careful research and building systems that hold up in the real world. I care deeply about AI safety, making sure that as these systems become more capable, they also become more trustworthy, robust, and aligned with the people they’re built for, and I try to bring that same sense of care to every problem I take on. </p>
              <p className="text-gray-700 mb-6 leading-relaxed font-medium"> Outside of work, you’ll usually find me shooting hoops, biking along the lakefront, or picking up new songs on guitar. I think the best work tends to happen when people with different strengths figuring things out together, and I’m always looking to connect with others who share a passion for thoughtful, purpose-driven work. </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 text-gray-700">My Journey</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800">2022</h4>
                  <p className="text-sm text-gray-600">Started my undergraduate studies at Northwestern, drawn to data science and healthcare</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800">2023</h4>
                  <p className="text-sm text-gray-600">Joined Harvard Medical School's Significance Lab, beginning my journey in clinical AI research, and started developing Learngle</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800">2024</h4>
                  <p className="text-sm text-gray-600">Began my internship at the CME Group, applying ML to financial systems while continuing clinical AI research</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800">2025</h4>
                  <p className="text-sm text-gray-600">Began my graduate coursework in Data Science, joined the REAL Lab at Northwestern combing LLMs and GNNs for drug discovery</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-700">Skills & Technologies</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {Object.entries(skills).map(([category, skillsList]) => (
                <div key={category} className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="text-base lg:text-lg font-semibold text-gray-800 mb-3">{category}</h4>
                  <div className="space-y-2">
                    {skillsList.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2">
                        {skill.icon && (
                          <div className="flex-shrink-0 w-6 h-6 lg:w-8 lg:h-8 flex items-center justify-center">
                            {React.cloneElement(skill.icon, { size: window.innerWidth < 1024 ? 20 : 32 })}
                          </div>
                        )}
                        <span className="text-xs lg:text-sm text-gray-700">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );



  const renderExperiencePage = () => (
    <div className={`${sectionGradients.experience} mb-6`}>
      <div className={innerContent}>
        <h2 className="text-4xl font-extrabold mb-8 text-gray-800">Professional Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="block"
            >
              <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6 mb-4">
                    <div className="flex-shrink-0">
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-16 h-16 object-contain rounded-md shadow-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800">{exp.role}</h3>
                      <h4 className="text-xl font-semibold text-gray-600">{exp.company}</h4>
                      <p className="text-gray-500">{exp.duration} | {exp.location}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{exp.description}</p>
                  
                  <div className="mb-4">
                    <h5 className="text-lg font-semibold text-gray-700 mb-2">Key Achievements:</h5>
                    <ul className="list-disc list-inside space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-600">{achievement}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-4">
                    <h5 className="text-sm font-semibold text-gray-700 mb-2">Technologies Used:</h5>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white">
                    <a href={exp.link} target="_blank" rel="noopener noreferrer">
                      Learn More About {exp.company}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProjectsPage = () => (
    <div className={`${sectionGradients.projects} mb-6`}>
      <div className={innerContent}>
        <h2 className="text-4xl font-extrabold mb-8 text-gray-800">Projects</h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ scale: 1.02 }}
              className="block"
            >
              <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-4 sm:mb-6">
                    <div className="flex-shrink-0 mx-auto sm:mx-0 p-4 bg-gray-50 rounded-xl">{project.image}</div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">{project.title}</h3>
                      <p className="text-base sm:text-lg text-gray-600 mb-4">{project.tagline}</p>
                      <div className="flex flex-wrap gap-2 mb-4 justify-center sm:justify-start">
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">{project.category}</span>
                        {project.technologies.map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <section>
                      <h4 className="text-lg font-bold text-gray-700 mb-2">Problem Statement & Motivation</h4>
                      <p className="text-gray-600 leading-relaxed font-medium">{project.problemStatement}</p>
                    </section>

                    <section>
                      <h4 className="text-lg font-bold text-gray-700 mb-2">Methodology & Technical Approach</h4>
                      <p className="text-gray-600 leading-relaxed font-medium">{project.methodology}</p>
                    </section>

                    <section>
                      <h4 className="text-lg font-bold text-gray-700 mb-2">Results & Impact</h4>
                      <p className="text-gray-600 leading-relaxed font-medium">{project.results}</p>
                    </section>

                    <section>
                      <h4 className="text-lg font-bold text-gray-700 mb-2">Key Insights</h4>
                      <p className="text-gray-600 leading-relaxed font-medium">{project.insights}</p>
                    </section>

                    <div className="pt-4">
                      <Button asChild className="bg-gray-800 hover:bg-gray-900 text-white">
                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                          <SiGithub className="mr-2" /> View on GitHub
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );



  const renderResearchPage = () => (
    <div className={`${sectionGradients.research} mb-6`}>
      <div className={innerContent}>
        <h2 className="text-4xl font-extrabold mb-8 text-gray-800">Research & Publications</h2>
        <div className="space-y-6">
          {research.map((paper, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="block"
            >
              <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{paper.title}</h3>
                  <p className="text-gray-600 mb-2"><strong>Authors:</strong> {paper.authors}</p>
                  <p className="text-gray-600 mb-2"><strong>Published in:</strong> {paper.venue} ({paper.date})</p>
                  
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">Description</h4>
                    <p className="text-gray-600 leading-relaxed">{paper.Description}</p>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">My Contributions</h4>
                    <p className="text-gray-600 leading-relaxed">{paper.contributions}</p>
                  </div>

                  <div className="flex gap-3">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                      <a href={paper.link} target="_blank" rel="noopener noreferrer">
                        View Paper
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEducationPage = () => (
    <div className={`${sectionGradients.education} mb-6`}>
      <div className={innerContent}>
        <h2 className="text-4xl font-extrabold mb-8 text-gray-800">Education</h2>
        
        {/* Academic Background */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-gray-700 mb-6 flex items-center">
            <FaGraduationCap className="mr-3 text-purple-600" />
            Academic Background
          </h3>
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <h4 className="text-xl font-bold text-gray-800">{education.degree}</h4>
                  <p className="text-lg text-gray-600">{education.major}</p>
                  <p className="text-gray-600 mb-4">{education.university} | {education.location}</p>
                  <p className="text-gray-600 mb-4">Expected Graduation: {education.graduationDate}</p>
                  <p className="text-gray-600 mb-4">GPA: {education.gpa}</p>
                  
                  <div className="mb-4">
                    <h5 className="text-lg font-semibold text-gray-700 mb-2">Relevant Coursework</h5>
                    <div className="grid grid-cols-2 gap-2">
                      {education.relevantCoursework.map((course, i) => (
                        <span key={i} className="text-sm text-gray-600 p-2 bg-gray-50 rounded">{course}</span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-lg font-semibold text-gray-700 mb-3">Honors & Awards</h5>
                  <div className="space-y-2">
                    {education.honors.map((honor, i) => (
                      <div key={i} className="p-3 bg-purple-50 rounded-lg">
                        <span className="text-sm font-medium text-purple-800">{honor}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>


      </div>
    </div>
  );

  const renderContactPage = () => (
    <div className={`${sectionGradients.contact} mb-6`}>
      <div className={innerContent}>
        <h2 className="text-4xl font-extrabold mb-8 text-gray-800">Let's Connect</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">Get in Touch</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              I'm always interested in discussing new opportunities, collaborations, or just chatting about machine learning and AI. Whether you're a recruiter, researcher, or fellow ML enthusiast, I'd love to hear from you!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-teal-600" size={20} />
                <a href="mailto:mailjeffreyyuan@gmail.com" className="text-gray-600 hover:text-teal-600">
                  mailjeffreyyuan@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <SiLinkedin className="text-blue-600" size={20} />
                <a href="https://www.linkedin.com/in/jeffrey-yuan-668255212/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
                  LinkedIn Profile
                </a>
              </div>
              <div className="flex items-center gap-3">
                <SiGithub className="text-gray-700" size={20} />
                <a href="https://github.com/juanyeffrey" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-700">
                  GitHub Profile
                </a>
              </div>
              <div className="flex items-center gap-3">
                <SiOrcid className="text-green-600" size={20} />
                <a href="https://orcid.org/0009-0006-7356-1118" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-green-600">
                  Research Profile (ORCID)
                </a>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-700 mb-3">Quick Actions</h4>
              <div className="space-y-3">
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <a href={`${import.meta.env.BASE_URL}resume/Jeffrey_Yuan_Resume_2025.pdf`} download>
                    <FaFileDownload className="mr-2" />
                    Download Resume
                  </a>
                </Button>
                <Button asChild className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                  <a href="https://www.linkedin.com/in/jeffrey-yuan-668255212/" target="_blank" rel="noopener noreferrer">
                    <SiLinkedin className="mr-2" />
                    Connect on LinkedIn
                  </a>
                </Button>
                <Button asChild className="w-full bg-gray-800 hover:bg-gray-900 text-white">
                  <a href="https://github.com/juanyeffrey" target="_blank" rel="noopener noreferrer">
                    <SiGithub className="mr-2" />
                    View GitHub
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">Areas of Interest</h3>
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <h4 className="font-semibold text-indigo-800 mb-2">LLM Research & Reasoning</h4>
                <p className="text-sm text-indigo-700">Exploring how large language models learn to reason, and the training techniques that help them think more carefully and reliably.</p>
              </div>
              <div className="p-4 bg-rose-50 rounded-lg">
                <h4 className="font-semibold text-rose-800 mb-2">AI Safety & Alignment</h4>
                <p className="text-sm text-rose-700">Building AI systems that stay robust, trustworthy, and aligned with human intent as they become more capable.</p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-semibold text-teal-800 mb-2">Healthcare AI & Clinical Informatics</h4>
                <p className="text-sm text-teal-700">Applying machine learning to medical data and clinical workflows to support better, more equitable care.</p>
              </div>
              <div className="p-4 bg-sky-50 rounded-lg">
                <h4 className="font-semibold text-sky-800 mb-2">Financial ML & Graph Learning</h4>
                <p className="text-sm text-sky-700">Modeling markets, trading behavior, and complex relationships in financial and interaction data.</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">ML Engineering & Applied Systems</h4>
                <p className="text-sm text-blue-700">Turning research ideas into reliable production systems and tools that people actually use.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home': return renderHomePage();
      case 'experience': return renderExperiencePage();
      case 'projects': return renderProjectsPage();
      case 'research': return renderResearchPage();
      case 'education': return renderEducationPage();
      case 'contact': return renderContactPage();
      default: return renderHomePage();
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen">
      {renderNavigation()}
      {renderCurrentPage()}
      
      <hr className="my-8 border-t border-gray-300" />
      <footer className="flex flex-col md:flex-row justify-between items-center gap-4 mt-4 text-sm text-gray-500">
        <div className="flex gap-4">
          <a href="https://www.linkedin.com/in/jeffrey-yuan-668255212/" target="_blank" rel="noopener noreferrer">
            <SiLinkedin size={24} />
          </a>
          <a href="https://github.com/juanyeffrey" target="_blank" rel="noopener noreferrer">
            <SiGithub size={24} />
          </a>
          <a href="mailto:mailjeffreyyuan@gmail.com">
            <SiMaildotcom size={24} />
          </a>
        </div>
        <div className="text-center md:text-right">
          © {new Date().getFullYear()} | Designed and coded by Jeffrey Yuan
        </div>
      </footer>
    </div>
  );
}
