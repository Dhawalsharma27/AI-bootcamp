document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initAcademicsTabs();
  initCourseSearch();
  initScholarshipCalculator();
  initChatbot();
  initSyllabusModal();
  initVirtualTour();
  initFAQs();
  initMultiStepForm();
});

/* 1. Theme Toggle System */
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  if (!themeToggleBtn) return;

  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

/* 2. Mobile Menu Navigation */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

/* 3. Academics Tab Switcher (Homepage preview) */
function initAcademicsTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      const contents = document.querySelectorAll('.tab-content');
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

/* 4. Course search and Category filters (academics.html) */
function initCourseSearch() {
  const searchInput = document.getElementById('courseSearch');
  const filterSelect = document.getElementById('schoolFilter');
  const courseCards = document.querySelectorAll('#coursesGrid .course-card');

  if (!courseCards.length) return;

  const filterCourses = () => {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filter = filterSelect ? filterSelect.value : 'all';

    courseCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      const school = card.getAttribute('data-school');

      const matchesSearch = title.includes(query) || desc.includes(query);
      const matchesFilter = filter === 'all' || school === filter;

      if (matchesSearch && matchesFilter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  };

  if (searchInput) searchInput.addEventListener('input', filterCourses);
  if (filterSelect) filterSelect.addEventListener('change', filterCourses);
}

/* 5. Scholarship & Tuition Fee Calculator */
function initScholarshipCalculator() {
  const calcBtn = document.getElementById('btnCalculate');
  if (!calcBtn) return;

  const courseSelect = document.getElementById('calcCourse');
  const scoreInput = document.getElementById('boardScore');
  const rankInput = document.getElementById('jeeRank');
  const resultsDiv = document.getElementById('calcResults');

  const baseFeeSpan = document.getElementById('resBaseFee');
  const scholPercentSpan = document.getElementById('resScholarshipPercent');
  const deductSpan = document.getElementById('resDeduction');
  const netFeeSpan = document.getElementById('resNetFee');

  if (courseSelect) {
    courseSelect.addEventListener('change', () => {
      const jeeGroup = document.getElementById('jeeGroup');
      if (courseSelect.value.startsWith('btech')) {
        jeeGroup.style.display = 'block';
      } else {
        jeeGroup.style.display = 'none';
        if (rankInput) rankInput.value = '';
      }
    });
  }

  calcBtn.addEventListener('click', () => {
    if (courseSelect.value === 'none') {
      alert('Please select a course to evaluate fees.');
      return;
    }

    const selectedOption = courseSelect.options[courseSelect.selectedIndex];
    const baseFee = parseFloat(selectedOption.getAttribute('data-fee'));
    const boardScore = parseFloat(scoreInput.value) || 0;
    const entranceRank = parseFloat(rankInput.value) || 0;

    if (boardScore < 50 || boardScore > 100) {
      alert('Please enter a valid 12th board score between 50% and 100%');
      return;
    }

    let scholarshipPercent = 0;
    if (boardScore >= 95) {
      scholarshipPercent = 100;
    } else if (boardScore >= 90) {
      scholarshipPercent = 50;
    } else if (boardScore >= 80) {
      scholarshipPercent = 25;
    } else if (boardScore >= 70) {
      scholarshipPercent = 10;
    }

    if (courseSelect.value.startsWith('btech') && entranceRank > 0 && entranceRank < 15000) {
      scholarshipPercent = Math.min(100, scholarshipPercent + 15);
    }

    const deduction = (baseFee * scholarshipPercent) / 100;
    const netFee = baseFee - deduction;

    const formatCurrency = (val) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(val);
    };

    baseFeeSpan.textContent = formatCurrency(baseFee);
    scholPercentSpan.textContent = `${scholarshipPercent}%`;
    deductSpan.textContent = `-${formatCurrency(deduction)}`;
    netFeeSpan.textContent = formatCurrency(netFee);

    resultsDiv.classList.add('active');
  });
}

