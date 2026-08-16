/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Initial Demo Database & Mock Seed Data
 */

(function () {
  'use strict';

  // Seed Scholarships
  const DEFAULT_SCHOLARSHIPS = [
    {
      id: 'SCH-NMSP-2026',
      code: 'NMSP-01',
      title: 'National Merit Support Scholarship Scheme',
      provider: 'Ministry of Education, Govt. of India',
      category: 'Merit-cum-Means',
      level: 'Undergraduate / Postgraduate',
      state: 'All India',
      amount: 50000,
      formattedAmount: '₹50,000 / year',
      deadline: '2026-10-31',
      incomeLimit: 250000,
      minScore: 75,
      gender: 'All',
      status: 'Open',
      featured: true,
      description: 'Provides financial assistance to meritorious students belonging to economically weaker sections to enable them to pursue higher professional and technical education.',
      eligibility: 'Must have scored at least 75% marks in Class 12 or equivalent. Annual family income from all sources must not exceed ₹2,50,000.',
      benefits: 'Financial assistance of ₹50,000 per academic year directly transferred via DBT to the student bank account.',
      requiredDocuments: ['Aadhaar Card', 'Income Certificate (Tehsildar issued)', 'Class 12 / Degree Marksheet', 'Institution Bonafide Certificate', 'Bank Passbook / Cancelled Cheque']
    },
    {
      id: 'SCH-STEM-2026',
      code: 'STEM-02',
      title: 'Digital Inclusion & STEM Innovation Fellowship',
      provider: 'Department of Science & Technology (DST)',
      category: 'Technical & Research',
      level: 'Undergraduate',
      state: 'All India',
      amount: 75000,
      formattedAmount: '₹75,000 / year',
      deadline: '2026-11-15',
      incomeLimit: 400000,
      minScore: 80,
      gender: 'All',
      status: 'Open',
      featured: true,
      description: 'Empowers underprivileged students enrolled in Computer Science, Data Science, AI, and Core Engineering disciplines through direct funding for tuition and laboratory project expenses.',
      eligibility: 'Enrolled in 1st or 2nd year of B.Tech/B.E./B.Sc in accredited STEM institutions with minimum 80% aggregate.',
      benefits: 'Direct fellowship grant of ₹75,000 per annum + mentorship access by national research scientists.',
      requiredDocuments: ['Identity Proof', 'College Admission Letter', 'College Identity Card', 'Income Certificate', 'Academic Transcripts']
    },
    {
      id: 'SCH-WIT-2026',
      code: 'WIT-03',
      title: 'Women in Technology & Leadership Grant',
      provider: 'National Skill Development Agency & Tech Board',
      category: 'Special Support',
      level: 'Undergraduate / Diploma',
      state: 'All India',
      amount: 60000,
      formattedAmount: '₹60,000 / year',
      deadline: '2026-09-30',
      incomeLimit: 500000,
      minScore: 70,
      gender: 'Female',
      status: 'Open',
      featured: true,
      description: 'A special affirmative initiative aimed at bridging gender disparity in technology leadership by funding female undergraduate engineering students.',
      eligibility: 'Female candidates enrolled in accredited engineering/technology programs with minimum 70% GPA.',
      benefits: 'Tuition support of ₹60,000 per year + dedicated laptop assistance allowance.',
      requiredDocuments: ['Aadhaar Card', 'Student ID Card', 'Marksheet of Previous Exam', 'Income Certificate', 'Bank Account Details']
    },
    {
      id: 'SCH-PMSP-2026',
      code: 'PMSP-04',
      title: 'Post-Matric Student Welfare Scholarship',
      provider: 'Ministry of Social Justice & Empowerment',
      category: 'Social Welfare',
      level: 'Post-Matric / Higher Secondary',
      state: 'All India',
      amount: 35000,
      formattedAmount: '₹35,000 / year',
      deadline: '2026-12-15',
      incomeLimit: 200000,
      minScore: 60,
      gender: 'All',
      status: 'Open',
      featured: true,
      description: 'Financial aid enabling post-matriculation students to continue intermediate and undergraduate education without dropping out due to economic hardship.',
      eligibility: 'Post-matriculation students with family income less than ₹2.0 Lakhs per annum.',
      benefits: 'Full maintenance allowance of ₹35,000 covering tuition, book allowances, and exam fees.',
      requiredDocuments: ['Caste/Category Certificate', 'Income Certificate', '10th/12th Passing Certificate', 'Bank Account Linking Details']
    },
    {
      id: 'SCH-PRAGATI-2026',
      code: 'PRAG-05',
      title: 'Pragati Technical Education Grant for Girl Students',
      provider: 'All India Council for Technical Education (AICTE)',
      category: 'Technical & Research',
      level: 'Degree / Diploma',
      state: 'Maharashtra',
      amount: 50000,
      formattedAmount: '₹50,000 / year',
      deadline: '2026-10-15',
      incomeLimit: 800000,
      minScore: 65,
      gender: 'Female',
      status: 'Open',
      featured: false,
      description: 'Government scheme providing assistance for the advancement of girls pursuing technical education in AICTE approved institutions.',
      eligibility: 'Girl students admitted to 1st year of degree or diploma course. Maximum 2 girls per family.',
      benefits: '₹50,000 per annum for every year of study towards college fees, computer purchase, and books.',
      requiredDocuments: ['AICTE Admission Letter', 'Income Certificate', 'Aadhaar Card', 'Declaration from Parents']
    },
    {
      id: 'SCH-STATE-2026',
      code: 'STATE-06',
      title: 'State Higher Education Opportunity Grant',
      provider: 'State Department of Higher Education',
      category: 'State Scholarship',
      level: 'Undergraduate / Postgraduate',
      state: 'Karnataka',
      amount: 40000,
      formattedAmount: '₹40,000 / year',
      deadline: '2026-11-30',
      incomeLimit: 300000,
      minScore: 70,
      gender: 'All',
      status: 'Open',
      featured: false,
      description: 'State government funded grant providing direct tuition and hostel fee subsidies to state domiciled students.',
      eligibility: 'Domicile of Karnataka studying in recognized state universities with family income under ₹3.0 Lakhs.',
      benefits: '₹40,000 direct subsidy credited into verified bank account.',
      requiredDocuments: ['State Domicile Certificate', 'Fee Receipt', 'Marks Card', 'Income Certificate']
    }
  ];

  // Seed Demo Users
  const DEFAULT_USERS = [
    {
      id: 'usr-student-1',
      name: 'Aarav Sharma',
      email: 'student@demo.com',
      password: 'Student@123',
      role: 'student',
      phone: '+91 98765 43210',
      institution: 'National Institute of Technology, Delhi',
      course: 'B.Tech in Computer Science & Engineering',
      year: '3rd Year',
      studentId: 'NITD-2023-CS-084',
      dob: '2004-05-14',
      gender: 'Male',
      address: 'House 42, Sector 15, Rohini, New Delhi - 110085',
      state: 'Delhi',
      familyIncome: '180000',
      incomeCertNo: 'INC/DEL/2026/09941',
      bankName: 'State Bank of India',
      accountNumber: 'XXXX-XXXX-8921',
      ifscCode: 'SBIN0004123'
    },
    {
      id: 'usr-inst-1',
      name: 'Dr. Rameshwar Varma',
      email: 'institution@demo.com',
      password: 'Institution@123',
      role: 'institution',
      designation: 'Dean of Student Welfare & Verification Officer',
      institution: 'National Institute of Technology, Delhi',
      institutionCode: 'NITD-DELHI-001',
      phone: '+91 11 2786 5000',
      state: 'Delhi'
    },
    {
      id: 'usr-auth-1',
      name: 'Pooja Deshmukh (IAS)',
      email: 'authority@demo.com',
      password: 'Authority@123',
      role: 'authority',
      designation: 'Joint Secretary & Sanctioning Authority',
      department: 'Ministry of Education, Scholarships & DBT Wing',
      phone: '+91 11 2338 1234',
      state: 'Central Headquarters, New Delhi'
    }
  ];

  // Seed Demo Applications
  const DEFAULT_APPLICATIONS = [
    {
      id: 'SCH-2026-00125',
      scholarshipId: 'SCH-NMSP-2026',
      scholarshipName: 'National Merit Support Scholarship Scheme',
      amount: 50000,
      studentId: 'usr-student-1',
      studentName: 'Aarav Sharma',
      studentEmail: 'student@demo.com',
      studentPhone: '+91 98765 43210',
      institution: 'National Institute of Technology, Delhi',
      course: 'B.Tech in Computer Science & Engineering',
      year: '3rd Year',
      registrationNo: 'NITD-2023-CS-084',
      academicScore: '88.4%',
      familyIncome: 180000,
      incomeCertNo: 'INC/DEL/2026/09941',
      bankName: 'State Bank of India',
      accountNo: '30894567128921',
      ifsc: 'SBIN0004123',
      submissionDate: '2026-08-10',
      status: 'institution_pending', // submitted | institution_pending | institution_verified | authority_approved | rejected | disbursed
      statusLabel: 'Under Institution Verification',
      currentStage: 2, // 1: Submitted, 2: Inst Review, 3: Docs Verified, 4: Govt Review, 5: Disbursed
      institutionRemarks: 'Verification pending with Academic Registrar.',
      authorityRemarks: '',
      history: [
        { stage: 'Application Submitted', date: '2026-08-10 11:30 AM', actor: 'Student (Aarav Sharma)', status: 'completed', remarks: 'Application submitted successfully with all required documents.' },
        { stage: 'Institution Verification', date: '2026-08-11 09:15 AM', actor: 'NIT Delhi Verification Cell', status: 'current', remarks: 'Physical and digital records cross-verification in progress.' },
        { stage: 'Documents Verified', date: 'Pending', actor: 'Institution Authority', status: 'pending', remarks: 'Awaiting completion of academic record checks.' },
        { stage: 'Government Review & Sanction', date: 'Pending', actor: 'Ministry Sanction Board', status: 'pending', remarks: 'Will proceed once institution approves.' },
        { stage: 'DBT Fund Disbursement', date: 'Pending', actor: 'PFMS / Treasury', status: 'pending', remarks: 'Direct benefit transfer to bank account.' }
      ],
      documents: [
        { name: 'Aadhaar Identity Proof', fileName: 'aadhaar_aarav_sharma.pdf', size: '1.2 MB', status: 'Verified', date: '2026-08-10' },
        { name: 'Income Certificate', fileName: 'income_cert_2026_tehsildar.pdf', size: '850 KB', status: 'Verified', date: '2026-08-10' },
        { name: 'Previous Semester Marksheet', fileName: 'btech_sem4_gradesheet.pdf', size: '2.1 MB', status: 'Verified', date: '2026-08-10' },
        { name: 'Bank Passbook Copy', fileName: 'sbi_passbook_frontpage.pdf', size: '920 KB', status: 'Pending', date: '2026-08-10' }
      ]
    },
    {
      id: 'SCH-2026-00120',
      scholarshipId: 'SCH-STEM-2026',
      scholarshipName: 'Digital Inclusion & STEM Innovation Fellowship',
      amount: 75000,
      studentId: 'usr-student-2',
      studentName: 'Priya Nandakumar',
      studentEmail: 'priya.n@example.com',
      studentPhone: '+91 94432 10987',
      institution: 'National Institute of Technology, Delhi',
      course: 'B.Tech in Artificial Intelligence',
      year: '2nd Year',
      registrationNo: 'NITD-2024-AI-019',
      academicScore: '92.1%',
      familyIncome: 240000,
      incomeCertNo: 'INC/DEL/2026/04112',
      bankName: 'Punjab National Bank',
      accountNo: '1100987654321',
      ifsc: 'PUNB0112200',
      submissionDate: '2026-08-02',
      status: 'institution_verified',
      statusLabel: 'Forwarded to Govt Authority',
      currentStage: 4,
      institutionRemarks: 'All academic transcripts, attendance records (94%), and income certificates verified.',
      authorityRemarks: 'Scheduled for final sanction clearance.',
      history: [
        { stage: 'Application Submitted', date: '2026-08-02 14:20 PM', actor: 'Student (Priya Nandakumar)', status: 'completed', remarks: 'Application registered online.' },
        { stage: 'Institution Verification', date: '2026-08-04 10:00 AM', actor: 'Dr. Rameshwar Varma', status: 'completed', remarks: 'Student academic standing verified.' },
        { stage: 'Documents Verified', date: '2026-08-04 16:30 PM', actor: 'Institution Verification Cell', status: 'completed', remarks: 'All 4 submitted certificates approved.' },
        { stage: 'Government Review & Sanction', date: '2026-08-05 11:00 AM', actor: 'Sanction Committee DST', status: 'current', remarks: 'Under final budget allotment review.' },
        { stage: 'DBT Fund Disbursement', date: 'Pending', actor: 'PFMS / Treasury', status: 'pending', remarks: 'Sanction order pending generation.' }
      ],
      documents: [
        { name: 'Aadhaar Identity Proof', fileName: 'priya_aadhaar_card.pdf', size: '1.4 MB', status: 'Verified', date: '2026-08-02' },
        { name: 'Income Certificate', fileName: 'income_cert_240k.pdf', size: '780 KB', status: 'Verified', date: '2026-08-02' },
        { name: 'Academic Transcript', fileName: 'semester_marksheet_cgpa92.pdf', size: '1.8 MB', status: 'Verified', date: '2026-08-02' },
        { name: 'College ID Card', fileName: 'nit_delhi_id_priya.pdf', size: '640 KB', status: 'Verified', date: '2026-08-02' }
      ]
    },
    {
      id: 'SCH-2026-00098',
      scholarshipId: 'SCH-WIT-2026',
      scholarshipName: 'Women in Technology & Leadership Grant',
      amount: 60000,
      studentId: 'usr-student-3',
      studentName: 'Ananya Sen',
      studentEmail: 'ananya.sen@example.com',
      studentPhone: '+91 97110 54321',
      institution: 'Delhi Technological University',
      course: 'B.Tech in Information Technology',
      year: '4th Year',
      registrationNo: 'DTU-2022-IT-105',
      academicScore: '89.5%',
      familyIncome: 310000,
      incomeCertNo: 'INC/DEL/2026/02981',
      bankName: 'HDFC Bank',
      accountNo: '5010023456789',
      ifsc: 'HDFC0000128',
      submissionDate: '2026-07-15',
      status: 'disbursed',
      statusLabel: 'Scholarship Disbursed (DBT Successful)',
      currentStage: 5,
      institutionRemarks: 'Verified and recommended with merit grade A+.',
      authorityRemarks: 'Sanction Order #MOE/2026/SCH-889 approved.',
      dbtReference: 'DBT-2026-99081273',
      disbursementDate: '2026-08-01',
      history: [
        { stage: 'Application Submitted', date: '2026-07-15 10:00 AM', actor: 'Student (Ananya Sen)', status: 'completed', remarks: 'Submission done.' },
        { stage: 'Institution Verification', date: '2026-07-18 12:30 PM', actor: 'DTU Verification Wing', status: 'completed', remarks: 'Institutional verification passed.' },
        { stage: 'Documents Verified', date: '2026-07-18 15:45 PM', actor: 'DTU Dean Office', status: 'completed', remarks: 'Income & Academic records approved.' },
        { stage: 'Government Review & Sanction', date: '2026-07-25 11:20 AM', actor: 'Ministry Sanction Board', status: 'completed', remarks: 'Sanction letter generated.' },
        { stage: 'DBT Fund Disbursement', date: '2026-08-01 16:00 PM', actor: 'PFMS Gateway', status: 'completed', remarks: '₹60,000 credited to HDFC Bank A/c ending 6789. UTR: DBT-2026-99081273.' }
      ],
      documents: [
        { name: 'Aadhaar Card', fileName: 'ananya_aadhaar.pdf', size: '1.1 MB', status: 'Verified', date: '2026-07-15' },
        { name: 'Income Certificate', fileName: 'income_cert.pdf', size: '900 KB', status: 'Verified', date: '2026-07-15' },
        { name: 'Degree Transcript', fileName: 'marksheet_dtu.pdf', size: '2.4 MB', status: 'Verified', date: '2026-07-15' }
      ]
    },
    {
      id: 'SCH-2026-00084',
      scholarshipId: 'SCH-PMSP-2026',
      scholarshipName: 'Post-Matric Student Welfare Scholarship',
      amount: 35000,
      studentId: 'usr-student-4',
      studentName: 'Rahul Verma',
      studentEmail: 'rahul.v@example.com',
      studentPhone: '+91 98112 34567',
      institution: 'National Institute of Technology, Delhi',
      course: 'B.Tech in Mechanical Engineering',
      year: '1st Year',
      registrationNo: 'NITD-2025-ME-042',
      academicScore: '58.0%',
      familyIncome: 450000,
      incomeCertNo: 'INC/DEL/2026/01244',
      bankName: 'Canara Bank',
      accountNo: '0456101099887',
      ifsc: 'CNRB0000456',
      submissionDate: '2026-07-10',
      status: 'rejected',
      statusLabel: 'Rejected (Income Exceeds Eligibility Limit)',
      currentStage: 2,
      institutionRemarks: 'Rejected during Institution Verification: Annual family income exceeds the scheme cap of ₹2,00,000 per annum.',
      authorityRemarks: 'N/A',
      history: [
        { stage: 'Application Submitted', date: '2026-07-10 09:30 AM', actor: 'Student (Rahul Verma)', status: 'completed', remarks: 'Application registered.' },
        { stage: 'Institution Verification', date: '2026-07-12 14:00 PM', actor: 'Dr. Rameshwar Varma', status: 'rejected', remarks: 'Application rejected: Family income exceeds scheme ceiling limit (₹2 Lakhs).' },
        { stage: 'Documents Verified', date: 'Cancelled', actor: 'N/A', status: 'pending', remarks: 'Process terminated due to rejection.' },
        { stage: 'Government Review & Sanction', date: 'Cancelled', actor: 'N/A', status: 'pending', remarks: 'Process terminated.' },
        { stage: 'DBT Fund Disbursement', date: 'Cancelled', actor: 'N/A', status: 'pending', remarks: 'Process terminated.' }
      ],
      documents: [
        { name: 'Income Certificate', fileName: 'income_rahul.pdf', size: '1.2 MB', status: 'Rejected', date: '2026-07-10', reason: 'Income declared is ₹4.5 Lakhs vs ₹2 Lakhs limit.' }
      ]
    }
  ];

  // Seed Demo Notifications
  const DEFAULT_NOTIFICATIONS = [
    {
      id: 'notif-1',
      userId: 'usr-student-1',
      title: 'Application Under Verification',
      message: 'Your application for National Merit Support Scholarship Scheme (SCH-2026-00125) is currently being verified by National Institute of Technology, Delhi.',
      type: 'info',
      date: '2026-08-11 09:15 AM',
      read: false,
      link: 'application-status.html?id=SCH-2026-00125'
    },
    {
      id: 'notif-2',
      userId: 'usr-student-1',
      title: 'Application Submitted Successfully',
      message: 'Your scholarship application SCH-2026-00125 has been registered. You can track live status updates here.',
      type: 'success',
      date: '2026-08-10 11:30 AM',
      read: true,
      link: 'application-status.html?id=SCH-2026-00125'
    },
    {
      id: 'notif-3',
      userId: 'usr-student-1',
      title: 'Upcoming Deadline Alert',
      message: 'The application window for Digital Inclusion & STEM Innovation Fellowship closes on 15th Nov 2026.',
      type: 'warning',
      date: '2026-08-08 10:00 AM',
      read: true,
      link: 'scholarships.html'
    },
    {
      id: 'notif-4',
      userId: 'usr-inst-1',
      title: 'New Student Application Received',
      message: 'New application SCH-2026-00125 submitted by Aarav Sharma (NITD-2023-CS-084) requires document verification.',
      type: 'info',
      date: '2026-08-10 11:30 AM',
      read: false,
      link: 'institution-review.html?id=SCH-2026-00125'
    },
    {
      id: 'notif-5',
      userId: 'usr-auth-1',
      title: 'Application Verified by Institution',
      message: 'Application SCH-2026-00120 (Priya Nandakumar) has been verified by NIT Delhi and forwarded for Ministry Sanction.',
      type: 'success',
      date: '2026-08-04 16:35 PM',
      read: false,
      link: 'authority-review.html?id=SCH-2026-00120'
    }
  ];

  // Seed Demo Disbursements
  const DEFAULT_DISBURSEMENTS = [
    {
      txnId: 'DBT-TXN-99081273',
      appId: 'SCH-2026-00098',
      studentName: 'Ananya Sen',
      scholarshipName: 'Women in Technology & Leadership Grant',
      amount: 60000,
      bank: 'HDFC Bank (A/c ...6789)',
      ifsc: 'HDFC0000128',
      status: 'Disbursed',
      date: '2026-08-01',
      pfmsBatchNo: 'PFMS-BATCH-2026-4412'
    },
    {
      txnId: 'DBT-TXN-99080911',
      appId: 'SCH-2026-00072',
      studentName: 'Deepak Nair',
      scholarshipName: 'National Merit Support Scholarship Scheme',
      amount: 50000,
      bank: 'State Bank of India (A/c ...1102)',
      ifsc: 'SBIN0001290',
      status: 'Disbursed',
      date: '2026-07-28',
      pfmsBatchNo: 'PFMS-BATCH-2026-4398'
    },
    {
      txnId: 'DBT-TXN-99079944',
      appId: 'SCH-2026-00065',
      studentName: 'Kavita Chawla',
      scholarshipName: 'Post-Matric Student Welfare Scholarship',
      amount: 35000,
      bank: 'Bank of Baroda (A/c ...4456)',
      ifsc: 'BARB0DELHI',
      status: 'Disbursed',
      date: '2026-07-20',
      pfmsBatchNo: 'PFMS-BATCH-2026-4350'
    }
  ];

  // Database Initializer
  function initMockDatabase(forceReset) {
    if (forceReset || !localStorage.getItem('dsms_scholarships')) {
      localStorage.setItem('dsms_scholarships', JSON.stringify(DEFAULT_SCHOLARSHIPS));
    }
    if (forceReset || !localStorage.getItem('dsms_users')) {
      localStorage.setItem('dsms_users', JSON.stringify(DEFAULT_USERS));
    }
    if (forceReset || !localStorage.getItem('dsms_applications')) {
      localStorage.setItem('dsms_applications', JSON.stringify(DEFAULT_APPLICATIONS));
    }
    if (forceReset || !localStorage.getItem('dsms_notifications')) {
      localStorage.setItem('dsms_notifications', JSON.stringify(DEFAULT_NOTIFICATIONS));
    }
    if (forceReset || !localStorage.getItem('dsms_disbursements')) {
      localStorage.setItem('dsms_disbursements', JSON.stringify(DEFAULT_DISBURSEMENTS));
    }
    if (forceReset || !localStorage.getItem('dsms_saved_scholarships')) {
      localStorage.setItem('dsms_saved_scholarships', JSON.stringify(['SCH-NMSP-2026']));
    }
  }

  // Run initializer automatically
  initMockDatabase(false);

  // Expose to window
  window.DSMS_DB = {
    init: initMockDatabase,
    DEFAULT_USERS: DEFAULT_USERS,
    DEFAULT_SCHOLARSHIPS: DEFAULT_SCHOLARSHIPS
  };
})();
