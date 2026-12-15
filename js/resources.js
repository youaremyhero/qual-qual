/* resources.js — Centralized links + data for templates.js
   - Stores links and qualifications in window.RESOURCES
   - Builds window.RES with the shape required by templates.js
*/

/* ===== SOURCE DATA =====
   NOTE: Keep strict JSON shape here (no trailing commas).
*/
window.RESOURCES = {
  "shared": {
    "applicantPortal": "https://myaces.nus.edu.sg/applicantPortal/app/login",
    "singpassSupport": "https://portal.singpass.gov.sg/home/ui/support",
    "singpassIndividuals": "https://www.singpass.gov.sg/main/individuals/",
    "finFaq": "https://ask.gov.sg/ica/questions/clqety23p003l3k36w2t96n86",

    "importantDates": "https://nus.edu.sg/oam/admissions/important-dates",
    "indicativeGradeProfile": "https://nus.edu.sg/oam/admissions/indicative-grade-profile",
    "applicationGuides": "https://nus.edu.sg/oam/admissions/application-guides-sample-forms",
    "programmePrerequisites": "https://nus.edu.sg/oam/admissions/programme-prerequisites",
    "updateApplicantInfo": "https://nus.edu.sg/oam/admissions/using-the-applicant-portal",

    "academicTestsPdf": "https://www.nus.edu.sg/oam/docs/default-source/international-qualifications/academic-tests.pdf",
    "englishRequirementPdf": "https://nus.edu.sg/oam/docs/default-source/international-qualifications/english-tests.pdf",

    "transferEligibilityChart": "https://nus.edu.sg/oam/docs/default-source/transfer-applicants/nus-oam-transfer-eligibility-chart.pdf"
  },

  "localAdmissions": {
    "polySingapore": "https://www.nus.edu.sg/oam/admissions/polytechnic-diploma-from-singapore",
    "nusHigh": "https://www.nus.edu.sg/oam/admissions/nus-high-school-diploma",
    "aLevel": "https://www.nus.edu.sg/oam/admissions/singapore-cambridge-gce-a-level",
    "ibLocal": "https://www.nus.edu.sg/oam/admissions/ib-diploma",
    "transfer": "https://nus.edu.sg/oam/admissions/transfer-applicants"
  },

  "international": [
    { "id": "cambridge-international-a-level", "name": "Cambridge International A-Level", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/cambridge-international-a-level", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "pearson-edexcel-aqa-and-other-a-levels", "name": "Pearson Edexcel, AQA and Other A-Levels", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/pearson-edexcel-aqa-and-other-a-levels", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "american-high-school-diploma", "name": "American High School Diploma", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/american-high-school-diploma", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "australian-high-school", "name": "Australian High School", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/australian-high-school", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "brunei-a-level", "name": "Brunei-Cambridge GCE A-Level", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/brunei-cambridge-gce-a-level", "includeAcademicTests": false,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "canadian-high-school-diploma", "name": "Canadian High School Diploma", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/canadian-high-school-diploma", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "cape", "name": "Caribbean Advanced Proficiency Examination (CAPE)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/caribbean-advanced-proficiency-examination-(cape)", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "danish-studentereksamen", "name": "Danish Studentereksamen", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/danish-studentereksamen", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "european-baccalaureate", "name": "European Baccalaureate Diploma", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/european-baccalaureate-diploma", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "french-baccalaureate", "name": "French Baccalaureate Diploma", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/french-baccalaureate", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "gao-kao", "name": "Gaokao", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/gaokao", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "german-abitur", "name": "German Abitur", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/german-abitur", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "hkdse", "name": "Hong Kong Diploma of Secondary Education (HKDSE)/ Hong Kong A-Level", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/hong-kong-diploma-of-secondary-education", "includeAcademicTests": false, "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "independent-examinations-board", "name": "Independent Examinations Board", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/independent-examinations-board", "includeAcademicTests": false, "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "indian-standard-12-central-isc", "name": "Indian Class XII Senior School Certificate (CBSE/ISC)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/indian-class-xii-senior-school-certificate-(cbse-isc)", "includeAcademicTests": false, "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "indian-standard-12-state", "name": "Indian Class XII Higher Secondary Certificate (State and Other Boards)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/indian-class-xii-higher-secondary-certificate-(state-and-other-boards)", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "indonesian-ujian-nasional", "name": "Indonesian Ijazah SMA", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/indonesian-ijazah-sma", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "italian-diploma-di-esame-di-stato", "name": "Italian Diploma di Esame di Stato", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/italian-diploma-di-esame-di-stato", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "japanese-upper-secondary-school-graduation-exam", "name": "Japanese Upper Secondary School Graduation Exam", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/japanese-upper-secondary-school-graduation-exam", "includeAcademicTests": false,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "mauritius-high-school-certificate", "name": "Mauritius High School Certificate", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/mauritius-higher-school-certificate", "includeAcademicTests": false, "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "ncea-level-3", "name": "New Zealand National Certificate of Education Achievement (NCEA) Level 3", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/new-zealand-national-certificate-of-educational-achievement-(ncea)-level-3", "includeAcademicTests": false, "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "oman-thanawiya-amma", "name": "Oman Thanawiya Amma (Secondary School Leaving Certificate)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/oman-thanawiya-amma-(secondary-school-leaving-certificate)", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "stpm", "name": "Sijil Tinggi Persekolahan Malaysia (STPM)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/sijil-tinggi-persekolahan-malaysia-(stpm)", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "sri-lanka-a-level", "name": "Sri Lanka G.C.E. (A/L) Examination", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/sri-lanka-gce-(a-l)-examination", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "swiss-matura", "name": "Swiss Matura/ Swiss Federal Maturity Certificate", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/swiss-matura---swiss-federal-maturity-certificate", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "taiwan-senior-high-school", "name": "Taiwan General Scholastic Ability Test (GSAT)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/taiwan-general-scholastic-ability-test-(gsat)", "includeAcademicTests": false,  "includeEnglishRequirement": true, "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "thailand-mathayom-6", "name": "Thailand Certificate of Secondary Education (Mathayom 6)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/thailand-certificate-of-secondary-education-(mathayom-6)", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "turkish-high-school", "name": "Turkish High School", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/turkish-high-school", "includeAcademicTests": true,  "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "uec", "name": "Unified Examination Certificate (UEC)", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/unified-examination-certificate-(uec)", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "vietnam-national-high-school", "name": "Vietnam National High School Graduation Examination", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/vietnam-national-high-school-graduation-examination", "includeAcademicTests": false, "includeEnglishRequirement": true,  "displayPeriod": "16 December 2026 to 17 February 2027" },
    { "id": "other-high-school", "name": "Other High School Qualifications", "admissionUrl": "https://nus.edu.sg/oam/admissions/international-qualifications/other-high-school-qualifications", "includeAcademicTests": true,  "includeEnglishRequirement": false, "displayPeriod": "16 December 2026 to 17 February 2027" }
  ]
};

