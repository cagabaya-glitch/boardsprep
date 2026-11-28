// Reading plan: subject ids, names, page counts (from your uploaded PDFs, Oct 2026 batch).
// "blocks" are optional [startPage, endPage, label] hints shown on the Today screen.
window.PLAN = [
  {id:"peds", name:"Pediatrics", pages:113, blocks:[
    [1,26,"Neonatology, nutrition, preventive peds, IMCI, growth & development"],
    [27,47,"GI, nephrology, heme/onc"],
    [48,72,"Neurology, pulmonology"],
    [73,89,"Rheumatology, cardiology"],
    [90,113,"Infectious diseases, endocrinology, immunology/allergy"]]},
  {id:"microST", name:"Microbiology Super Table (UPDATED)", pages:32},
  {id:"micro", name:"Microbiology & Parasitology (main)", pages:86},
  {id:"path", name:"Pathology (main)", pages:112},
  {id:"pathAdd", name:"Pathology Addendum", pages:1},
  {id:"pathAtlas", name:"Pathology Atlas", pages:80},
  {id:"pharma", name:"Pharmacology (main)", pages:117},
  {id:"pharmaST", name:"Pharmacology Super Table", pages:50},
  {id:"physio", name:"Physiology", pages:112},
  {id:"biochem", name:"Biochemistry", pages:111},
  {id:"anat", name:"Anatomy + Histology", pages:166, blocks:[[1,149,"Gross anatomy"],[150,166,"Histology"]]},
  {id:"obgyn", name:"OB-GYN", pages:126, blocks:[[1,71,"Obstetrics"],[72,126,"Gynecology"]]},
  {id:"prev", name:"Preventive Medicine & Public Health", pages:92},
  {id:"surg", name:"Surgery", pages:132},
  {id:"im", name:"Internal Medicine", pages:135},
  {id:"lmmje", name:"LMMJE (Legal Med, Jurisprudence, Ethics)", pages:83}
];
