// All text content of the site lives here.
// To add a project or change a number, edit this file only — the components stay the same.

export interface Project {
  title: string;
  /** The main result, shown big at the top of the card */
  result?: { value: string; label: string };
  summary: string;
  points: string[];
  tags: string[];
  url?: string;
  badge?: string;
}

export interface SkillGroup {
  name: string;
  items: string;
}

export const links = {
  github: "https://github.com/Asanchk",
  linkedin: "https://www.linkedin.com/in/assanali-toktasynov-1497292ba",
  email: "asanchk6@gmail.com",
  cv: "/Assanali_Toktasynov_CV.pdf",
};

export const projects: Project[] = [
  {
    title: "Data Science Salaries: high vs low",
    result: { value: "73.5%", label: "test accuracy, logistic regression" },
    summary:
      "Which job characteristics raise the chance of an above-median ($130k) salary? 3,755 survey records, cleaned to 2,584.",
    points: [
      "A job at a US company: about 7.3× higher odds of a high salary",
      "Senior level: about 3.7× higher odds",
      "Feature selection with Cramér's V, VIF and SelectKBest; L2 regularization compared",
    ],
    tags: ["Python", "pandas", "scikit-learn", "statsmodels"],
    url: "https://github.com/Asanchk/data-science-salaries-analysis",
  },
  {
    title: "Lamoda Kazakhstan: outlet prices and discounts",
    result: { value: "49%", label: "median discount across 9,266 unique products" },
    summary:
      "Team project (6 students): scraped 166 catalog pages of a dynamic online store with Selenium and cleaned raw price text into numbers.",
    points: [
      "A higher price does not mean a higher rating (correlation −0.09)",
      "Mass-market brands discount more than sports brands: Tom Tailor 61% vs PUMA 36% on average",
      "My part: the price-drop analysis across three price levels and brand shares",
    ],
    tags: ["Selenium", "BeautifulSoup", "pandas", "Matplotlib"],
    url: "https://github.com/Asanchk/lamoda.project",
  },
  {
    title: "World-Art: what makes anime top-rated",
    result: { value: "7.63 vs 6.71", label: "average rating: light-novel vs mobile-game adaptations" },
    summary:
      "Team project (4 students): scraped 5,825 titles from World-Art.ru with polite rate limiting, cleaned them and tested three hypotheses.",
    points: [
      "Number and length of episodes have no link to rating (correlation 0.01 and 0.05)",
      "The source material does matter: light novels, manga and books score highest",
      "Random Forest gives each title a probability of being a “success” (top 4.9%, rating above 8.5)",
    ],
    tags: ["requests", "BeautifulSoup", "pandas", "Random Forest"],
    url: "https://github.com/Asanchk/world_art.ru-project-",
  },
  {
    title: "Climate vs geophysical disasters, 2020–2025",
    result: { value: "2×", label: "more climate-driven events than geophysical ones, every year 2020–2024" },
    summary: "Exploratory analysis of 3,000 disaster records: frequency, deaths, fatality rate and response time.",
    points: [
      "Sudden geophysical events have a similar average fatality rate but are far less predictable (coefficient of variation 1.05 vs 0.85)",
      "Noticed that the coordinates were synthetic and removed them; results are treated as a method demo",
    ],
    tags: ["pandas", "Plotly", "Matplotlib", "EDA"],
    url: "https://github.com/Asanchk/global_climate_events_economic_impact_2020_2025",
  },
  {
    title: "Hotel booking cancellation",
    badge: "In progress",
    summary:
      "A scoring-style classification model that estimates the probability that a hotel booking will be canceled (Hotel Booking Demand dataset, team of 2).",
    points: ["Feature engineering and logistic regression", "Evaluation with precision, recall and ROC AUC"],
    tags: ["Python", "pandas", "scikit-learn"],
  },
];

export const skills: SkillGroup[] = [
  {
    name: "Machine Learning",
    items:
      "scikit-learn, linear and logistic regression, decision trees, Random Forest, Gradient Boosting (XGBoost), feature engineering, cross-validation, hyperparameter tuning",
  },
  { name: "Model evaluation", items: "accuracy, precision, recall, F1-score, ROC AUC, confusion matrix, odds ratios" },
  { name: "Programming", items: "Python, SQL (PostgreSQL), R" },
  {
    name: "Data",
    items:
      "pandas, NumPy, Matplotlib, data cleaning, exploratory data analysis, web scraping (BeautifulSoup, Selenium)",
  },
  { name: "Statistics", items: "hypothesis testing, ANOVA, Bayesian statistics" },
  { name: "Deep Learning", items: "neural networks, TensorFlow / Keras (basics)" },
  { name: "Tools", items: "Git, GitHub, Jupyter Notebook, Google Colab, PyCharm, virtual environments" },
  { name: "Languages", items: "Russian (native), English (B1 / Intermediate)" },
];

export const learning: string[] = ["Docker", "Linux command line", "FastAPI", "GitHub Actions (CI/CD)"];