/* ===== DERIVED STRUCTURE FOR TEMPLATES.JS =====
   - window.RES.links
   - window.RES.internationalQualifications
*/
(function () {
  var src = window.RESOURCES || { shared: {}, localAdmissions: {}, international: [] };
  var shared = src.shared || {};
  var local = src.localAdmissions || {};
  var intlList = Array.isArray(src.international) ? src.international : [];

  // Build the flat links map expected by templates.js
  var links = {
    // core
    applicantPortal: shared.applicantPortal || "",
    singpassSupport: shared.singpassSupport || "",
    singpassIndividuals: shared.singpassIndividuals || "",   // <-- now exposed too
    finExplainer: shared.finFaq || "",
    finFaq: shared.finFaq || "",                              // <-- alias for safety

    // shared resources
    importantDates: shared.importantDates || "",
    indicativeGradeProfile: shared.indicativeGradeProfile || "",
    applicationGuides: shared.applicationGuides || "",
    programmePrerequisites: shared.programmePrerequisites || "",
    updateApplicantInfo: shared.updateApplicantInfo || "",

    academicTestsPdf: shared.academicTestsPdf || "",
    englishRequirementPdf: shared.englishRequirementPdf || "",

    transferEligibilityChart: shared.transferEligibilityChart || "",

    // MTL page (fixed for international; locals pass their own admissions link to the MTL note builder)
    mtlRequirements: "https://www.nus.edu.sg/oam/admissions/singapore-citizens-sprs-with-international-qualifications",

    // local admission pages
    polyAdmission: local.polySingapore || "",
    nusHighAdmission: local.nusHigh || "",
    aLevelAdmission: local.aLevel || "",
    ibAdmission: local.ibLocal || "",
    transferAdmission: local.transfer || ""
  };

  // Build internationalQualifications with the exact fields used by renderers
  var internationalQualifications = intlList.map(function (x) {
    return {
      id: x.id,
      name: x.name,
      displayPeriod: x.displayPeriod || "",
      academicTests: x.includeAcademicTests ? "Yes" : "No",
      englishRequirement: x.includeEnglishRequirement ? "Yes" : "No",
      resources: x.admissionUrl ? [{ label: "Admission Requirements", url: x.admissionUrl }] : []
    };
  });

  // Optional meta used by templates (cycle title, etc.)
  var meta = {
    cycleTitle: "AY2027/2028"
  };

  // Expose as window.RES
  window.RES = {
    links: links,
    internationalQualifications: internationalQualifications,
    meta: meta
  };
})();
