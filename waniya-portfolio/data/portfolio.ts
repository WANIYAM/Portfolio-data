export interface CaseStudy {
  slug: string;
  featured?: boolean;
  num: string;
  tabOffset: string;
  tabShape: "first" | "middle";
  title: string;
  description: string;
  tags: string[];
  color: string;
  darkText?: boolean;
  demoUrl?: string;
  repoUrl?: string;
  heroImage: string;
  facts: { label: string; value: string }[];
  story: {
    problem: { description: string; media: string[] };
    solution: { description: string; media: string[] };
    result: {
      description: string;
      facts: { label: string; value: string; desc: string }[];
      media: string[];
    };
  };
}

export const PORTFOLIO_DATA = {
  name: "Waniya Mustafa",
  role: "Data Analyst",
  hero: {
    nameDisplay: "WANIYA MUSTAFA",
    label: "my name is ",
    status: "Open to new opportunities",
    location: "Karachi",
    role: "Data Analyst",
    note: "creative",
    ctaPrimary: "Contact me",
  },
  bio: {
    label: "hi, I'm Waniya!",
    title: "About",
    badge: "data nerd at work",
    body: "I'm a Mathematics graduate from the University of Karachi who loves turning complex problems into practical solutions. I build Power BI dashboards, ✨ analyze datasets, train machine learning models, and create data-driven apps. I'm driven by curiosity and hands-on learning, and I like making numbers easy for anyone to understand. 🎨",
    story:
      "I'm Waniya Mustafa, a Mathematics graduate from the University of Karachi, passionate about Data Analytics, Business Intelligence, and Machine Learning.\n\nMy journey is driven by curiosity, hands-on learning, and a desire to turn complex problems into practical solutions. I enjoy exploring new technologies, experimenting with data, and continuously building projects that strengthen my skills.",
    callout: "Currently seeking opportunities in Data Analytics and Business Intelligence.",
    note: "Outside of projects, I love exploring new tools, experimenting with machine learning, and figuring out how things work. Give me a good problem and I'm happy.",
    storyLabel: "How I think",
    principles: [
      {
        title: "A way you work",
        body: "I learn by building. Every project in my portfolio started as a question I wanted to answer, and I figured out the tools along the way.",
        note: "a short quip",
      },
      {
        title: "Something you believe",
        body: "Good analysis starts with curiosity and solid fundamentals. My mathematics background helps me question the numbers, not just present them.",
        note: "riff on the title",
      },
      {
        title: "A rule you follow",
        body: "Never let a model see the future. In my churn and customer value models I use a time-based split, because a result that leaks data isn't a real result.",
        note: "keep it playful",
      },
    ],
    workLabel: "Experience",
    work: [
      {
        role: "Independent Projects & Practical Experience",
        company: "Self-directed",
        period: "2026 to Now",
      },
    ],
    photos: [
      { src: "/placeholder-image.svg", caption: "" },
      { src: "/placeholder-image.svg", caption: "" },
    ],
    skills: [
      {
        label: "Power BI & Dashboard Development",
        color: "var(--ca-yellow)",
        emojiA: "✨",
        emojiB: "🎨",
        clip: "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)",
        emojiClip:
          "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)",
      },
      {
        label: "Microsoft Excel",
        color: "var(--ca-magenta)",
        emojiA: "🎨",
        emojiB: "🧩",
        clip: "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)",
        emojiClip:
          "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)",
      },
      {
        label: "SQL & Database Management",
        color: "var(--ca-green)",
        emojiA: "🧩",
        emojiB: "👀",
        clip: "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)",
        emojiClip:
          "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)",
      },
      {
        label: "Python for Data Analysis",
        color: "var(--ca-blue)",
        emojiA: "👀",
        emojiB: "💡",
        clip: "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)",
        emojiClip:
          "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)",
      },
      {
        label: "Data Cleaning & Transformation",
        color: "var(--ca-cyan)",
        emojiA: "💡",
        emojiB: "📐",
        clip: "polygon(1% 8%, 10% 2%, 22% 6%, 35% 0%, 48% 5%, 62% 1%, 76% 6%, 90% 1%, 99% 6%, 97% 20%, 100% 35%, 98% 50%, 100% 66%, 97% 80%, 99% 94%, 88% 98%, 74% 94%, 60% 99%, 46% 95%, 32% 100%, 18% 96%, 6% 99%, 2% 88%, 5% 74%, 1% 60%, 4% 46%, 0% 32%, 3% 18%)",
        emojiClip:
          "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)",
      },
      {
        label: "Data Visualization & Business Intelligence",
        color: "var(--ca-yellow)",
        emojiA: "📐",
        emojiB: "⚡",
        clip: "polygon(3% 3%, 16% 1%, 28% 5%, 44% 0%, 58% 4%, 72% 1%, 84% 5%, 97% 2%, 100% 18%, 96% 32%, 100% 48%, 97% 64%, 100% 80%, 96% 94%, 98% 99%, 84% 95%, 68% 100%, 52% 96%, 38% 100%, 22% 95%, 8% 99%, 1% 92%, 4% 78%, 0% 62%, 3% 48%, 0% 34%, 4% 20%, 1% 8%)",
        emojiClip:
          "polygon(2% 6%, 12% 0%, 25% 4%, 40% 1%, 55% 5%, 70% 0%, 85% 4%, 98% 1%, 96% 15%, 100% 30%, 97% 45%, 100% 60%, 96% 75%, 99% 90%, 97% 98%, 85% 96%, 70% 100%, 55% 96%, 40% 100%, 25% 95%, 12% 100%, 3% 97%, 1% 85%, 4% 70%, 0% 55%, 3% 40%, 0% 25%, 2% 12%)",
      },
    ],
  },
  case_studies: {
    label: "explore my work!",
    title: "FEATURED WORKS",
    description: "Projects built on curiosity, math, and a drive to make data useful.",
    items: [
      {
        slug: "project-1",
        featured: true,
        num: "01",
        tabOffset: "0",
        tabShape: "first",
        title: "Predicting Game Success Across 26K+ Steam Titles",
        description:
          "Built a machine learning system that ingests 26,564 Steam games and predicts player reception, market reach, and pricing impact using four XGBoost models deployed in an interactive application.",
        tags: ["Machine Learning", "Predictive Analytics", "Python"],
        color: "#A34BE8",
        darkText: false,
        demoUrl: "https://steamreceptionpredictor.streamlit.app/",
        repoUrl: "https://github.com/WANIYAM/steam_reception_predictor.git",
        heroImage:
          "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/657dc01c-2b6a-4bae-9b19-0b1a0628c7c6.webp",
        facts: [
          { label: "Role", value: "ML Development & Data Analysis" },
          { label: "Dataset", value: "26,564 Steam Games" },
          { label: "Models", value: "4 XGBoost Models" },
        ],
        story: {
          problem: {
            description:
              "Game developers launch into uncertainty. They need to know if their title will resonate before release, how many players might buy it, and whether their price point will stick. Players, meanwhile, miss great games buried in the noise. No single tool addressed both problems with real data.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/4e824eaf-9a3d-41fb-b394-3a0bca40354d.webp",
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/effafee4-f38c-4738-a472-c1f38b0506a2.webp",
            ],
          },
          solution: {
            description:
              "Processed 26,564 Steam games with Python and scikit-learn. Built four XGBoost models to classify reception tier, predict positive review ratios, estimate owner counts, and identify reception outcomes. Used cross-validated random search and Bayesian shrinkage to eliminate data leakage. Deployed everything in Streamlit with two separate interfaces: one for developers to stress-test their game, one for players to find overlooked titles.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/7b91b86d-591c-47c3-a2a0-49964b1ae607.webp",
            ],
          },
          result: {
            description:
              "Shipped a production application with verified performance: 0.787 ROC-AUC on reception classification and 0.652 R² on owner estimation. Developers now have a concrete signal for market fit. Players access quality recommendations backed by model confidence scores. All limitations and metrics are transparent inside the app.",
            facts: [
              { label: "ROC-AUC", value: "0.787", desc: "Well-received game classifier" },
              { label: "R² Score", value: "0.652", desc: "Estimated owners regressor" },
              { label: "Games Analyzed", value: "26,564", desc: "" },
            ],
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/15430bdb-78c1-401e-996f-37992a8212fa.webp",
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/e9c50dd0-cc78-41bd-b52e-f108ad69eae0.webp",
            ],
          },
        },
      },
      {
        slug: "project-2",
        featured: true,
        num: "02",
        tabOffset: "min(calc(21% - 72px), calc(100% - 340px))",
        tabShape: "middle",
        title: "Power BI Business Problem-Solving Dashboard",
        description:
          "An interactive Power BI dashboard that turns connected sales, customer, and returns data into clear answers on growth, profit, and segment performance, built on a relational data model with DAX measures.",
        tags: ["Power BI", "DAX", "Data Modeling"],
        color: "#FF9638",
        darkText: false,
        demoUrl: "https://app.powerbi.com/view?r=eyJrIjoiNzJiZjkyNmQtMmZkOS00MTRiLTkwZTAtYTc2YmRlMzEwNDcyIiwidCI6IjJiNWJiNzkyLTA3NDEtNDhiYy1hZDc2LWViYzJiNGViODIzYyIsImMiOjl9",
        repoUrl: "https://example.com/project-2-repo",
        heroImage:
          "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/9e8c09ca-4e16-46fe-a1a0-c901bf0e78a7.webp",
        facts: [
          { label: "Role", value: "Data Analyst / Dashboard Developer" },
          { label: "Type", value: "Solo project" },
        ],
        story: {
          problem: {
            description:
              "Sales, returns, product, customer, and region data lived in separate tables, which made it hard to answer basic questions: Which products drive profit? Which segment performs best? Is the business actually growing? Without relationships and consistent measures, numbers couldn't be trusted or drilled into.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/7c85a3e3-3e15-457e-8ad3-6a1d82287016.webp",
            ],
          },
          solution: {
            description:
              "I built a star-schema data model, connecting the Sales and Returns fact tables to Product, Customer, Date, Region, and Channel dimensions with one-to-many relationships.\n\nThen I wrote DAX measures for Sales, Profit, Profit Margin, Units Sold, and YoY %, and designed an interactive dashboard with slicers for Segment, Country, Product, and Year, plus a KPI row, trend chart, map, and product table.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/079fbb8e-d4b7-4256-9cf1-67308a5edd3f.webp",
            ],
          },
          result: {
            description:
              "The dashboard gives decision-makers one trusted view of performance. Total sales reached $2.39M, up 45.6% year over year, with $766.8K in profit and a 32.1% margin. It answers the key questions directly: Beauty & Personal Care leads on margin (51.1%), Standard customers drive 75.9% of sales, and growth is consistent over time.",
            facts: [
              { label: "YoY sales growth", value: "+45.6%", desc: "($2.39M total)" },
              { label: "profit growth", value: "+22.7%", desc: "($766.8K profit)" },
              { label: "customer growth", value: "+42.1%", desc: "" },
              { label: "top product margin", value: "51.1%", desc: "(Beauty & Personal Care)" },
            ],
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/9de9efab-3dee-4f0f-8a60-7d89a5b8e86f.webp",
            ],
          },
        },
      },
      {
        slug: "project-3",
        featured: true,
        num: "03",
        tabOffset: "min(calc(42% - 72px), calc(100% - 340px))",
        tabShape: "middle",
        title: "Digital Marketing Performance Analytics Dashboard",
        description:
          "A 6-page Power BI report for GrowthEdge Digital that tracks ad spend, revenue, ROAS, leads, and budget across platforms, campaigns, and audiences, showing which channels pay off and where budget is being underused.",
        tags: ["Power BI", "Marketing Analytics", "DAX"],
        color: "#E94B53",
        darkText: false,
        demoUrl: "https://app.powerbi.com/view?r=eyJrIjoiZTNjZDFhZTktMWZkZS00OTYyLTg1NzAtZGNiNjJmMzRkYTE3IiwidCI6IjJiNWJiNzkyLTA3NDEtNDhiYy1hZDc2LWViYzJiNGViODIzYyIsImMiOjl9",
        repoUrl: "https://example.com/project-3-repo",
        heroImage:
          "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/ce9d9b7c-cb11-4037-8620-f9149fd078e9.webp",
        facts: [
          { label: "Role", value: "Data Analyst / Dashboard Developer" },
          { label: "Timeline", value: "3 weeks" },
          { label: "Teams", value: "Solo project" },
        ],
        story: {
          problem: {
            description:
              "GrowthEdge Digital runs paid campaigns for eight clients across Google Ads, Instagram, Facebook, TikTok, LinkedIn, and YouTube, but performance data was scattered by platform. Leadership couldn't easily see which channels returned revenue, whether budgets were being used well, or which audiences converted. Without one consistent view of spend, leads, conversions, and ROAS, optimization relied on guesswork.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/fa1c4783-d2cb-475f-abd3-45ca4e2bf8fc.webp",
            ],
          },
          solution: {
            description:
              "I modeled campaign, platform, client, audience, creative, and date data into a star schema, then wrote DAX measures for Ad Spend, Revenue, ROAS, CPL, CPA, CPC, CPM, CTR, Budget Utilisation, and YoY change.\nThe report has six pages: Overview, Campaigns, Leads & Conversions, Spend & Budget, Audience Insights, and Platform & Device. Shared slicers (date, client, platform, campaign, audience, device) and a consistent KPI card layout make drill-down simple.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/0a9feb11-da9a-4118-bc39-59591ff9ee55.webp",
            ],
          },
          result: {
            description:
              "The report gives one trusted view of campaign health. In 2025, PKR 20M in ad spend generated PKR 48M in revenue (2.39x ROAS). Leads rose 36.2% and conversions 36.1% year over year, while CPA fell 2.9%. Google Ads delivered the best return (3.78x), while TikTok (1.38x) and LinkedIn (1.51x) lagged. Only 66.8% of the PKR 30M budget was used, and gross profit after ads was negative in Q1 and Q4, pointing to clear optimization opportunities.",
            facts: [
              { label: "budget utilisation", value: "66.8%", desc: "" },
              { label: "best platform ROAS", value: "3.78x", desc: "(Google Ads)" },
              { label: "conversion growth YoY", value: "+36.1%", desc: "" },
              { label: "overall ROAS", value: "2.39x", desc: "(PKR 20M spend → PKR 48M revenue)" },
            ],
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/fa53985f-d81d-4b53-a26f-7f0ebd0387ce.webp",
            ],
          },
        },
      },
      {
        slug: "project-4",
        featured: true,
        num: "04",
        tabOffset: "min(calc(63% - 72px), calc(100% - 340px))",
        tabShape: "middle",
        title: "RetailIQ ML: End-to-End Retail Analytics App",
        description:
          "A Streamlit app on 805,549 cleaned Online Retail II transactions where every page runs on a trained ML model. Six models cover segmentation, churn (0.811 ROC-AUC), lifetime value, forecasting (17.4% MAPE), recommendations, and anomalies, plus an action engine that ranks outreach.",
        tags: ["Python", "Machine Learning", "Streamlit"],
        color: "#28BFC8",
        darkText: false,
        demoUrl: "https://onlineretailsalesdataanalysis.streamlit.app/",
        repoUrl: "https://github.com/WANIYAM/online_retail_sales_data_analysis.git",
        heroImage:
          "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/0d53765e-050b-42d9-aabf-dbd790fcd441.webp",
        facts: [{ label: "Role", value: "Data Scientist / App Developer" }],
        story: {
          problem: {
            description:
              'Most retail dashboards only report what happened, using fixed rules like "inactive for 90 days means churned." That doesn\'t show who is about to leave, which customers are worth keeping, or what demand will look like next month. I wanted a platform where every insight comes from a trained model and ends in a clear action, built on 805,549 cleaned transactions from the Online Retail II dataset.',
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/7b327f5d-c298-4b34-b064-8b6078bd48b4.webp",
            ],
          },
          solution: {
            description:
              "I cleaned the Online Retail II data to 805,549 valid rows and built a Streamlit app with six models: K-Means (k=4) on log-scaled RFM for segmentation, Random Forest for 90-day churn, Gradient Boosting for 90-day customer value, trend-plus-seasonality regression for demand forecasting, Apriori for recommendations, and Isolation Forest for declining products.\n\nChurn and CLV use a strict time-based split so models never see future data. Global filters retrain every model on the selected slice, and cached computation keeps responses under a second.",
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/3930bdd2-e3f8-400e-8c4e-3c8eefaf703d.webp",
            ],
          },
          result: {
            description:
              "The deployed app turns analysis into action. The churn model reached 0.811 ROC-AUC and 74.6% accuracy on a time-based split, and the demand forecast backtests at 17.4% MAPE with a 95% band. K-Means segmented 5.9K customers into four groups, Apriori mined 20K association rules, and Isolation Forest scored 3.7K products for decline. The Action Engine ranks outreach by churn probability × predicted value and exports to CSV.",
            facts: [
              { label: "association rules mined", value: "20K", desc: "for recommendations" },
              { label: "cleaned transactions", value: "805,549", desc: "6 ML models" },
              { label: "backtest MAPE", value: "17.4%", desc: "" },
              { label: "ROC-AUC churn prediction", value: "0.811", desc: "(time-based split)" },
            ],
            media: [
              "https://rblvogtumbtkkhpnanan.supabase.co/storage/v1/object/public/portfolio-media/721512ee-58e3-4de0-9a1f-4c828f44cc22/f381cfe3-0b2a-460b-97af-e83569efb19e/case_studies/adbdcb6e-9c41-4738-b6f9-d2d353904e84.webp",
            ],
          },
        },
      },
    ] as CaseStudy[],
  },
  contact: {
    label: "say hello!",
    title: "Let's Connect",
    description:
      "Have an opportunity, a project idea, or simply want to talk about data and technology? I'd love to hear from you. Let's connect and explore possibilities.",
    comment: {
      author: "Waniya Mustafa",
      avatar: "/placeholder-image.svg",
      note: "Always open to meaningful conversations, new opportunities, and ideas that turn data into impact.",
      reactions: 1,
    },
    bannerTagline: "Have something in mind?",
    banner: "CONNECT",
    email: "waniya.mustafa75@gmail.com",
    successTitle: "Message Received!",
    successBody:
      "Thank you for reaching out! I appreciate your message and will get back to you as soon as possible.",
  },
  links: {
    linkedin: "https://www.linkedin.com/in/waniyam/",
    email: "mailto:waniya.mustafa75@gmail.com",
  },
};