/* 6. Chatbot Widget Interactive Flow */
function initChatbot() {
  const botBtn = document.getElementById('chatbotBtn');
  const botPanel = document.getElementById('chatbotPanel');
  const botClose = document.getElementById('chatbotClose');
  const botBody = document.getElementById('chatbotBody');
  const optionBtns = document.querySelectorAll('.chat-option-btn');

  if (!botBtn || !botPanel) return;

  botBtn.addEventListener('click', () => {
    botPanel.classList.toggle('active');
  });

  if (botClose) {
    botClose.addEventListener('click', () => {
      botPanel.classList.remove('active');
    });
  }

  const answers = {
    courses: "We offer B.Tech in CSE, Mechanical, Electrical, Civil; MBA in Business Analytics, Finance, HR; B.Pharm & D.Pharm courses. All programs are accredited and industry-aligned. Explore our Academics page for detailed curriculum directories.",
    placements: "Rungta has a top placement record: highest package of ₹48 LPA (Amazon) and over 15,000+ total placements. Over 300 recruiters visit annually (TCS, Capgemini, Amazon, Cognizant, etc.). Learn more on the Placements page.",
    scholarship: "We support merit. Board score scholarships range from 10% (for 70%+ score) up to a full 100% Tuition Waiver (for 95%+ score). Use the Calculator widget in our Admissions hub to check your nets.",
    hostels: "Separate secure hosteling blocks exist for Boys and Girls. Features: Air-conditioned/air-cooled rooms, high-speed Wi-Fi, modern kitchens, gymnasiums, and round-the-clock emergency support."
  };

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-topic');
      const questionText = btn.textContent;

      appendMessage(questionText, 'user');
      botBody.scrollTop = botBody.scrollHeight;

      const typingBubble = document.createElement('div');
      typingBubble.className = 'chat-bubble bot typing';
      typingBubble.textContent = 'Typing...';
      botBody.appendChild(typingBubble);
      botBody.scrollTop = botBody.scrollHeight;

      setTimeout(() => {
        typingBubble.remove();
        appendMessage(answers[topic], 'bot');
        botBody.scrollTop = botBody.scrollHeight;
      }, 800);
    });
  });

  function appendMessage(text, sender) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    botBody.appendChild(bubble);
  }
}

