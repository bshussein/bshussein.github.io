export type Project = {
  slug: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  tools: string[];
  facts: { value: string; label: string }[];
  purpose: string;
  approach: string[];
  insights: string[];
  impact: string;
  learned: string;
  github?: string;
  dashboard?: string;
  gallery?: { src: string; alt: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "heart-disease",
    eyebrow: "Predictive analytics · Healthcare",
    title: "Heart Disease Risk Analysis",
    subtitle: "Finding the clinical signals that matter most—and making them understandable.",
    summary: "I explored more than 900 patient records, prepared the data for modeling, and paired a classification model with an interactive Tableau dashboard for a clearer view of heart-disease risk.",
    image: "/assets/heart-disease-dashboard.png",
    imageAlt: "Heart disease risk dashboard with demographic and clinical risk charts",
    tools: ["Python", "Pandas", "Scikit-learn", "SQL", "Tableau"],
    facts: [
      { value: "900+", label: "patient records" },
      { value: "~79%", label: "model accuracy" },
      { value: "56–70", label: "highest-risk age range" },
    ],
    purpose: "The goal was to move beyond a simple diagnosis count and identify which patient characteristics were most useful for understanding risk. The final experience needed to serve both an analytical audience and someone who simply wanted the main story.",
    approach: [
      "Cleaned the clinical dataset and checked distributions, missing values, and inconsistent categories.",
      "Engineered model-ready features and tested classification performance across the selected risk variables.",
      "Designed a Tableau story with an overview, demographic view, clinical-risk view, and predictive-model summary.",
      "Turned technical output into plain-language findings and actions a health stakeholder could scan quickly.",
    ],
    insights: [
      "Risk was highest among patients ages 56–70, at roughly 71% in the analyzed data.",
      "Chest-pain type 4 was the strongest visible predictor, with an observed risk near 79%.",
      "Male patients showed a higher risk rate of roughly 63% in this dataset.",
      "The combination of elevated blood pressure and cholesterol corresponded with risk near 70%.",
    ],
    impact: "The result is a reusable analysis that connects model performance to the patient patterns behind it. It gives a stakeholder a practical starting point for prioritizing screening conversations while keeping the model’s role appropriately supportive—not diagnostic.",
    learned: "This project reinforced that a predictive score is only part of the job. The strongest analysis explains why a pattern appears, communicates limitations, and gives people a clear path through the evidence.",
    github: "https://github.com/bshussein/heart-disease-analysis",
    dashboard: "https://public.tableau.com/app/profile/bander.hussein/viz/UCIHeartDiseaseAnalysis/Overview",
  },
  {
    slug: "healthcare-attrition",
    eyebrow: "Workforce analytics · Healthcare",
    title: "Healthcare Employee Attrition",
    subtitle: "Turning workforce patterns into focused retention priorities.",
    summary: "I analyzed overtime, tenure, department, compensation, commute, and satisfaction to identify employee groups experiencing the greatest attrition pressure.",
    image: "/assets/healthcare-attrition-dashboard.png",
    imageAlt: "Healthcare employee attrition dashboard showing retention risk factors",
    tools: ["SQL", "Tableau", "Data cleaning", "KPI design", "Workforce analytics"],
    facts: [
      { value: "1,676", label: "employees analyzed" },
      { value: "11.9%", label: "overall attrition" },
      { value: "29%", label: "attrition with overtime" },
    ],
    purpose: "The business question was not simply how many employees left, but where retention effort could have the most value. I built the analysis around risk segments a workforce leader could recognize and act on.",
    approach: [
      "Validated employee attributes and created consistent groups for tenure, age, commute, income, and satisfaction.",
      "Calculated attrition KPIs and compared rates across departments and working conditions.",
      "Separated broad organizational patterns from high-risk combinations such as early tenure plus overtime.",
      "Organized the dashboard into overview, drivers, and recommendations so the story leads to action.",
    ],
    insights: [
      "Employees in their first year had the greatest attrition pressure, especially when working overtime.",
      "Attrition was about 29% for employees with overtime compared with about 5% without it.",
      "Cardiology showed the highest departmental attrition rate at roughly 14%.",
      "Lower income and lower job satisfaction consistently aligned with higher attrition.",
    ],
    impact: "The analysis suggests that targeted onboarding, overtime review, and manager check-ins could be more effective than a broad retention program. Based on the observed workforce size and risk patterns, a 3–5 point improvement would represent roughly 50–80 retained employees; this is an analytical scenario, not a guaranteed outcome.",
    learned: "Workforce metrics become more useful when they are framed around moments in the employee journey. Tenure gave the other variables context and made the recommendations more specific.",
    github: "https://github.com/bshussein/healthcare-employee-attrition-analysis",
    dashboard: "https://public.tableau.com/app/profile/bander.hussein/viz/HealthcareDashboard_17722712211600/Overview",
  },
  {
    slug: "customer-churn",
    eyebrow: "Business intelligence · Customer analytics",
    title: "Telecom Customer Churn",
    subtitle: "Pinpointing where customer relationships—and revenue—are most at risk.",
    summary: "I combined customer lifecycle, contract, competitor, payment, and geography data into an executive dashboard designed to support retention decisions.",
    image: "/assets/telecom-churn-dashboard.png",
    imageAlt: "Telecom customer churn dashboard with customer, competitor and revenue analysis",
    tools: ["SQL", "Tableau", "Segmentation", "Revenue analysis", "Dashboard design"],
    facts: [
      { value: "$3.68M", label: "churned revenue" },
      { value: "56.8%", label: "early-life churn" },
      { value: "45.8%", label: "month-to-month churn" },
    ],
    purpose: "The project asked where churn was concentrated and which signals were useful enough to shape a retention campaign. I wanted the final dashboard to connect customer behavior directly to revenue exposure.",
    approach: [
      "Prepared customer-level records and defined consistent churn, tenure, contract, and revenue measures.",
      "Segmented churn by lifecycle stage, contract, payment behavior, competitor activity, and geography.",
      "Compared counts and rates so large customer segments did not hide disproportionate risk.",
      "Built an executive overview and focused supporting views for customers, competitors, revenue, and location.",
    ],
    insights: [
      "Customers within their first six months showed churn near 56.8%, making onboarding a critical window.",
      "Month-to-month contracts carried churn around 45.8%, well above longer-term arrangements.",
      "Competitor switching accounted for approximately 45% of churn reasons.",
      "Mailed-check and bank-withdrawal customers showed elevated risk, alongside clear geographic hotspots.",
    ],
    impact: "The analysis isolates practical audiences for a retention strategy: new customers, month-to-month customers, competitive switchers, and customers in hotspot regions. It also quantifies the revenue already associated with churn so teams can prioritize interventions by value as well as volume.",
    learned: "A strong churn dashboard needs both rate and scale. High percentages identify vulnerable segments, while revenue and customer counts determine which interventions deserve attention first.",
    dashboard: "https://public.tableau.com/app/profile/bander.hussein/vizzes",
  },
  {
    slug: "world-life-expectancy",
    eyebrow: "SQL analysis · Global health",
    title: "World Life Expectancy",
    subtitle: "Building a trustworthy analytical base from country-level health data.",
    summary: "I used SQL to clean a multi-year global dataset and explore how development status, GDP, BMI, and mortality relate to life expectancy across countries.",
    image: "/assets/life-expectancy-query.png",
    imageAlt: "SQL query calculating a rolling adult mortality measure by country",
    tools: ["MySQL", "Data cleaning", "Window functions", "EDA", "Global health"],
    facts: [
      { value: "15 yrs", label: "country-level trends" },
      { value: "SQL", label: "cleaning and analysis" },
      { value: "Global", label: "cross-country scope" },
    ],
    purpose: "Before asking analytical questions, this project focused on making the source data dependable. The goal was to create a repeatable SQL workflow and then use it to compare health outcomes across time and development contexts.",
    approach: [
      "Audited country-year records for duplicates, missing values, and inconsistent development labels.",
      "Used joins and grouped updates to fill defensible gaps while preserving the grain of the dataset.",
      "Built aggregate comparisons for developed and developing countries and explored GDP and BMI relationships.",
      "Applied SQL window functions to calculate rolling mortality measures and expose within-country trends.",
    ],
    insights: [
      "Developed and developing country groups showed a persistent difference in average life expectancy.",
      "Higher GDP generally aligned with better life-expectancy outcomes, though the relationship varied by country.",
      "BMI and mortality measures added useful context but required careful interpretation at an aggregate level.",
      "Rolling calculations made long-term direction easier to see than single-year comparisons alone.",
    ],
    impact: "The project produces a clean analytical layer and a library of queries that can support further visualization or modeling. More importantly, it documents the data-quality decisions that make every later conclusion more trustworthy.",
    learned: "The most valuable SQL work often happens before the final query. Duplicate handling, missing-value logic, and a clear understanding of data grain determine whether the analysis deserves confidence.",
    github: "https://github.com/bshussein/sql-portfolio/tree/main/Projects/world-life-expectancy",
    gallery: [
      { src: "/assets/life-expectancy-query.png", alt: "SQL window function query", caption: "A window function creates a rolling adult-mortality measure for each country." },
      { src: "/assets/life-expectancy-results.png", alt: "SQL results for rolling adult mortality", caption: "Country-year results make long-term changes visible without losing annual detail." },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug)!;
