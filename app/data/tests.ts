import { LabTest } from './types';

export const labTests: LabTest[] = [
  {
    id: 'cbc',
    slug: 'complete-blood-count',
    name: 'Complete Blood Count (CBC)',
    shortName: 'CBC',
    alsoKnownAs: ['CBC Test', 'Full Blood Count', 'FBC', 'Blood CP', 'Complete Blood Picture', 'Hemogram'],
    category: 'Hematology',
    sampleType: 'Blood (EDTA tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Complete Blood Count (CBC) is a fundamental blood test that measures different types of blood cells. It provides information about the number and types of blood cells in your body, helping diagnose anemia, infections, and blood disorders.',
    whyPerformed: [
      'Routine health screening',
      'Suspected anemia or blood disorder',
      'Infection investigation',
      'Pre-operative assessment',
      'Monitoring chronic conditions',
      'Cancer-related symptoms',
    ],
    diseases: [
      'Anemia',
      'Leukemia',
      'Infection',
      'Immune disorders',
      'Thrombocytopenia',
      'Polycythemia',
    ],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of current medications',
    ],
    normalRange: [
      {
        component: 'WBC (White Blood Cells)',
        male: '4.5-11.0 x10⁹/L',
        female: '4.5-11.0 x10⁹/L',
        shared: true,
      },
      {
        component: 'RBC (Red Blood Cells)',
        male: '4.5-5.9 x10¹²/L',
        female: '4.1-5.1 x10¹²/L',
      },
      {
        component: 'Hemoglobin',
        male: '13.5-17.5 g/dL',
        female: '12.0-15.5 g/dL',
      },
      {
        component: 'Hematocrit',
        male: '40.7-50.3%',
        female: '36.1-44.3%',
      },
      {
        component: 'MCV (Mean Corpuscular Volume)',
        male: '80-100 fL',
        female: '80-100 fL',
        shared: true,
      },
      {
        component: 'MCH (Mean Corpuscular Hemoglobin)',
        male: '27-33 pg',
        female: '27-33 pg',
        shared: true,
      },
      {
        component: 'MCHC (Mean Corpuscular Hemoglobin Concentration)',
        male: '32-36 g/dL',
        female: '32-36 g/dL',
        shared: true,
      },
      {
        component: 'Platelets',
        male: '150-400 x10⁹/L',
        female: '150-400 x10⁹/L',
        shared: true,
      },
      {
        component: 'Neutrophils',
        male: '50-70%',
        female: '50-70%',
        shared: true,
      },
      {
        component: 'Lymphocytes',
        male: '20-40%',
        female: '20-40%',
        shared: true,
      },
      {
        component: 'Monocytes',
        male: '2-8%',
        female: '2-8%',
        shared: true,
      },
      {
        component: 'Eosinophils',
        male: '1-4%',
        female: '1-4%',
        shared: true,
      },
      {
        component: 'Basophils',
        male: '0-1%',
        female: '0-1%',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Weakness', bgColor: 'bg-orange-100' },
      { icon: 'Heart', label: 'Shortness of breath', bgColor: 'bg-pink-100' },
      { icon: 'Thermometer', label: 'Fever', bgColor: 'bg-yellow-100' },
      { icon: 'AlertTriangle', label: 'Frequent infections', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'How is the sample collected?',
        answer:
          'A small sample of blood is drawn from a vein in your arm using a sterile needle. The blood is collected in a tube containing an anticoagulant.',
      },
      {
        question: 'How long does the test take?',
        answer:
          'The blood draw itself takes only a few minutes. The analysis typically takes 24 hours, though some labs may provide results within 12 hours.',
      },
      {
        question: 'Is fasting required?',
        answer:
          'No, fasting is not required for a CBC test. You can eat and drink normally before the test.',
      },
      {
        question: 'What do high WBC levels indicate?',
        answer:
          'Elevated WBC typically suggests an infection, inflammation, or sometimes a blood disorder like leukemia. Your doctor will interpret results based on your symptoms.',
      },
      {
        question: 'Can CBC diagnose anemia?',
        answer:
          'Yes, CBC can diagnose anemia by measuring hemoglobin and hematocrit levels. If these are low, it indicates anemia.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 550, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 600, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 450, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 580, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 650, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 700,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['blood-sugar-random', 'lipid-profile', 'thyroid-profile'],
  },
  {
    id: 'blood-sugar-random',
    slug: 'blood-sugar-random',
    name: 'Random Blood Sugar Test',
    shortName: 'Random Sugar',
    alsoKnownAs: ['RBS Test', 'Random Glucose Test', 'Blood Sugar Random', 'Non-Fasting Blood Sugar', 'Random Blood Glucose'],
    category: 'Diabetes',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Random blood sugar test measures glucose levels at any time of day, regardless of meals. It is useful for initial screening of diabetes and monitoring glucose control in patients already diagnosed with diabetes.',
    whyPerformed: [
      'Diabetes screening',
      'Monitoring blood glucose in diabetic patients',
      'Pre-operative assessment',
      'Routine health checkup',
      'Symptoms of hyperglycemia',
    ],
    diseases: ['Diabetes mellitus', 'Hyperglycemia', 'Prediabetes'],
    preparation: [
      'No fasting required',
      'Can eat and drink normally',
      'Avoid excessive stress before test',
    ],
    normalRange: [
      {
        component: 'Random Blood Sugar',
        male: 'Less than 140 mg/dL',
        female: 'Less than 140 mg/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Droplet', label: 'Excessive thirst', bgColor: 'bg-blue-100' },
      { icon: 'Zap', label: 'Frequent urination', bgColor: 'bg-yellow-100' },
      { icon: 'AlertCircle', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'Eye', label: 'Blurred vision', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'Why is it called "random" blood sugar?',
        answer:
          'It is called random because it can be taken at any time of day, without the need for fasting, as opposed to fasting blood sugar which requires no food for 8-12 hours.',
      },
      {
        question: 'What is a normal random blood sugar level?',
        answer:
          'A normal random blood sugar is less than 140 mg/dL. Levels between 140-199 may indicate prediabetes, while 200 or above suggests diabetes.',
      },
      {
        question: 'Can random blood sugar diagnose diabetes?',
        answer:
          'A single random blood sugar test cannot diagnose diabetes definitively. Diagnosis requires repeated elevated readings or fasting glucose test of 126 mg/dL or higher.',
      },
      {
        question: 'How often should I get tested?',
        answer:
          'If you are diabetic, get tested as often as prescribed by your doctor. For screening, every 3 years if normal, or more frequently if at risk.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 280, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 200, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 260, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 300, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 320, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['blood-sugar-fasting', 'hba1c', 'lipid-profile'],
  },
  {
    id: 'blood-sugar-fasting',
    slug: 'blood-sugar-fasting',
    name: 'Fasting Blood Sugar Test',
    shortName: 'Fasting Sugar',
    alsoKnownAs: ['FBS Test', 'Fasting Glucose Test', 'Blood Sugar Fasting', 'Fasting Blood Glucose', 'FBG Test'],
    category: 'Diabetes',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: true,
    description:
      'Fasting blood sugar measures glucose levels after 8-12 hours of no food or drink (water is allowed). It is the gold standard for diagnosing diabetes and assessing glucose control.',
    whyPerformed: [
      'Diabetes diagnosis',
      'Monitoring blood glucose control',
      'Assessing metabolism',
      'Pre-operative evaluation',
      'Routine health screening',
    ],
    diseases: ['Diabetes mellitus', 'Prediabetes', 'Metabolic syndrome'],
    preparation: [
      'Fast for 8-12 hours before test',
      'Water is allowed',
      'No food, juice, or beverages except water',
      'Take test in the morning',
    ],
    normalRange: [
      {
        component: 'Fasting Blood Sugar',
        male: '70-100 mg/dL',
        female: '70-100 mg/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Droplet', label: 'Excessive thirst', bgColor: 'bg-blue-100' },
      { icon: 'Zap', label: 'Frequent urination', bgColor: 'bg-yellow-100' },
      { icon: 'AlertCircle', label: 'Fatigue', bgColor: 'bg-red-100' },
    ],
    faqs: [
      {
        question: 'How long should I fast?',
        answer:
          'You should fast for 8-12 hours. Most people do this overnight, taking the test in the morning before breakfast.',
      },
      {
        question: 'Can I drink water while fasting?',
        answer:
          'Yes, you can and should drink water. Water does not affect the test results and helps keep you hydrated.',
      },
      {
        question: 'What is a normal fasting blood sugar?',
        answer:
          'Normal fasting blood sugar is 70-100 mg/dL. Impaired fasting glucose is 100-125 mg/dL, and diabetes is diagnosed at 126 mg/dL or higher.',
      },
      {
        question: 'Is fasting uncomfortable?',
        answer:
          'Most people tolerate fasting well. If you feel unwell, inform the lab staff before the test.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 280, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 200, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 260, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 300, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 320, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['blood-sugar-random', 'hba1c', 'lipid-profile'],
  },
  {
    id: 'hba1c',
    slug: 'hba1c-glycated-hemoglobin',
    name: 'HbA1c (Glycated Hemoglobin)',
    shortName: 'HbA1c',
    alsoKnownAs: ['HbA1c Test', 'Glycated Hemoglobin Test', 'A1C Test', 'Hemoglobin A1c', 'Diabetes Test', 'Sugar Average Test', '3-Month Sugar Test'],
    category: 'Diabetes',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'HbA1c measures average blood glucose levels over the past 2-3 months by examining glucose attached to hemoglobin. It is the gold standard for monitoring long-term glucose control in diabetics.',
    whyPerformed: [
      'Diabetes diagnosis',
      'Monitoring diabetes control',
      'Assessing risk of complications',
      'Adjusting diabetes medication',
    ],
    diseases: ['Diabetes mellitus', 'Prediabetes'],
    preparation: [
      'No fasting required',
      'Can eat and drink normally',
      'Take medications as usual',
    ],
    normalRange: [
      {
        component: 'HbA1c',
        male: 'Less than 5.7%',
        female: 'Less than 5.7%',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertCircle', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'Eye', label: 'Blurred vision', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'How is HbA1c different from blood sugar tests?',
        answer:
          'HbA1c measures average glucose over 2-3 months, while blood sugar tests measure glucose at a specific moment. HbA1c is better for long-term assessment.',
      },
      {
        question: 'What HbA1c level means I have diabetes?',
        answer:
          'An HbA1c of 6.5% or higher indicates diabetes. Below 5.7% is normal, 5.7-6.4% indicates prediabetes.',
      },
      {
        question: 'Is fasting required?',
        answer: 'No, fasting is not required for HbA1c testing.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 450, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 500, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 380, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 460, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 550, homeCollection: true, reportTime: '24 hours' },
      { labId: 'shaukat-khanum-lab', price: 580, homeCollection: true, reportTime: '48 hours' },
    ],
    popularTests: ['blood-sugar-fasting', 'blood-sugar-random', 'lipid-profile'],
  },
  {
    id: 'thyroid-profile',
    slug: 'thyroid-profile',
    name: 'Thyroid Function Test (T3, T4, TSH)',
    shortName: 'Thyroid Profile',
    alsoKnownAs: ['TFT', 'Thyroid Panel', 'Thyroid Profile', 'T3 T4 TSH Test', 'Thyroid Hormone Test', 'Thyroid Blood Test'],
    category: 'Thyroid',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Thyroid profile measures T3, T4, and TSH hormones to evaluate thyroid function. It helps diagnose hyperthyroidism, hypothyroidism, and other thyroid disorders.',
    whyPerformed: [
      'Thyroid dysfunction screening',
      'Monitoring thyroid medication',
      'Fatigue investigation',
      'Weight gain or loss',
      'Fertility evaluation',
    ],
    diseases: ['Hypothyroidism', 'Hyperthyroidism', 'Thyroid nodules', 'Goiter'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of thyroid medications',
    ],
    normalRange: [
      {
        component: 'TSH',
        male: '0.4-4.0 mIU/L',
        female: '0.4-4.0 mIU/L',
        shared: true,
      },
      {
        component: 'Free T4',
        male: '8.4-17 pmol/L',
        female: '8.4-17 pmol/L',
        shared: true,
      },
      {
        component: 'Free T3',
        male: '3.5-8.3 pmol/L',
        female: '3.5-8.3 pmol/L',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Weight changes', bgColor: 'bg-orange-100' },
      { icon: 'Thermometer', label: 'Temperature sensitivity', bgColor: 'bg-blue-100' },
      { icon: 'Heart', label: 'Heart palpitations', bgColor: 'bg-pink-100' },
    ],
    faqs: [
      {
        question: 'What is TSH and why is it important?',
        answer:
          'TSH (Thyroid Stimulating Hormone) is produced by the pituitary gland and controls thyroid hormone production. It is the best indicator of thyroid function.',
      },
      {
        question: 'What is the difference between T3 and T4?',
        answer:
          'T3 and T4 are thyroid hormones. T4 is produced directly by the thyroid, while T3 is derived from T4. T3 is more potent and responsible for most thyroid effects.',
      },
      {
        question: 'Do I need to fast?',
        answer: 'No fasting is required for thyroid profile testing.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1200, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 1300, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 950, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 1250, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 1400, homeCollection: true, reportTime: '24 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1500,
        homeCollection: true,
        reportTime: '48 hours',
      },
    ],
    popularTests: ['tsh-only', 'lipid-profile', 'cbc'],
  },
  {
    id: 'tsh-only',
    slug: 'tsh-thyroid-stimulating-hormone',
    name: 'TSH Test (Thyroid Stimulating Hormone)',
    shortName: 'TSH',
    alsoKnownAs: ['TSH Blood Test', 'Thyroid Stimulating Hormone Test', 'Thyroid TSH', 'Thyrotropin Test'],
    category: 'Thyroid',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'TSH test measures thyroid stimulating hormone to screen for thyroid disorders. Abnormal TSH often indicates thyroid dysfunction and warrants further investigation.',
    whyPerformed: [
      'Thyroid screening',
      'Monitoring thyroid medication',
      'Investigating fatigue',
      'Pre-operative assessment',
      'Fertility evaluation',
    ],
    diseases: ['Hypothyroidism', 'Hyperthyroidism'],
    preparation: [
      'No special preparation needed',
      'Can eat and drink normally',
      'Avoid excessive physical activity before test',
    ],
    normalRange: [
      {
        component: 'TSH',
        male: '0.4-4.0 mIU/L',
        female: '0.4-4.0 mIU/L',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Weight gain', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'What does elevated TSH mean?',
        answer:
          'Elevated TSH usually indicates hypothyroidism (underactive thyroid). The thyroid is not producing enough hormones, so the pituitary increases TSH to try to stimulate it.',
      },
      {
        question: 'What does low TSH mean?',
        answer:
          'Low TSH often indicates hyperthyroidism (overactive thyroid) or may occur when taking thyroid hormone supplements.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 600, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 650, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 480, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 620, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 700, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 750, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['thyroid-profile', 'cbc', 'lipid-profile'],
  },
  {
    id: 'lipid-profile',
    slug: 'lipid-profile',
    name: 'Lipid Profile',
    shortName: 'Lipid Profile',
    alsoKnownAs: ['Cholesterol Test', 'Lipid Panel', 'Lipid Test', 'Fat Profile', 'Cholesterol Panel', 'Heart Risk Test'],
    category: 'Biochemistry',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: true,
    description:
      'Lipid profile measures cholesterol and triglycerides to assess cardiovascular risk. It includes total cholesterol, LDL, HDL, and triglycerides.',
    whyPerformed: [
      'Cardiovascular risk assessment',
      'Monitoring cholesterol-lowering medication',
      'Pre-operative evaluation',
      'Routine health screening',
      'Family history of heart disease',
    ],
    diseases: ['Hyperlipidemia', 'Atherosclerosis', 'Coronary artery disease'],
    preparation: [
      'Fast for 12 hours before test',
      'Avoid alcohol for 24 hours',
      'No food or drinks except water',
      'Morning appointment recommended',
    ],
    normalRange: [
      {
        component: 'Total Cholesterol',
        male: 'Less than 200 mg/dL',
        female: 'Less than 200 mg/dL',
        shared: true,
      },
      {
        component: 'LDL Cholesterol',
        male: 'Less than 100 mg/dL',
        female: 'Less than 100 mg/dL',
        shared: true,
      },
      {
        component: 'HDL Cholesterol',
        male: 'Greater than 40 mg/dL',
        female: 'Greater than 50 mg/dL',
      },
      {
        component: 'Triglycerides',
        male: 'Less than 150 mg/dL',
        female: 'Less than 150 mg/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Heart', label: 'Chest pain', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Shortness of breath', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'Why is fasting required?',
        answer:
          'Fasting is required because food, especially fatty foods, can temporarily raise triglyceride levels and affect test accuracy.',
      },
      {
        question: 'What is the difference between LDL and HDL?',
        answer:
          'LDL is "bad" cholesterol that can accumulate in arteries, while HDL is "good" cholesterol that helps remove LDL from arteries.',
      },
      {
        question: 'What is a healthy cholesterol level?',
        answer:
          'Total cholesterol below 200 mg/dL is desirable. LDL should be below 100 mg/dL, and HDL should be above 40 mg/dL for men and 50 mg/dL for women.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 800, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 850, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 650, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 820, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 950, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1000,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['cbc', 'blood-sugar-fasting', 'liver-function'],
  },
  {
    id: 'liver-function',
    slug: 'liver-function-test',
    name: 'Liver Function Test (LFT)',
    shortName: 'LFT',
    alsoKnownAs: ['LFT Test', 'Liver Panel', 'Liver Blood Test', 'Liver Enzymes Test', 'Hepatic Function Panel', 'SGPT SGOT Test'],
    category: 'Liver',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Liver function tests measure enzymes and proteins to assess liver health. They help diagnose liver disease, hepatitis, and monitor liver medication effects.',
    whyPerformed: [
      'Liver disease screening',
      'Monitoring liver medication',
      'Jaundice investigation',
      'Alcohol use assessment',
      'Pre-operative evaluation',
    ],
    diseases: ['Hepatitis', 'Cirrhosis', 'Fatty liver disease', 'Liver cancer'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of medications',
    ],
    normalRange: [
      {
        component: 'ALT (Alanine Aminotransferase)',
        male: 'Up to 40 U/L',
        female: 'Up to 32 U/L',
      },
      {
        component: 'AST (Aspartate Aminotransferase)',
        male: 'Up to 37 U/L',
        female: 'Up to 31 U/L',
      },
      {
        component: 'ALP (Alkaline Phosphatase)',
        male: '44-147 U/L',
        female: '44-147 U/L',
        shared: true,
      },
      {
        component: 'Bilirubin (Total)',
        male: '0.3-1.2 mg/dL',
        female: '0.3-1.2 mg/dL',
        shared: true,
      },
      {
        component: 'Albumin',
        male: '3.5-5.0 g/dL',
        female: '3.5-5.0 g/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertCircle', label: 'Jaundice', bgColor: 'bg-yellow-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertTriangle', label: 'Abdominal pain', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'What do elevated liver enzymes mean?',
        answer:
          'Elevated ALT and AST can indicate liver damage from hepatitis, cirrhosis, or fatty liver disease. Your doctor will interpret results considering your symptoms.',
      },
      {
        question: 'What is the significance of bilirubin?',
        answer:
          'Bilirubin is a byproduct of hemoglobin breakdown. High bilirubin causes jaundice and suggests liver disease or bile duct obstruction.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 950, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 1000, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 750, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 980, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 1100, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1150,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['kidney-function', 'cbc', 'blood-sugar-fasting'],
  },
  {
    id: 'kidney-function',
    slug: 'kidney-function-test',
    name: 'Kidney Function Test (KFT)',
    shortName: 'KFT',
    alsoKnownAs: ['KFT Test', 'RFT Test', 'Renal Function Test', 'Kidney Panel', 'Renal Profile', 'Kidney Blood Test'],
    category: 'Kidney',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Kidney function tests measure creatinine, BUN, and electrolytes to assess kidney health. They help diagnose kidney disease and monitor kidney medication effects.',
    whyPerformed: [
      'Kidney disease screening',
      'Monitoring kidney function in diabetics',
      'Hypertension assessment',
      'Pre-operative evaluation',
      'Medication safety monitoring',
    ],
    diseases: ['Chronic kidney disease', 'Acute kidney injury', 'Kidney stones'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Stay well hydrated',
    ],
    normalRange: [
      {
        component: 'Creatinine',
        male: '0.7-1.3 mg/dL',
        female: '0.6-1.1 mg/dL',
      },
      {
        component: 'BUN (Blood Urea Nitrogen)',
        male: '7-20 mg/dL',
        female: '7-20 mg/dL',
        shared: true,
      },
      {
        component: 'Sodium',
        male: '136-145 mEq/L',
        female: '136-145 mEq/L',
        shared: true,
      },
      {
        component: 'Potassium',
        male: '3.5-5.0 mEq/L',
        female: '3.5-5.0 mEq/L',
        shared: true,
      },
      {
        component: 'Chloride',
        male: '98-107 mEq/L',
        female: '98-107 mEq/L',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertCircle', label: 'Swelling', bgColor: 'bg-orange-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertTriangle', label: 'Urination changes', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'What does elevated creatinine mean?',
        answer:
          'Elevated creatinine suggests reduced kidney function. It is a key marker of kidney disease severity.',
      },
      {
        question: 'What is the BUN/Creatinine ratio?',
        answer:
          'This ratio helps distinguish between different causes of kidney problems. Normal ratio is 10:1 to 20:1.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1100, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 1200, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 850, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 1150, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 1300, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1400,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['liver-function', 'blood-sugar-fasting', 'cbc'],
  },
  {
    id: 'urine-routine',
    slug: 'urine-routine-examination',
    name: 'Urine Test (Routine Examination)',
    shortName: 'Urine RE',
    alsoKnownAs: ['Urine RE', 'Urine DR', 'Urine Analysis', 'Urinalysis', 'Urine Routine', 'Urine Complete Examination'],
    category: 'Biochemistry',
    sampleType: 'Urine (midstream clean catch)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Urine routine examination analyzes urine to detect infections, kidney disease, diabetes, and other metabolic disorders.',
    whyPerformed: [
      'Urinary tract infection screening',
      'Kidney disease detection',
      'Diabetes screening',
      'Routine health checkup',
      'Pre-operative assessment',
    ],
    diseases: ['UTI', 'Kidney disease', 'Diabetes', 'Proteinuria'],
    preparation: [
      'Collect midstream urine in a clean container',
      'First morning sample is preferred',
      'For females: wipe from front to back',
    ],
    normalRange: [
      {
        component: 'Color',
        male: 'Pale to dark yellow',
        female: 'Pale to dark yellow',
        shared: true,
      },
      {
        component: 'Clarity',
        male: 'Clear',
        female: 'Clear',
        shared: true,
      },
      {
        component: 'pH',
        male: '4.5-8.0',
        female: '4.5-8.0',
        shared: true,
      },
      {
        component: 'Protein',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
      {
        component: 'Glucose',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
      {
        component: 'Leukocyte Esterase',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
      {
        component: 'Nitrites',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Burning urination', bgColor: 'bg-orange-100' },
      { icon: 'AlertCircle', label: 'Frequency', bgColor: 'bg-yellow-100' },
    ],
    faqs: [
      {
        question: 'Why is midstream urine preferred?',
        answer:
          'Midstream urine is collected after the initial stream to avoid contamination from the urethra and external genital area.',
      },
      {
        question: 'What does protein in urine indicate?',
        answer:
          'Protein in urine may indicate kidney disease, urinary tract infection, or diabetes. It requires further investigation.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 300, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 320, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 400, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 450, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['cbc', 'kidney-function', 'blood-sugar-fasting'],
  },
  {
    id: 'vitamin-d',
    slug: 'vitamin-d-test',
    name: 'Vitamin D Test (25-Hydroxy)',
    shortName: 'Vitamin D',
    alsoKnownAs: ['25-OH Vitamin D', 'Vitamin D Level Test', 'Vitamin D3 Test', 'Cholecalciferol Test', 'Calcidiol Test'],
    category: 'Vitamins',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Vitamin D test measures 25-hydroxyvitamin D levels to assess vitamin D status. It helps diagnose deficiency and monitor supplementation.',
    whyPerformed: [
      'Vitamin D deficiency screening',
      'Bone health assessment',
      'Immune function evaluation',
      'Calcium absorption assessment',
      'Routine health screening',
    ],
    diseases: ['Vitamin D deficiency', 'Rickets', 'Osteomalacia', 'Osteoporosis'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Morning or afternoon sample is acceptable',
    ],
    normalRange: [
      {
        component: 'Vitamin D (25-OH)',
        male: '30-100 ng/mL',
        female: '30-100 ng/mL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Zap', label: 'Muscle weakness', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Bone pain', bgColor: 'bg-orange-100' },
      { icon: 'AlertTriangle', label: 'Fatigue', bgColor: 'bg-yellow-100' },
    ],
    faqs: [
      {
        question: 'What is the optimal vitamin D level?',
        answer:
          'Most experts recommend levels above 30 ng/mL. Levels below 20 ng/mL indicate deficiency, and above 100 ng/mL may be excessive.',
      },
      {
        question: 'Can I get vitamin D from sunlight?',
        answer:
          'Yes, 10-30 minutes of midday sunlight several times per week can produce adequate vitamin D. However, factors like latitude, season, and skin tone affect production.',
      },
      {
        question: 'What foods contain vitamin D?',
        answer:
          'Fatty fish (salmon, mackerel), egg yolks, mushrooms, and fortified dairy products are good dietary sources.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1100, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 1200, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 900, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 1150, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 1300, homeCollection: true, reportTime: '24 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1400,
        homeCollection: true,
        reportTime: '48 hours',
      },
    ],
    popularTests: ['calcium', 'iron-profile', 'cbc'],
  },
  {
    id: 'vitamin-b12',
    slug: 'vitamin-b12-test',
    name: 'Vitamin B12 Test',
    shortName: 'Vitamin B12',
    alsoKnownAs: ['Cobalamin Test', 'B12 Level Test', 'Vitamin B12 Level', 'Serum B12', 'Cyanocobalamin Test'],
    category: 'Vitamins',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Vitamin B12 test measures cobalamin levels to assess B12 status. It helps diagnose deficiency that can cause anemia and neurological symptoms.',
    whyPerformed: [
      'Vitamin B12 deficiency screening',
      'Anemia investigation',
      'Neurological symptoms evaluation',
      'Pernicious anemia diagnosis',
      'Vegetarian/vegan assessment',
    ],
    diseases: ['Pernicious anemia', 'Megaloblastic anemia', 'B12 deficiency'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of B12 medications',
    ],
    normalRange: [
      {
        component: 'Vitamin B12',
        male: '200-900 pg/mL',
        female: '200-900 pg/mL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertCircle', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'Brain', label: 'Memory problems', bgColor: 'bg-purple-100' },
      { icon: 'AlertTriangle', label: 'Numbness', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'Why is B12 important?',
        answer:
          'B12 is essential for red blood cell formation, DNA synthesis, and nervous system function. Deficiency can cause severe anemia and nerve damage.',
      },
      {
        question: 'Can vegetarians have B12 deficiency?',
        answer:
          'Yes, B12 is primarily found in animal products. Vegetarians and vegans should supplement or eat fortified foods.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1200, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 1300, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 1000, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 1250, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 1400, homeCollection: true, reportTime: '24 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1500,
        homeCollection: true,
        reportTime: '48 hours',
      },
    ],
    popularTests: ['iron-profile', 'cbc', 'folic-acid'],
  },
  {
    id: 'iron-profile',
    slug: 'iron-profile',
    name: 'Iron Profile Test',
    shortName: 'Iron Profile',
    alsoKnownAs: ['Iron Studies', 'Serum Iron Test', 'Iron Panel', 'Iron Blood Test', 'Ferritin Test', 'TIBC Test'],
    category: 'Hematology',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Iron profile measures iron, ferritin, and TIBC to assess iron status. It helps diagnose iron deficiency anemia and iron overload.',
    whyPerformed: [
      'Anemia investigation',
      'Iron deficiency screening',
      'Iron overload assessment',
      'Fatigue investigation',
      'Routine health checkup',
    ],
    diseases: ['Iron deficiency anemia', 'Hemochromatosis', 'Chronic anemia'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Morning collection preferred',
    ],
    normalRange: [
      {
        component: 'Serum Iron',
        male: '60-170 mcg/dL',
        female: '50-150 mcg/dL',
      },
      {
        component: 'Ferritin',
        male: '30-300 ng/mL',
        female: '15-200 ng/mL',
      },
      {
        component: 'TIBC',
        male: '250-400 mcg/dL',
        female: '250-400 mcg/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Shortness of breath', bgColor: 'bg-orange-100' },
      { icon: 'AlertTriangle', label: 'Pale skin', bgColor: 'bg-pink-100' },
    ],
    faqs: [
      {
        question: 'What is ferritin?',
        answer:
          'Ferritin is a protein that stores iron. High ferritin indicates increased iron stores, while low ferritin suggests iron deficiency.',
      },
      {
        question: 'What is TIBC?',
        answer:
          'TIBC (Total Iron Binding Capacity) measures how much iron can be bound by proteins. High TIBC suggests iron deficiency.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1300, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 1400, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 1050, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 1350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 1500, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1600,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['cbc', 'vitamin-b12', 'liver-function'],
  },
  {
    id: 'hepatitis-b',
    slug: 'hepatitis-b-hbsag',
    name: 'Hepatitis B Test (HBsAg)',
    shortName: 'Hepatitis B',
    alsoKnownAs: ['HBsAg Test', 'Hepatitis B Surface Antigen', 'HBV Test', 'Hep B Test', 'Hepatitis B Screening'],
    category: 'Infectious Disease',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Hepatitis B test detects HBsAg (Hepatitis B surface antigen) to screen for active or chronic Hepatitis B infection.',
    whyPerformed: [
      'Hepatitis B screening',
      'Pre-operative assessment',
      'Blood donor screening',
      'Vaccination status assessment',
      'Exposure investigation',
    ],
    diseases: ['Hepatitis B', 'Cirrhosis', 'Liver cancer'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of vaccination history',
    ],
    normalRange: [
      {
        component: 'HBsAg',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Jaundice', bgColor: 'bg-yellow-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Abdominal pain', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'What does positive HBsAg mean?',
        answer:
          'Positive HBsAg indicates Hepatitis B infection. Further tests (HBeAg, anti-HBc) are needed to determine infection stage.',
      },
      {
        question: 'Is Hepatitis B treatable?',
        answer:
          'While no cure exists, antiviral medications can suppress virus replication and prevent complications. Vaccination is highly effective for prevention.',
      },
      {
        question: 'How is Hepatitis B transmitted?',
        answer:
          'Hepatitis B is transmitted through blood, bodily fluids, and mother-to-child transmission. Casual contact does not transmit the virus.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 600, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 650, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 480, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 620, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 700, homeCollection: true, reportTime: '24 hours' },
      { labId: 'shaukat-khanum-lab', price: 750, homeCollection: true, reportTime: '48 hours' },
    ],
    popularTests: ['hepatitis-c', 'liver-function', 'cbc'],
  },
  {
    id: 'hepatitis-c',
    slug: 'hepatitis-c-anti-hcv',
    name: 'Hepatitis C Test (Anti-HCV)',
    shortName: 'Hepatitis C',
    alsoKnownAs: ['Anti-HCV Test', 'HCV Antibody Test', 'Hep C Test', 'Hepatitis C Screening', 'HCV Blood Test'],
    category: 'Infectious Disease',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Hepatitis C test detects anti-HCV antibodies to screen for Hepatitis C infection. It is crucial for blood donor screening and at-risk populations.',
    whyPerformed: [
      'Hepatitis C screening',
      'Blood donor assessment',
      'IV drug use history',
      'Exposure investigation',
      'Pre-operative evaluation',
    ],
    diseases: ['Hepatitis C', 'Cirrhosis', 'Liver cancer'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Blood draws anytime acceptable',
    ],
    normalRange: [
      {
        component: 'Anti-HCV',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Jaundice', bgColor: 'bg-yellow-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
    ],
    faqs: [
      {
        question: 'What does positive anti-HCV mean?',
        answer:
          'Positive anti-HCV indicates HCV exposure. Confirmatory tests (HCV RNA) are needed to determine if active infection is present.',
      },
      {
        question: 'Is Hepatitis C curable?',
        answer:
          'Yes, modern direct-acting antiviral drugs cure Hepatitis C in over 95% of cases with short treatment courses.',
      },
      {
        question: 'How is Hepatitis C transmitted?',
        answer:
          'Hepatitis C is primarily transmitted through blood contact (IV drug use, contaminated blood transfusions). Sexual transmission is rare.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 650, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 700, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 520, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 670, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 750, homeCollection: true, reportTime: '24 hours' },
      { labId: 'shaukat-khanum-lab', price: 800, homeCollection: true, reportTime: '48 hours' },
    ],
    popularTests: ['hepatitis-b', 'liver-function', 'cbc'],
  },
  {
    id: 'uric-acid',
    slug: 'uric-acid-test',
    name: 'Uric Acid Test',
    shortName: 'Uric Acid',
    alsoKnownAs: ['Serum Uric Acid', 'Uric Acid Blood Test', 'Urate Test', 'Gout Test', 'SUA Test'],
    category: 'Biochemistry',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Uric acid test measures uric acid levels to diagnose gout and assess kidney function. High levels can cause painful joints and kidney stones.',
    whyPerformed: [
      'Gout diagnosis and monitoring',
      'Kidney function assessment',
      'Metabolic syndrome evaluation',
      'Cancer chemotherapy monitoring',
      'Routine health screening',
    ],
    diseases: ['Gout', 'Hyperuricemia', 'Kidney stones'],
    preparation: [
      'No special preparation required',
      'Avoid purine-rich foods 24 hours before test',
      'Stay hydrated',
    ],
    normalRange: [
      {
        component: 'Uric Acid',
        male: '3.5-7.2 mg/dL',
        female: '2.6-6.0 mg/dL',
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Joint pain', bgColor: 'bg-red-100' },
      { icon: 'Zap', label: 'Swelling', bgColor: 'bg-orange-100' },
      { icon: 'AlertCircle', label: 'Redness', bgColor: 'bg-pink-100' },
    ],
    faqs: [
      {
        question: 'What causes high uric acid?',
        answer:
          'High uric acid results from increased production (high purine diet, cell breakdown) or decreased excretion (kidney problems). Genetics also play a role.',
      },
      {
        question: 'What foods increase uric acid?',
        answer:
          'Purine-rich foods include red meat, organ meats, seafood, and alcohol (especially beer). Limit these to control uric acid.',
      },
      {
        question: 'Can high uric acid cause kidney disease?',
        answer:
          'Yes, chronic high uric acid can damage kidneys and cause kidney stones. Uric acid deposits (tophi) can form in joints.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 400, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 280, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 370, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 450, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 500, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['kidney-function', 'cbc', 'blood-sugar-fasting'],
  },
  {
    id: 'esr',
    slug: 'esr-erythrocyte-sedimentation-rate',
    name: 'ESR Test (Erythrocyte Sedimentation Rate)',
    shortName: 'ESR',
    alsoKnownAs: ['ESR Blood Test', 'Sed Rate Test', 'Sedimentation Rate', 'Westergren ESR', 'Inflammation Marker Test'],
    category: 'Hematology',
    sampleType: 'Blood (EDTA tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'ESR measures how quickly red blood cells settle in a tube. Elevated ESR indicates inflammation, infection, or autoimmune disease.',
    whyPerformed: [
      'Inflammation assessment',
      'Infection diagnosis',
      'Autoimmune disease evaluation',
      'Cancer screening',
      'Tissue damage assessment',
    ],
    diseases: ['Rheumatoid arthritis', 'Lupus', 'Infection', 'Vasculitis'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Avoid strenuous exercise',
    ],
    normalRange: [
      {
        component: 'ESR',
        male: 'Less than 20 mm/hr',
        female: 'Less than 30 mm/hr',
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Joint pain', bgColor: 'bg-red-100' },
      { icon: 'Thermometer', label: 'Fever', bgColor: 'bg-yellow-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'What does elevated ESR mean?',
        answer:
          'Elevated ESR suggests inflammation or infection. Further tests are needed to identify the cause, as ESR is nonspecific.',
      },
      {
        question: 'Can normal ESR rule out disease?',
        answer:
          'No, normal ESR does not exclude disease. Some conditions have normal ESR despite active inflammation.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 300, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 200, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 270, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 350, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 400, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['crp', 'cbc', 'liver-function'],
  },
  {
    id: 'blood-group',
    slug: 'blood-group-test',
    name: 'Blood Group Test (ABO & Rh)',
    shortName: 'Blood Group',
    alsoKnownAs: ['Blood Typing', 'ABO Blood Group', 'Blood Type Test', 'Rh Factor Test', 'Blood Grouping'],
    category: 'Hematology',
    sampleType: 'Blood (EDTA tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Blood group test determines ABO and Rh blood type. Essential for transfusions, pregnancy, and organ transplantation.',
    whyPerformed: [
      'Pre-operative requirement',
      'Pregnancy assessment',
      'Blood donation',
      'Transfusion preparation',
      'Emergency situations',
    ],
    diseases: [],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Valid for life (blood group does not change)',
    ],
    normalRange: [
      {
        component: 'Blood Groups',
        male: 'O+, O-, A+, A-, B+, B-, AB+, AB-',
        female: 'O+, O-, A+, A-, B+, B-, AB+, AB-',
        shared: true,
      },
    ],
    symptoms: [],
    faqs: [
      {
        question: 'What does Rh+ or Rh- mean?',
        answer:
          'Rh refers to the Rh antigen on red blood cells. Rh+ means present, Rh- means absent. This affects transfusions and pregnancy.',
      },
      {
        question: 'Can my blood type change?',
        answer:
          'No, your blood type does not change throughout your life. It is genetically determined at birth.',
      },
      {
        question: 'Why is blood group important in pregnancy?',
        answer:
          'If mother is Rh- and baby is Rh+, the mother can develop antibodies that harm future pregnancies. This is preventable with treatment.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 300, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 320, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 400, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 450, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['cbc', 'liver-function', 'kidney-function'],
  },
  {
    id: 'dengue-ns1',
    slug: 'dengue-ns1-antigen',
    name: 'Dengue Test (NS1 Antigen)',
    shortName: 'Dengue NS1',
    alsoKnownAs: ['Dengue NS1 Test', 'NS1 Antigen Test', 'Dengue Fever Test', 'Dengue Rapid Test', 'Dengue Screening'],
    category: 'Infectious Disease',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Dengue NS1 antigen test detects dengue virus in the first 5 days of illness. It is crucial for early dengue diagnosis and monitoring.',
    whyPerformed: [
      'Acute dengue fever diagnosis',
      'Early symptom investigation',
      'Outbreak screening',
      'Fever of unknown origin',
    ],
    diseases: ['Dengue fever', 'Dengue hemorrhagic fever'],
    preparation: [
      'No special preparation required',
      'Test during acute phase (first 5 days)',
      'Can eat and drink normally',
    ],
    normalRange: [
      {
        component: 'NS1 Antigen',
        male: 'Negative',
        female: 'Negative',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Thermometer', label: 'High fever', bgColor: 'bg-red-100' },
      { icon: 'AlertTriangle', label: 'Muscle pain', bgColor: 'bg-orange-100' },
      { icon: 'AlertCircle', label: 'Headache', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'When should NS1 test be done?',
        answer:
          'NS1 test is most accurate during the first 5 days of dengue fever. After 5 days, antibody tests (IgM) become more reliable.',
      },
      {
        question: 'What does positive NS1 mean?',
        answer:
          'Positive NS1 indicates acute dengue infection. The patient should be monitored for progression to dengue hemorrhagic fever.',
      },
      {
        question: 'Can dengue be treated?',
        answer:
          'There is no specific dengue cure. Treatment is supportive: rest, fluids, and monitoring. Severe cases require hospitalization.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 800, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 900, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 650, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 850, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 1000, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 1100, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['dengue-igm', 'cbc', 'crp'],
  },
  {
    id: 'serum-creatinine',
    slug: 'serum-creatinine',
    name: 'Serum Creatinine Test',
    shortName: 'Creatinine',
    alsoKnownAs: ['Creatinine Blood Test', 'Serum Creatinine Level', 'Kidney Creatinine', 'S. Creatinine', 'Renal Creatinine Test'],
    category: 'Kidney',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Serum creatinine measures kidney function. It is a key marker for detecting kidney disease and monitoring kidney health.',
    whyPerformed: [
      'Kidney function assessment',
      'Chronic kidney disease monitoring',
      'Medication safety evaluation',
      'Diabetic complication screening',
      'Pre-operative evaluation',
    ],
    diseases: ['Chronic kidney disease', 'Acute kidney injury'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Morning collection preferred',
    ],
    normalRange: [
      {
        component: 'Serum Creatinine',
        male: '0.7-1.3 mg/dL',
        female: '0.6-1.1 mg/dL',
      },
    ],
    symptoms: [
      { icon: 'AlertCircle', label: 'Swelling', bgColor: 'bg-orange-100' },
      { icon: 'Zap', label: 'Fatigue', bgColor: 'bg-red-100' },
      { icon: 'AlertTriangle', label: 'Urination changes', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'What does elevated creatinine mean?',
        answer:
          'Elevated creatinine indicates reduced kidney function. The level correlates with the degree of kidney disease.',
      },
      {
        question: 'What is the difference between creatinine and BUN?',
        answer:
          'Both measure kidney function, but creatinine is more reliable as it is produced at a constant rate. BUN fluctuates with diet and hydration.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 300, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 250, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 320, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 400, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 450, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['kidney-function', 'blood-sugar-fasting', 'urine-routine'],
  },
  {
    id: 'calcium',
    slug: 'calcium-test',
    name: 'Calcium Blood Test (Serum)',
    shortName: 'Calcium',
    alsoKnownAs: ['Serum Calcium', 'Ca Test', 'Calcium Level Test', 'Total Calcium', 'Blood Calcium Test'],
    category: 'Biochemistry',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Calcium test measures serum calcium for bone health assessment and endocrine function evaluation.',
    whyPerformed: [
      'Bone health assessment',
      'Parathyroid disorder screening',
      'Vitamin D deficiency investigation',
      'Kidney disease evaluation',
      'Muscle and nerve function assessment',
    ],
    diseases: ['Hypocalcemia', 'Hypercalcemia', 'Osteoporosis'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Inform lab of calcium supplement use',
    ],
    normalRange: [
      {
        component: 'Total Calcium',
        male: '8.5-10.2 mg/dL',
        female: '8.5-10.2 mg/dL',
        shared: true,
      },
      {
        component: 'Ionized Calcium',
        male: '4.5-5.3 mg/dL',
        female: '4.5-5.3 mg/dL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Muscle cramps', bgColor: 'bg-orange-100' },
      { icon: 'AlertCircle', label: 'Numbness', bgColor: 'bg-purple-100' },
      { icon: 'Zap', label: 'Weakness', bgColor: 'bg-red-100' },
    ],
    faqs: [
      {
        question: 'What does low calcium indicate?',
        answer:
          'Low calcium may indicate vitamin D deficiency, hypoparathyroidism, or kidney disease. It requires further investigation.',
      },
      {
        question: 'What does high calcium indicate?',
        answer:
          'High calcium may indicate hyperparathyroidism, cancer, or excessive vitamin D intake. It requires medical evaluation.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 350, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 400, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 280, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 370, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 450, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 500, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['vitamin-d', 'phosphorus', 'kidney-function'],
  },
  {
    id: 'troponin-i',
    slug: 'troponin-i-cardiac',
    name: 'Troponin I Test (Cardiac Marker)',
    shortName: 'Troponin I',
    alsoKnownAs: ['Cardiac Troponin Test', 'Troponin Blood Test', 'Heart Attack Test', 'cTnI Test', 'Cardiac Marker Test'],
    category: 'Cardiac',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'Troponin I is a cardiac biomarker that detects heart muscle damage. It is essential for acute myocardial infarction diagnosis.',
    whyPerformed: [
      'Heart attack diagnosis',
      'Chest pain evaluation',
      'Cardiac risk assessment',
      'Post-operative cardiac monitoring',
    ],
    diseases: ['Myocardial infarction', 'Cardiac injury', 'Heart failure'],
    preparation: [
      'No special preparation required',
      'Inform lab of current symptoms',
      'Multiple draws may be needed',
    ],
    normalRange: [
      {
        component: 'Troponin I',
        male: 'Less than 0.04 ng/mL',
        female: 'Less than 0.04 ng/mL',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Heart', label: 'Chest pain', bgColor: 'bg-red-100' },
      { icon: 'AlertCircle', label: 'Shortness of breath', bgColor: 'bg-orange-100' },
      { icon: 'AlertTriangle', label: 'Sweating', bgColor: 'bg-yellow-100' },
    ],
    faqs: [
      {
        question: 'What does elevated troponin mean?',
        answer:
          'Elevated troponin indicates heart muscle damage. It can result from heart attack, myocarditis, or other cardiac conditions.',
      },
      {
        question: 'How quickly does troponin rise?',
        answer:
          'Troponin begins rising 2-4 hours after heart muscle damage, peaks at 24-48 hours, and remains elevated for 7-14 days.',
      },
      {
        question: 'Is troponin specific for heart attack?',
        answer:
          'Troponin indicates cardiac injury but is not specific for heart attack. Other conditions like myocarditis can elevate troponin.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1100, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 1200, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 900, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 1150, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 1300, homeCollection: true, reportTime: '12 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1400,
        homeCollection: true,
        reportTime: '24 hours',
      },
    ],
    popularTests: ['crp', 'lipid-profile', 'cbc'],
  },
  {
    id: 'crp',
    slug: 'crp-c-reactive-protein',
    name: 'CRP Test (C-Reactive Protein)',
    shortName: 'CRP',
    alsoKnownAs: ['C-Reactive Protein Test', 'CRP Blood Test', 'hs-CRP', 'High-Sensitivity CRP', 'Inflammation Test'],
    category: 'Biochemistry',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24 hours',
    fastingRequired: false,
    description:
      'CRP measures C-reactive protein to assess inflammation in the body. High CRP indicates infection, inflammation, or cardiovascular risk.',
    whyPerformed: [
      'Infection assessment',
      'Inflammation monitoring',
      'Cardiovascular risk evaluation',
      'Autoimmune disease diagnosis',
      'Post-operative monitoring',
    ],
    diseases: ['Infection', 'Rheumatoid arthritis', 'Cardiovascular disease'],
    preparation: [
      'No special preparation required',
      'Can eat and drink normally',
      'Avoid stress before test',
    ],
    normalRange: [
      {
        component: 'CRP',
        male: 'Less than 3.0 mg/L',
        female: 'Less than 3.0 mg/L',
        shared: true,
      },
    ],
    symptoms: [
      { icon: 'Thermometer', label: 'Fever', bgColor: 'bg-red-100' },
      { icon: 'AlertTriangle', label: 'Infection signs', bgColor: 'bg-orange-100' },
      { icon: 'AlertCircle', label: 'Joint pain', bgColor: 'bg-purple-100' },
    ],
    faqs: [
      {
        question: 'What does elevated CRP mean?',
        answer:
          'Elevated CRP indicates inflammation or infection. It is nonspecific and requires clinical correlation for diagnosis.',
      },
      {
        question: 'Can CRP be used for heart disease?',
        answer:
          'High-sensitivity CRP is used for cardiovascular risk assessment. Elevated CRP indicates increased risk of heart disease and stroke.',
      },
      {
        question: 'How quickly does CRP change?',
        answer:
          'CRP rises within 4-6 hours of infection or inflammation and falls quickly with treatment. It is useful for monitoring response to therapy.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 400, homeCollection: true, reportTime: '24 hours' },
      { labId: 'chughtai-lab', price: 450, homeCollection: true, reportTime: '24 hours' },
      { labId: 'excel-labs', price: 320, homeCollection: true, reportTime: '24 hours' },
      { labId: 'essa-lab', price: 420, homeCollection: true, reportTime: '24 hours' },
      { labId: 'idc-lab', price: 500, homeCollection: true, reportTime: '12 hours' },
      { labId: 'shaukat-khanum-lab', price: 550, homeCollection: true, reportTime: '24 hours' },
    ],
    popularTests: ['esr', 'cbc', 'liver-function'],
  },
  {
    id: 'prolactin',
    slug: 'prolactin-test',
    name: 'Prolactin Test (Serum)',
    shortName: 'Prolactin',
    alsoKnownAs: ['Serum Prolactin', 'PRL Test', 'Prolactin Level Test', 'Prolactin Hormone Test', 'Hyperprolactinemia Test'],
    category: 'Hormones',
    sampleType: 'Blood (plain tube)',
    homeCollection: true,
    reportTime: '24-48 hours',
    fastingRequired: false,
    description:
      'Prolactin test measures prolactin hormone to diagnose pituitary disorders, infertility, and galactorrhea.',
    whyPerformed: [
      'Infertility evaluation',
      'Irregular periods assessment',
      'Pituitary tumor screening',
      'Galactorrhea investigation',
      'Medication side effect assessment',
    ],
    diseases: ['Prolactinoma', 'Hypogonadism', 'Infertility'],
    preparation: [
      'Early morning sample preferred',
      'Avoid stress and exercise before test',
      'Inform lab of medications',
    ],
    normalRange: [
      {
        component: 'Prolactin',
        male: '2-18 ng/mL',
        female: '2-29 ng/mL',
      },
    ],
    symptoms: [
      { icon: 'AlertTriangle', label: 'Irregular periods', bgColor: 'bg-purple-100' },
      { icon: 'AlertCircle', label: 'Infertility', bgColor: 'bg-pink-100' },
      { icon: 'Zap', label: 'Galactorrhea', bgColor: 'bg-orange-100' },
    ],
    faqs: [
      {
        question: 'What does elevated prolactin mean?',
        answer:
          'Elevated prolactin may indicate a pituitary tumor (prolactinoma), pituitary stalk damage, or medications that affect prolactin.',
      },
      {
        question: 'Can elevated prolactin cause infertility?',
        answer:
          'Yes, high prolactin suppresses gonadotropins and can cause anovulation in women and erectile dysfunction in men.',
      },
      {
        question: 'What medications increase prolactin?',
        answer:
          'Antipsychotics, antidepressants, metoclopramide, and antihypertensives can elevate prolactin.',
      },
    ],
    labPrices: [
      { labId: 'marham-lab', price: 1000, homeCollection: true, reportTime: '48 hours' },
      { labId: 'chughtai-lab', price: 1100, homeCollection: true, reportTime: '48 hours' },
      { labId: 'excel-labs', price: 800, homeCollection: true, reportTime: '48 hours' },
      { labId: 'essa-lab', price: 1050, homeCollection: true, reportTime: '48 hours' },
      { labId: 'idc-lab', price: 1200, homeCollection: true, reportTime: '24 hours' },
      {
        labId: 'shaukat-khanum-lab',
        price: 1300,
        homeCollection: true,
        reportTime: '48 hours',
      },
    ],
    popularTests: ['thyroid-profile', 'fsh-lh', 'testosterone'],
  },
];

export const testsMap = new Map(labTests.map((test) => [test.slug, test]));

export function getTestBySlug(slug: string): LabTest | undefined {
  return testsMap.get(slug);
}

export function getTestsByCategory(category: string): LabTest[] {
  return labTests.filter((test) => test.category === category);
}

export function getTestsByIds(ids: string[]): LabTest[] {
  return ids
    .map((id) => labTests.find((test) => test.slug === id))
    .filter((test) => test !== undefined) as LabTest[];
}

export const categories: string[] = [
  'Hematology',
  'Biochemistry',
  'Thyroid',
  'Diabetes',
  'Liver',
  'Kidney',
  'Cardiac',
  'Infectious Disease',
  'Vitamins',
  'Hormones',
  'Allergy',
];