/* 7. Curriculum Syllabus Modal Logic */
function initSyllabusModal() {
  const modal = document.getElementById('syllabusModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const modalTitle = document.getElementById('modalCourseTitle');
  const modalBody = document.getElementById('modalSyllabusBody');

  if (!modal || !modalBody) return;

  const syllabusData = {
    btech_cse: {
      title: "B.Tech - Computer Science & Engineering",
      sems: [
        { sem: "Semester 1 & 2 (Foundation)", subjects: ["Engineering Mathematics I & II", "Programming in C/C++", "Applied Physics & Chemistry", "Basic Electronics", "Computer Workshop"] },
        { sem: "Semester 3 & 4 (Core)", subjects: ["Data Structures & Algorithms", "Object Oriented Design", "Discrete Mathematics", "Database Management Systems", "Computer Architecture"] },
        { sem: "Semester 5 & 6 (Advanced)", subjects: ["Artificial Intelligence & ML", "Operating Systems", "Web Technology & Full Stack", "Software Engineering", "Compiler Design"] },
        { sem: "Semester 7 & 8 (Applied & Projects)", subjects: ["Cloud Computing paradigms", "Cyber Security & Cryptography", "Major Capstone Project", "Industrial Internship"] }
      ]
    },
    btech_mech: {
      title: "B.Tech - Mechanical Engineering",
      sems: [
        { sem: "Semester 1 & 2 (Foundation)", subjects: ["Engineering Mathematics", "Engineering Graphics & Drawing", "Applied Mechanics", "Workshop Practice", "Basic Electrical Eng."] },
        { sem: "Semester 3 & 4 (Core)", subjects: ["Thermodynamics", "Strength of Materials", "Kinematics of Machinery", "Manufacturing Technology", "Fluid Mechanics"] },
        { sem: "Semester 5 & 6 (Advanced)", subjects: ["Heat & Mass Transfer", "Design of Machine Elements", "Control Systems", "CAD/CAM & CNC Machining", "Industrial Automation"] },
        { sem: "Semester 7 & 8 (Applied)", subjects: ["Power Plant Engineering", "Refrigeration & AC", "Operations Research", "Project Design Thesis"] }
      ]
    },
    btech_eee: {
      title: "B.Tech - Electrical Engineering",
      sems: [
        { sem: "Semester 1 & 2 (Foundation)", subjects: ["Engineering Mathematics", "Basic Electronics", "Programming Fundamentals", "Applied Physics", "Chemistry Lab"] },
        { sem: "Semester 3 & 4 (Core)", subjects: ["Network Analysis & Synthesis", "Electrical Machines I & II", "Electromagnetic Fields", "Analog & Digital Electronics", "Signals & Systems"] },
        { sem: "Semester 5 & 6 (Advanced)", subjects: ["Power Systems I & II", "Control Systems Engineering", "Microprocessors & Embedded Systems", "Renewable Energy sources"] },
        { sem: "Semester 7 & 8 (Applied)", subjects: ["Power System Protection", "Smart Grid Technology", "Electric Vehicles Design", "Industrial Internship"] }
      ]
    },
    btech_civil: {
      title: "B.Tech - Civil Engineering",
      sems: [
        { sem: "Semester 1 & 2 (Foundation)", subjects: ["Engineering Mechanics", "Mathematics & Physics", "Engineering Drawing", "Basic Computing"] },
        { sem: "Semester 3 & 4 (Core)", subjects: ["Fluid Mechanics", "Surveying I & II", "Strength of Materials", "Structural Analysis", "Building Construction Tech"] },
        { sem: "Semester 5 & 6 (Advanced)", subjects: ["Design of Concrete Structures", "Geotechnical Engineering", "Transportation Engineering", "Water Resources Management"] },
        { sem: "Semester 7 & 8 (Applied)", subjects: ["Design of Steel Structures", "Construction Estimating & Management", "Environmental Engineering", "Major Project"] }
      ]
    },
    mba_analytics: {
      title: "MBA - Business Analytics",
      sems: [
        { sem: "Semester 1", subjects: ["Organizational Behavior", "Managerial Economics", "Financial Accounting", "Quantitative Techniques", "Business Communication"] },
        { sem: "Semester 2", subjects: ["Marketing Management", "Human Resource Strategy", "Corporate Finance", "Operations Research", "MIS Systems"] },
        { sem: "Semester 3", subjects: ["Data Mining & Warehousing", "Predictive Modeling using R/Python", "Visualizations (Tableau/BI)", "Supply Chain Analytics"] },
        { sem: "Semester 4", subjects: ["Web & Social Media Analytics", "Strategic Analytics Case Studies", "Industry Internship Portfolio", "Final Viva & Dissertation"] }
      ]
    },
    mba_finance: {
      title: "MBA - Finance & HR Management",
      sems: [
        { sem: "Semester 1", subjects: ["Principles of Management", "Marketing Principles", "Accounting for Managers", "Business Law"] },
        { sem: "Semester 2", subjects: ["Financial Management", "Human Resource Management", "Research Methodology", "Economic Environment"] },
        { sem: "Semester 3", subjects: ["Security Analysis & Portfolio", "Industrial Relations & Labor Laws", "International Finance", "Training & Development"] },
        { sem: "Semester 4", subjects: ["Strategic Management", "Taxation & Audit Systems", "Corporate Governance", "Final Projects"] }
      ]
    },
    bba_global: {
      title: "BBA - Global Management",
      sems: [
        { sem: "Semester 1 & 2", subjects: ["Principles of Management", "Business Mathematics", "Microeconomics", "Financial Accounting", "Marketing Basics"] },
        { sem: "Semester 3 & 4", subjects: ["Organizational Behavior", "Macroeconomics", "Corporate Laws", "Human Resource Principles", "E-Commerce"] },
        { sem: "Semester 5 & 6", subjects: ["International Business", "Strategic Management", "Consumer Behavior", "Entrepreneurship Projects", "Export-Import Docs"] }
      ]
    },
    bpharm: {
      title: "Bachelor of Pharmacy (B.Pharm)",
      sems: [
        { sem: "Year 1 & 2 (Core Science)", subjects: ["Human Anatomy & Physiology I & II", "Pharmaceutical Analysis", "Inorganic Chemistry", "Organic Chemistry", "Pharmacognosy"] },
        { sem: "Year 3 & 4 (Specialized)", subjects: ["Medicinal Chemistry", "Pharmacology", "Industrial Pharmacy", "Pharmaceutical Jurisprudence", "Clinical Pharmacy & Practice"] }
      ]
    },
    dpharm: {
      title: "Diploma in Pharmacy (D.Pharm)",
      sems: [
        { sem: "Year 1", subjects: ["Pharmaceutics I", "Pharmaceutical Chemistry I", "Pharmacognosy", "Biochemistry & Clinical Pathology", "Human Anatomy"] },
        { sem: "Year 2", subjects: ["Pharmaceutics II", "Pharmaceutical Chemistry II", "Pharmacology & Toxicology", "Pharmaceutical Jurisprudence", "Drug Store Business"] }
      ]
    }
  };

  const setupTriggers = () => {
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
      const footer = card.querySelector('.course-footer');
      if (!footer) return;

      let triggerLink = footer.querySelector('.course-link') || footer.querySelector('.view-syllabus-btn');
      
      const titleText = card.querySelector('h3').textContent.toLowerCase();
      let courseKey = '';

      if (titleText.includes('computer science') || titleText.includes('cse')) {
        courseKey = 'btech_cse';
      } else if (titleText.includes('mechanical')) {
        courseKey = 'btech_mech';
      } else if (titleText.includes('electrical')) {
        courseKey = 'btech_eee';
      } else if (titleText.includes('civil')) {
        courseKey = 'btech_civil';
      } else if (titleText.includes('business analytics')) {
        courseKey = 'mba_analytics';
      } else if (titleText.includes('finance') || titleText.includes('hr')) {
        courseKey = 'mba_finance';
      } else if (titleText.includes('global management') || titleText.includes('bba')) {
        courseKey = 'bba_global';
      } else if (titleText.includes('bachelor of pharmacy') || titleText.includes('b.pharm')) {
        courseKey = 'bpharm';
      } else if (titleText.includes('diploma') || titleText.includes('d.pharm')) {
        courseKey = 'dpharm';
      }

      if (!triggerLink && courseKey) {
        triggerLink = document.createElement('a');
        triggerLink.href = '#';
        triggerLink.className = 'course-link view-syllabus-btn';
        triggerLink.innerHTML = 'View Curriculum &rarr;';
        footer.appendChild(triggerLink);
      }

      if (triggerLink && courseKey) {
        triggerLink.setAttribute('data-course', courseKey);
        triggerLink.addEventListener('click', (e) => {
          e.preventDefault();
          openSyllabus(courseKey);
        });
      }
    });
  };

  const openSyllabus = (key) => {
    const data = syllabusData[key];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalBody.innerHTML = '';

    data.sems.forEach(semBlock => {
      const blockDiv = document.createElement('div');
      blockDiv.className = 'syllabus-sem-block';

      const h4 = document.createElement('h4');
      h4.className = 'syllabus-sem-title';
      h4.textContent = semBlock.sem;
      blockDiv.appendChild(h4);

      const ul = document.createElement('ul');
      ul.className = 'syllabus-list';

      semBlock.subjects.forEach(sub => {
        const li = document.createElement('li');
        li.textContent = sub;
        ul.appendChild(li);
      });

      blockDiv.appendChild(ul);
      modalBody.appendChild(blockDiv);
    });

    modal.classList.add('active');
  };

  setupTriggers();

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/* 8. Interactive Virtual Tour Logic (life.html) */
function initVirtualTour() {
  const hotspots = document.querySelectorAll('.hotspot-item');
  const viewerTitle = document.getElementById('tourTitle');
  const viewerDesc = document.getElementById('tourDesc');
  const viewerSvg = document.getElementById('tourViewerImage');

  if (hotspots.length === 0 || !viewerTitle || !viewerDesc) return;

  const tourData = {
    library: {
      title: "Rungta Central Library",
      desc: "Houses over 1,00,000 reference volumes, national journals, e-learning labs, and quiet study zones open 24/7.",
      color: "#0f2c59",
      text: "RUNGTA CENTRAL LIBRARY"
    },
    hostels: {
      title: "Premium Student Hostels",
      desc: "Secure accommodations for boys and girls featuring AC/non-AC rooms, common TV lounges, laundry support, and clean dynamic mess halls.",
      color: "#f86f03",
      text: "RESIDENTIAL HOSTELS"
    },
    labs: {
      title: "Research Laboratories",
      desc: "State-of-the-art incubation facilities, advanced coding systems, pharmacy drug-testing bays, and industrial workshop equipment.",
      color: "#00adb5",
      text: "RESEARCH LABS & CELLS"
    },
    sports: {
      title: "Campus Sports Complex",
      desc: "Professional sports fields including basketball arenas, volleyball grids, athletic running pathways, and fully-equipped open gyms.",
      color: "#10b981",
      text: "SPORTS COMPLEX & GYM"
    }
  };

  hotspots.forEach(spot => {
    spot.addEventListener('click', () => {
      hotspots.forEach(h => h.classList.remove('active'));
      spot.classList.add('active');

      const key = spot.getAttribute('data-spot');
      const data = tourData[key];
      if (!data) return;

      // Update details with transition fading
      viewerTitle.style.opacity = 0;
      viewerDesc.style.opacity = 0;

      setTimeout(() => {
        viewerTitle.textContent = data.title;
        viewerDesc.textContent = data.desc;
        viewerTitle.style.opacity = 1;
        viewerDesc.style.opacity = 1;

        // Repaint vector SVG background & text to simulate visual transition
        if (viewerSvg) {
          viewerSvg.style.backgroundColor = data.color;
          const textElem = viewerSvg.querySelector('text');
          if (textElem) textElem.textContent = data.text;
        }
      }, 200);
    });
  });
}

