import React from 'react';

// 1. IMPORT THE IMAGE:
// Assuming App.jsx and Abhiskek_Patil2.jpg are in the same folder (src), 
// App.jsx - Single-file React + Tailwind portfolio component
// This component is enhanced with more detailed projects, better skill grouping, 
// and a visual placeholder in the hero section.

export default function App() {
  // --- Data Definition ---
  const highlights = [
    {
      label: 'Years of Experience',
      value: '3+',
      detail: 'Software engineering & AI/ML delivery',
    },
    {
      label: 'End-to-End Projects',
      value: '10+',
      detail: 'From idea to deployment',
    },
    {
      label: 'Model Accuracy',
      value: '95%',
      detail: 'Satellite image classifier',
    },
    {
      label: 'Cloud Deployments',
      value: '5+',
      detail: 'Azure & containerized services',
    },
  ];

  const focusAreas = [
    'Full-stack product development',
    'Production-ready ML pipelines',
    'Data-driven UX improvements',
  ];

  const differentiators = [
    {
      title: 'Product-minded engineering',
      desc: 'I translate user needs into scalable systems, balancing velocity with long-term maintainability.',
    },
    {
      title: 'AI + software systems',
      desc: 'Experience building ML workflows and integrating them into reliable, observable applications.',
    },
    {
      title: 'Ownership & collaboration',
      desc: 'Comfortable leading initiatives, aligning stakeholders, and shipping measurable outcomes.',
    },
  ];

  const projects = [
    {
      title: 'AI-Based Software Defect Prediction:',
      desc: 'This project develops a machine learning–based software defect prediction system using three real-world datasets (ANT-1.7, Camel-1.0, and GitHub Pull Requests). It applies multiple classifiers—including Random Forest, XGBoost, Logistic Regression, and Naïve Bayes—to identify defective software modules based on code metrics and process features. The work includes comprehensive data preprocessing, visualization, model training, hyperparameter tuning, and evaluation using ROC curves, confusion matrices, feature importance analysis, and cost-benefit assessment. The results show that ensemble models perform best on balanced data, while extreme class imbalance requires specialized handling. The study provides actionable insights for deploying defect prediction models in real development environments.',
      link: 'https://github.com/Abhipatilap09/AI-Based-Software-Defect-Detection', 
      repo: 'https://github.com/Abhipatilap09/AI-Based-Software-Defect-Detection',
      tags: ['Python', 'pandas', 'numpy', 'matplotlib', 'seaborn','scikit-learn', 'imbalanced-learn (SMOTE)', 'XGBoost'],

    },
    {
      title: 'My Portfolio',
      desc: 'This repository contains the source code for my professional portfolio website, which showcases my projects, skills, and experience.The site is built with modern web technologies for a fast, responsive, and engaging user experience.',
      link: 'https://my-portfolio-34hw.onrender.com/', 
      repo: 'https://github.com/Abhipatilap09/my-portfolio',
      tags: ['React.js', 'CSS & PostCSS', 'Tailwind CSS', 'Vite', 'Node.js & npm', 'ESLint'],
    },
    {
      title: 'Deep Learning Satellite Classifier',
      desc: 'Developed a Convolutional Neural Network (CNN) using PyTorch for classifying high-resolution satellite imagery, achieving 95% accuracy. The model was optimized for inference speed and integrated into a cloud environment for batch processing.',
      link: '#', 
      repo: 'https://github.com/Abhipatilap09/satellite-classifier-repo',
      tags: ['PyTorch', 'Python', 'CNN', 'Cloud Deployment'],
    },
    {
      title: 'Breast Cancer Classification (kNN Model)',
      desc: 'This repository contains the Jupyter Notebook (Project3_BreastCancer(new).ipynb) for the Breast Cancer Classification project. It implements a k-Nearest Neighbors (kNN) classifier to predict the diagnosis (Malignant or Benign) and uses GridSearchCV to optimize the models performance.',
      link: 'https://github.com/Abhipatilap09/kNN-model', 
      repo: 'https://github.com/Abhipatilap09/kNN-model',
      tags: ['Python', 'Libaries: pandas, numpy, scikit-learn (sklearn), matplotlib, seaborn'],
    },
    {
      title: 'K-means-cluster-Analysis(Iris Dataset Cluster Analysis)',
      desc: 'This project focuses on applying unsupervised machine learning techniques to the classic Iris Flower Dataset. The core objective is to perform a comparative cluster analysis using two fundamental algorithms: K-Means Clustering and Hierarchical Clustering.The analysis is conducted entirely within a Jupyter Notebook (Project2_Cluster_Analysis(code).ipynb), demonstrating the full workflow from data preparation and standardization to model training, evaluation (Elbow Method), and visualization (Scatter Plots and Dendrograms).',
      link: 'https://github.com/Abhipatilap09/K-means-cluster-Analysis', 
      repo: 'https://github.com/Abhipatilap09/K-means-cluster-Analysis',
      tags: ['Python', 'Libaries: pandas, scikit-learn (sklearn), matplotlib, seaborn, scipy '],
    },
    {
      title: 'Weather App (Full-Stack)',
      desc: 'Full-stack weather application with a modern React frontend and a deployed Node.js/Express backend. It features real-time weather data retrieval and efficient caching mechanisms for high availability.',
      link: 'https://weather-app-abhishekpatil09.onrender.com/',
      repo: 'https://github.com/Abhipatilap09/weather-app-abhishekpatil09',
      tags: ['React', 'Node.js', 'API Integration', 'Full-Stack'],
    },
  ];

  // --- Utility Functions ---
  function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = encodeURIComponent(form.name.value || '');
    const email = encodeURIComponent(form.email.value || '');
    const message = encodeURIComponent(form.message.value || '');
    const subject = encodeURIComponent('Portfolio Contact from ' + (form.name.value || 'Website Visitor'));

    // Using a mailto fallback. Replace with Formspree/Netlify/Your API for production.
    const mailto = `mailto:abhipatil3515@gmail.com?subject=${subject}&body=${message}%0D%0A%0D%0AFrom:%20${name}%20<${email}>`;
    window.location.href = mailto;
  }

  // --- Component JSX ---
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      
      {/* Header & Navigation */}
      <header className="bg-white sticky top-0 z-10 shadow-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-teal-600">Abhishek Patil</h1>
            <p className="text-sm text-gray-600">Software Engineer | UTSA Masters in Computer Science | AI & ML Enthusiast</p>
          </div>
          <nav className="space-x-4 text-sm hidden md:flex items-center">
            <a href="#about" className="hover:text-teal-600 transition duration-150">About</a>
            <a href="#projects" className="hover:text-teal-600 transition duration-150">Projects</a>
            <a href="#skills" className="hover:text-teal-600 transition duration-150">Skills</a>
            <a href="#achievements" className="hover:text-teal-600 transition duration-150">Achievements</a>
            {/* Added GitHub to main nav */}
            <a href="https://github.com/Abhipatilap09" target="_blank" rel="noreferrer" className="hover:text-teal-600 transition duration-150">GitHub</a>
            <a href="#contact" className="bg-teal-600 px-4 py-2 rounded-lg text-white font-medium hover:bg-teal-700 transition duration-150">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 grid gap-20">
        
        {/* Hero Section (About) - Section 2 now contains the image/visual hook */}
        <section id="about" className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Intro Text and Links */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-teal-500"></span>
              Open to full-time software engineering roles
            </div>
            <h2 className="text-5xl font-extrabold mb-4 mt-4 leading-tight text-gray-800">Building reliable software and intelligent systems.</h2>
            <p className="text-lg text-gray-700 mb-8">I am a Master's student in Computer Science at UTSA, building upon 3+ years of corporate experience in software development. My expertise lies at the intersection of full-stack development and advanced AI/ML solutions, allowing me to build robust, end-to-end applications. I am driven by a passion for creating innovative, AI-driven technologies that push past traditional boundaries.</p>
            <ul className="mb-8 space-y-3 text-sm text-gray-700">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-teal-500"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <a href="Abhishek_Patil_Resume_New (3).pdf" download className="px-6 py-3 border border-gray-300 rounded-lg text-teal-600 font-medium hover:bg-teal-50 transition duration-150">Download Resume</a>
              <a href="https://github.com/Abhipatilap09" target="_blank" rel="noreferrer" className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition duration-150">GitHub Profile</a>
              <a href="https://www.linkedin.com/in/abhishek-patil-21b602216/" target="_blank" rel="noreferrer" className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition duration-150">LinkedIn</a>
            </div>
          </div>

          {/* Right Column: Visual Element */}
          <div className="flex justify-center md:justify-end">
            <img 
              src="/Abhishek_Patil2.jpg"
              alt="Abhishek Patil Professional Headshot"
              className="w-72 h-72 rounded-full shadow-xl border-4 border-teal-400 transform hover:scale-105 transition duration-300
             object-cover object-top" // <-- ADD object-top (or object-[percentage])
             onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/300x300/e0f2f7/066d77?text=Error" }} 
            />
          </div>
        </section>

        {/* Highlights */}
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-md">
              <p className="text-3xl font-bold text-teal-600">{item.value}</p>
              <p className="mt-2 text-sm font-semibold text-gray-800">{item.label}</p>
              <p className="mt-2 text-xs text-gray-600">{item.detail}</p>
            </div>
          ))}
        </section>

        {/* Projects Showcase */}
        <section id="projects" className="pt-8">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Featured Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((p) => (
              <article key={p.title} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100">
                <h4 className="text-xl font-semibold mb-3 text-gray-800">{p.title}</h4>
                <p className="text-gray-700 mb-4">{p.desc}</p>
                
                {/* Project Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map(tag => (
                        <span key={tag} className="text-xs font-medium text-teal-800 bg-teal-100 px-3 py-1 rounded-full shadow-inner">{tag}</span>
                    ))}
                </div>

                <div className="flex gap-4">
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-sm px-4 py-2 border border-teal-400 text-teal-600 rounded-lg hover:bg-teal-50 font-medium">Live Demo</a>}
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="text-sm px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium">Source Code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="pt-8">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Technical Proficiencies</h3>
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Category 1: Frontend & Languages */}
              <div>
                <h5 className="text-lg font-bold mb-3 text-teal-700 border-b pb-1">Frontend & Languages</h5>
                <p className="text-sm text-gray-700 leading-relaxed">
                  React, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind.
                  <br />
                  C++, Python, Java, SQL.
                </p>
              </div>

              {/* Category 2: Backend & Databases */}
              <div>
                <h5 className="text-lg font-bold mb-3 text-teal-700 border-b pb-1">Backend & Databases</h5>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Node.js, Express, REST APIs, Microservices, Multithreading, SQL, MongoDB.
                </p>
              </div>

              {/* Category 3: DevOps & Cloud */}
              <div>
                <h5 className="text-lg font-bold mb-3 text-teal-700 border-b pb-1">DevOps & Cloud</h5>
                <p className="text-sm text-gray-700 leading-relaxed">
                  <span className="font-semibold text-gray-800">Azure</span> (Functions, DevOps), <span className="font-semibold text-gray-800">Docker</span>, <span className="font-semibold text-gray-800">Kubernetes</span>, Jenkins, GitHub Actions, CI/CD Pipelines.
                </p>
              </div>

              {/* Category 4: Data Science & AI/ML */}
              <div className="lg:col-span-2">
                <h5 className="text-lg font-bold mb-3 text-teal-700 border-b pb-1">Data Science & AI/ML</h5>
                <p className="text-sm text-gray-700 leading-relaxed">
                  TensorFlow, PyTorch, Scikit-learn, Pandas, NumPy, Data Visualization, Power BI, Statistical Modeling.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Differentiators */}
        <section className="pt-4">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Why Work With Me</h3>
          <div className="grid gap-6 md:grid-cols-3">
            {differentiators.map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                <h4 className="text-lg font-semibold text-gray-800">{item.title}</h4>
                <p className="mt-3 text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements" className="pt-8">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Achievements & Certificates</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Generative AI: The Evolution of Thoughtful Online Search</p>
                <p className="text-sm text-gray-500 mt-1">LinkedIN learning | Skills - Generative AI,Artificial Intelligence for Business,Search Engine Technology,Artificial Intelligence (AI)</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Learning Microsoft 365 Copilot for Work | Issued Jun 2025</p>
                <p className="text-sm text-gray-500 mt-1">LinkedIN learning | Skills: Microsoft Copilot · Office 365</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Streamlining Your Work with Microsoft Copilot | Issued Jun 2025</p>
                <p className="text-sm text-gray-500 mt-1">LinkedIN learning | Skills: AI Productivity · Microsoft Copilot</p>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Introduction to Generative AI | Issued Dec 2024</p>
                <p className="text-sm text-gray-500 mt-1">Google | Credential ID 13102783</p>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Introduction to Responsible AI | Issued Dec 2024</p>
                <p className="text-sm text-gray-500 mt-1">Google | Credential ID 13104039</p>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Introduction to Large Language Models | Issued Dec 2024</p>
                <p className="text-sm text-gray-500 mt-1">Google | Credential ID 13104390</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Outstanding Contributor Award</p>
                <p className="text-sm text-gray-500 mt-1">Previous Employer, 2022</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Learning Python| Issued Aug 2021</p>
                <p className="text-sm text-gray-500 mt-1">LinkedIN learning | Skills: Python</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Java Full stack developer Course Certification| Aug 2021 to May 2022</p>
                <p className="text-sm text-gray-500 mt-1">Seed Infotech | Skills: C, SQL, Responsive Web Designing, Core Java, WCD, Spring and Hibernate, Angular JS </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <p className="font-semibold text-gray-800">Specialization in Deep Learning</p>
                <p className="text-sm text-gray-500 mt-1">Coursera / DeepLearning.AI</p>
            </div>
          </div>
        </section>

        {/* Blog placeholder */}
      <section id="blog" className="pt-8">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Blog / Technical Insights</h3>
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
           

        {/* PROPOSAL TITLE & METADATA */}
        <div className="text-center mb-10">
            <p> Stay Tunned </p>
        </div>


        {/* FINAL LINK (Preserving the original footer element) */}
        <a href="#" className="mt-8 inline-block text-sm text-teal-600 hover:underline">Link to Medium / Hashnode</a>   
        </div>
      </section>

        {/* Contact */}
        <section id="contact" className="pt-8">
          <h3 className="text-3xl font-bold mb-8 text-teal-600">Get In Touch</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <form onSubmit={handleContactSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h4 className="text-xl font-semibold mb-4 text-gray-800">Send Me a Message</h4>
              <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-700">Name</label>
              <input id="name" name="name" className="w-full border p-3 rounded-lg mb-4 focus:ring-teal-500 focus:border-teal-500" placeholder="Your name" required />

              <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-700">Email</label>
              <input id="email" name="email" type="email" className="w-full border p-3 rounded-lg mb-4 focus:ring-teal-500 focus:border-teal-500" placeholder="you@example.com" required />

              <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" name="message" rows="5" className="w-full border p-3 rounded-lg mb-6 focus:ring-teal-500 focus:border-teal-500" placeholder="Hi Abhishek — I want to talk about..." required />

              <button type="submit" className="w-full px-6 py-3 rounded-lg bg-teal-600 text-white font-semibold hover:bg-teal-700 transition duration-150 shadow-md">Send Email</button>
            </form>

            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-center items-center text-center">
              <h4 className="text-xl font-semibold mb-4 text-gray-800">Connect Directly</h4>
              <p className="text-base text-gray-700 mb-6">I'm actively looking for full-time opportunities in Software Engineering and ML/AI.</p>
              
              <div className="space-y-3 w-full max-w-sm">
                <a href="mailto:abhipatil3515@gmail.com" className="flex items-center justify-center p-3 border rounded-lg hover:bg-teal-50 transition duration-150">
                    <span className="font-medium text-teal-600">abhipatil3515@gmail.com</span>
                </a>
                <a href="https://www.linkedin.com/in/abhishek-patil-21b602216/" target="_blank" rel="noreferrer" className="flex items-center justify-center p-3 border rounded-lg hover:bg-teal-50 transition duration-150">
                    <span className="font-medium">LinkedIn Profile</span>
                </a>
                <a href="https://github.com/Abhipatilap09" target="_blank" rel="noreferrer" className="flex items-center justify-center p-3 border rounded-lg hover:bg-teal-50 transition duration-150">
                    <span className="font-medium">GitHub: @Abhipatilap09</span>
                </a>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="container mx-auto px-6 py-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} Abhishek Patil — Built with React & Tailwind</div>
      </footer>
    </div>
  );
}
