const translations = {
  en: {
    navAbout: "About", navExperience: "Experience", navSkills: "Skills", navJourney: "Cyber Journey", navProjects: "Projects", navLearning: "Learning", navContact: "Contact",
    heroEyebrow: "Personal Tech Corner / Digital CV",
    heroTitle: "IT Support · Production Systems · Cybersecurity Learner",
    heroText: "I work with real systems, real users and real incidents. I like computers, code, cloud, AI, networks and security — and I am building my path by learning how things actually work.",
    contactMe: "Contact me", downloadCv: "Open CV",
    profileHeading: "Snapshot", profileAge: "Born in 1994, based in Athens, Greece.", profileDegree: "BSc in Computer Science from Athens University of Economics and Business.", profileDirection: "Currently focused on IT operations, systems, Salesforce exposure and practical cybersecurity fundamentals.",
    aboutEyebrow: "Who I am", aboutTitle: "A personal corner for the things I build, study and explore.",
    aboutP1: "I am a tech person who likes understanding systems. I studied Computer Science because I genuinely liked computers, not because I had a perfectly mapped career plan. I started my Computer Science degree in 2013. The journey was not straightforward — I took time away from it, but eventually decided to return in 2021 with a different mindset and commit to finishing it properly. I graduated in September 2024.",
    aboutP2: "What interests me is the full picture: infrastructure, cloud, AI, code, databases, networks and security. Ethical hacking especially attracts me because it forces you to think deeper — how systems fail, how attackers reason, and how defenders can reduce risk.",
    aboutP3: "I am building my cybersecurity foundation through beginner labs, vulnerable VMs, reading, controlled experimentation and documentation.",
    experienceEyebrow: "Experience", experienceTitle: "Real-world IT exposure",
    metlenP: "Worked in a production IT environment supporting CRM-related systems, including Salesforce exposure. Handled incidents, user issues, ticketing workflows and troubleshooting for business-critical applications.",
    metlenL1: "Supported users and business teams when systems did not behave as expected.", metlenL2: "Worked with ticketing tools and collaborated with technical and non-technical stakeholders.", metlenL3: "Participated in UAT-style checks before changes moved from development to production.", metlenL4: "Gained practical exposure to how enterprise systems, processes and users depend on each other.",
    academyP: "A full-time paid training program before joining Metlen. The training covered Salesforce fundamentals, Apex, SOQL/SOSL, Java and CRM concepts. It was training, not a formal Salesforce certification.",
    skillsEyebrow: "Skills", skillsTitle: "Current technical ground",
    skillsSystems: "Troubleshooting, production support, user issues, ticketing workflows, Windows/Linux basics, logs and service awareness.",
    skillsSecurity: "Basic enumeration, Nmap, vulnerable VMs, lab writeups, IAM concepts, security mindset and controlled experimentation.",
    skillsDev: "Python, Java, SQL, HTML, CSS, JavaScript, basic OOP and small applications built mainly for learning and practice.",
    skillsCrm: "Salesforce exposure, CRM support, UAT checks, Apex/SOQL/SOSL training and understanding of business-driven systems.",
    skillsTools: "Linux CLI, VirtualBox, Git/GitHub, SMAX, ClickUp, VS Code, IntelliJ, basic network lab setup.",
    skillsHabits: "Incident thinking, asking questions, documenting findings, communicating technical issues in plain language.",
    journeyEyebrow: "Cybersecurity Journey", journeyTitle: "Building the cybersecurity foundation",
    journeyP: "Ethical hacking is one of the fields that genuinely pulls my attention. I am currently learning through labs, vulnerable machines and beginner CTF-style exercises. My focus is understanding recon, enumeration, misconfigurations and how attackers think.",
    projectsEyebrow: "Projects & practice", projectsTitle: "Work that shows how I learn",
    jangowP: "A beginner penetration testing lab where I practiced scanning, enumeration and documenting findings.",
    labP: "Local VirtualBox environments with attacker and vulnerable machines isolated for safe practice. Useful for learning networking, services, scanning and troubleshooting without touching real external systems.",
    appsP: "Small coding projects built for practice with Python, Java, C# and front-end basics.",
    siteP: "A personal digital CV built to give context beyond a traditional résumé.",
    learningEyebrow: "Education & Learning", learningTitle: "Formal background and continuous learning",
    bscP: "Athens University of Economics and Business. Started in 2013 and graduated in September 2024. Foundation in programming, databases, systems and computer science thinking.",
    peoplecertP: "Formal certification in advanced software development skills, focused on Java.",
    linkedinP: "Cybersecurity Foundations and ISC2 CC preparation courses completed through online learning platforms.",
    iamP: "Course completion around Authentication, Authorization and AWS Identity and Access Management concepts.",
    contactEyebrow: "Contact", contactTitle: "Open to conversations — technical, career-related, or completely random.",
    footerText: "Built honestly. Updated as I learn.", backTop: "Back to top ↑", projectGithubProfile: "GitHub profile →"
  },
  el: {
    navAbout: "Ποιος είμαι", navExperience: "Εμπειρία", navSkills: "Skills", navJourney: "Cyber Journey", navProjects: "Projects", navLearning: "Learning", navContact: "Επικοινωνία",
    heroEyebrow: "Προσωπική tech γωνιά / Digital CV",
    heroTitle: "IT Support · Production Systems · Cybersecurity Learner",
    heroText: "Δουλεύω με πραγματικά συστήματα, πραγματικούς χρήστες και πραγματικά incidents. Μου αρέσουν οι υπολογιστές, ο κώδικας, το cloud, το AI, τα networks και το security — και χτίζω την πορεία μου μαθαίνοντας πώς λειτουργούν τα πράγματα στην πράξη.",
    contactMe: "Επικοινωνία", downloadCv: "Άνοιγμα CV",
    profileHeading: "Snapshot", profileAge: "Γεννημένος το 1994, με βάση την Αθήνα.", profileDegree: "BSc in Computer Science από το Οικονομικό Πανεπιστήμιο Αθηνών.", profileDirection: "Αυτή την περίοδο εστιάζω σε IT operations, systems, Salesforce exposure και πρακτικά cybersecurity fundamentals.",
    aboutEyebrow: "Ποιος είμαι", aboutTitle: "Αυτά που χτίζω, μαθαίνω και εξερευνώ.",
    aboutP1: "Είμαι άνθρωπος της τεχνολογίας που του αρέσει να καταλαβαίνει συστήματα. Σπούδασα Πληροφορική γιατί όντως μου άρεσαν οι υπολογιστές, όχι επειδή είχα από την αρχή τέλειο career plan. Ξεκίνησα το BSc in Computer Science το 2013. Η διαδρομή δεν ήταν ευθεία — πήρα απόσταση για ένα διάστημα, αλλά το 2021 αποφάσισα να επιστρέψω με διαφορετικό mindset και να το τελειώσω σωστά. Αποφοίτησα τον Σεπτέμβριο του 2024.",
    aboutP2: "Με ενδιαφέρει η συνολική εικόνα: infrastructure, cloud, AI, code, databases, networks και security. Το ethical hacking με τραβάει ιδιαίτερα γιατί σε αναγκάζει να σκεφτείς πιο βαθιά — πώς αποτυγχάνουν τα συστήματα, πώς σκέφτονται οι attackers και πώς οι defenders μειώνουν το ρίσκο.",
    aboutP3: "Χτίζω τη βάση μου στο cybersecurity μέσα από beginner labs, vulnerable VMs, διάβασμα, controlled experimentation και documentation.",
    experienceEyebrow: "Εμπειρία", experienceTitle: "Πραγματική έκθεση σε IT περιβάλλον",
    metlenP: "Εργάστηκα σε production IT environment υποστηρίζοντας CRM-related systems, με Salesforce exposure. Χειρίστηκα incidents, user issues, ticketing workflows και troubleshooting για business-critical applications.",
    metlenL1: "Υποστήριξη χρηστών και business teams όταν τα συστήματα δεν λειτουργούσαν όπως αναμενόταν.", metlenL2: "Χρήση ticketing tools και συνεργασία με technical και non-technical stakeholders.", metlenL3: "Συμμετοχή σε UAT-style checks πριν περάσουν αλλαγές από development σε production.", metlenL4: "Πρακτική εικόνα για το πώς enterprise systems, processes και users εξαρτώνται μεταξύ τους.",
    academyP: "Full-time paid training program πριν την ένταξη στη Metlen. Η εκπαίδευση κάλυψε Salesforce fundamentals, Apex, SOQL/SOSL, Java και CRM concepts.",
    skillsEyebrow: "Skills", skillsTitle: "Τι ικανότητες έχω μέχρι τώρα",
    skillsSystems: "Troubleshooting, production support, user issues, ticketing workflows, Windows/Linux basics, logs και service awareness.",
    skillsSecurity: "Basic enumeration, Nmap, vulnerable VMs, lab writeups, IAM concepts, security mindset και controlled experimentation.",
    skillsDev: "Python, Java, SQL, HTML, CSS, JavaScript, basic OOP και μικρές εφαρμογές κυρίως για learning και practice.",
    skillsCrm: "Salesforce exposure, CRM support, UAT checks, Apex/SOQL/SOSL training και κατανόηση business-driven systems.",
    skillsTools: "Linux CLI, VirtualBox, Git/GitHub, SMAX, ClickUp, VS Code, IntelliJ, basic network lab setup.",
    skillsHabits: "Incident thinking, ερωτήσεις όταν κάτι δεν είναι ξεκάθαρο, documenting findings, και εξήγηση τεχνικών θεμάτων με απλή γλώσσα.",
    journeyEyebrow: "Cybersecurity Journey", journeyTitle: "Χτίζω τη βάση στο cybersecurity",
    journeyP: "Το ethical hacking είναι από τα πεδία που πραγματικά τραβάνε την προσοχή μου. Αυτή την περίοδο μαθαίνω μέσα από labs, vulnerable machines και beginner CTF-style exercises. Με ενδιαφέρει να καταλάβω recon, enumeration, misconfigurations και το πώς σκέφτονται οι attackers.",
    projectsEyebrow: "Projects & practice", projectsTitle: "Δουλειά που δείχνει πώς μαθαίνω",
    jangowP: "Beginner penetration testing lab όπου έκανα practice σε scanning, enumeration και documenting findings.",
    labP: "Local VirtualBox environments με attacker και vulnerable machines απομονωμένα για ασφαλές practice. Χρήσιμο για networking, services, scanning και troubleshooting χωρίς επαφή με πραγματικά εξωτερικά συστήματα.",
    appsP: "Μικρά coding projects για practice με Python, Java, C# και front-end basics.",
    siteP: "Προσωπικό digital CV που δίνει αυτά που δεν μπορεί ένα παραδοσιακό résumé.",
    learningEyebrow: "Education & Learning", learningTitle: "Formal background και continuous learning",
    bscP: "Οικονομικό Πανεπιστήμιο Αθηνών. Ξεκίνησα το 2013 και αποφοίτησα τον Σεπτέμβριο του 2024. Βάση σε programming, databases, systems και computer science thinking.",
    peoplecertP: "Formal certification σε advanced software development skills, με έμφαση στη Java.",
    linkedinP: "Cybersecurity Foundations και ISC2 CC preparation courses μέσα από online learning platforms.",
    iamP: "Course completion γύρω από Authentication, Authorization και AWS Identity and Access Management concepts.",
    contactEyebrow: "Επικοινωνία", contactTitle: "Ανοιχτός σε συζητήσεις — τεχνικές, επαγγελματικές ή και τελείως random.",
    footerText: "Built with modern tools, refined through iteration — and a lot of curiosity.", backTop: "Πίσω στην αρχή ↑", projectGithubProfile: "GitHub profile →"
  }
};

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('[data-nav-links]');
const languageToggle = document.querySelector('[data-language-toggle]');

navToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks?.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    navLinks.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }
});

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  if (languageToggle) languageToggle.textContent = language === 'en' ? 'EL' : 'EN';
  localStorage.setItem('preferredLanguage', language);
}

languageToggle?.addEventListener('click', () => {
  const current = localStorage.getItem('preferredLanguage') || 'en';
  setLanguage(current === 'en' ? 'el' : 'en');
});

const backToTopButton = document.querySelector('[data-back-to-top]');

window.addEventListener('scroll', () => {
  backToTopButton?.classList.toggle('visible', window.scrollY > 420);
}, { passive: true });

backToTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

setLanguage(localStorage.getItem('preferredLanguage') || 'en');