/* 9. FAQs Accordion System (admissions.html) */
function initFAQs() {
  const faqHeaders = document.querySelectorAll('.faq-header');
  if (faqHeaders.length === 0) return;

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const panel = header.nextElementSibling;
      const isActive = item.classList.contains('active');

      // Collapse all other FAQs first
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('active');
        const p = el.querySelector('.faq-panel');
        if (p) p.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}

/* 10. Multi-step Enquiry Form System (admissions.html) */
function initMultiStepForm() {
  const form = document.getElementById('multiStepEnquiryForm');
  if (!form) return;

  const steps = document.querySelectorAll('.form-step');
  const nodes = document.querySelectorAll('.step-node');
  const progressLine = document.getElementById('formProgress');

  const btnPrev = document.getElementById('btnPrevStep');
  const btnNext = document.getElementById('btnNextStep');
  const btnSubmit = document.getElementById('btnSubmitForm');

  let currentStep = 1;
  const totalSteps = steps.length;

  const updateFormState = () => {
    // Show/hide steps
    steps.forEach((step, idx) => {
      if (idx + 1 === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update progress indicator nodes
    nodes.forEach((node, idx) => {
      const stepNum = idx + 1;
      if (stepNum === currentStep) {
        node.className = 'step-node active';
      } else if (stepNum < currentStep) {
        node.className = 'step-node completed';
      } else {
        node.className = 'step-node';
      }
    });

    // Calculate progress line percentage width
    const pct = ((currentStep - 1) / (totalSteps - 1)) * 100;
    if (progressLine) progressLine.style.width = `${pct}%`;

    // Handle navigation button visibilities
    if (currentStep === 1) {
      btnPrev.style.display = 'none';
      btnNext.style.display = 'block';
      btnSubmit.style.display = 'none';
    } else if (currentStep === totalSteps) {
      btnPrev.style.display = 'block';
      btnNext.style.display = 'none';
      btnSubmit.style.display = 'block';
    } else {
      btnPrev.style.display = 'block';
      btnNext.style.display = 'block';
      btnSubmit.style.display = 'none';
    }
  };

  const validateStep = (stepIdx) => {
    const activeStepEl = document.getElementById(`step${stepIdx}`);
    if (!activeStepEl) return true;

    // Validate standard inputs
    const requiredInputs = activeStepEl.querySelectorAll('[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'var(--color-danger)';
        input.addEventListener('input', () => {
          input.style.borderColor = 'var(--border-color)';
        }, { once: true });
      }
    });

    return isValid;
  };

  btnNext.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      currentStep++;
      updateFormState();
    } else {
      alert('Please fill out all required fields before proceeding.');
    }
  });

  btnPrev.addEventListener('click', () => {
    currentStep--;
    updateFormState();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simulate successful API call
    alert('Thank you! Your online enquiry has been submitted. An admissions representative will contact you shortly.');
    form.reset();
    currentStep = 1;
    updateFormState();
  });
}
