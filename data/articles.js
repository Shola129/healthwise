export const ARTICLES = [
  {
    slug: 'malaria',
    title: 'Malaria',
    category: 'conditions',
    categoryLabel: 'Diseases & Conditions',
    excerpt: 'An overview of malaria, its causes, symptoms, prevention and when to seek care.',
    icon: '🦟',
    published: '2024-01-15',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 6,
    sources: [
      { label: 'World Health Organization — Malaria', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
      { label: 'CDC — Malaria', url: 'https://www.cdc.gov/malaria/' },
      { label: 'NHS — Malaria', url: 'https://www.nhs.uk/conditions/malaria/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Malaria is a life-threatening disease caused by parasites that are transmitted to people through the bites of infected female Anopheles mosquitoes. It is preventable and curable. According to the World Health Organization, malaria remains a major public health concern, particularly in tropical and subtropical regions.' },
      { id: 'causes', title: 'Causes & risk factors', content: 'Malaria is caused by Plasmodium parasites. Transmission occurs primarily through the bite of infected Anopheles mosquitoes. Risk factors include travel to or residence in endemic areas, lack of preventive measures such as insecticide-treated nets, and weakened immunity.' },
      { id: 'symptoms', title: 'Common signs and symptoms', content: 'Common symptoms include fever, chills, headache, muscle aches, fatigue, nausea and vomiting. Symptoms typically appear 10–15 days after the infectious mosquito bite. Severe malaria can cause confusion, seizures, difficulty breathing and organ failure.' },
      { id: 'prevention', title: 'Prevention', content: 'Prevention includes using insecticide-treated mosquito nets, applying insect repellent, wearing protective clothing, using indoor residual spraying where appropriate, and taking antimalarial medication as prescribed for travel to high-risk areas.' },
      { id: 'diagnosis', title: 'Diagnosis', content: 'Diagnosis is confirmed by a healthcare professional using a rapid diagnostic test or microscopic examination of blood samples.' },
      { id: 'treatment', title: 'General treatment information', content: 'Treatment depends on the type of malaria, severity and local resistance patterns. Antimalarial medications are prescribed by healthcare professionals. Early diagnosis and treatment reduce the risk of severe illness and death.' },
      { id: 'seek-care', title: 'When to seek medical attention', content: 'Seek medical attention promptly if you develop fever after visiting or living in a malaria-endemic area. Severe symptoms such as confusion, seizures or difficulty breathing require immediate emergency care.' }
    ],
    faq: [
      { q: 'Is malaria contagious?', a: 'Malaria does not spread from person to person like a cold. It is transmitted through the bite of infected mosquitoes, and rarely through blood transfusion, organ transplant, or from mother to baby.' },
      { q: 'Can malaria be prevented?', a: 'Yes. Insecticide-treated nets, repellents, protective clothing and antimalarial medication for high-risk travel significantly reduce the risk.' }
    ]
  },
  {
    slug: 'diabetes',
    title: 'Diabetes',
    category: 'conditions',
    categoryLabel: 'Diseases & Conditions',
    excerpt: 'Understanding diabetes types, risk factors, symptoms and management principles.',
    icon: '🩸',
    published: '2024-02-10',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 7,
    sources: [
      { label: 'WHO — Diabetes', url: 'https://www.who.int/news-room/fact-sheets/detail/diabetes' },
      { label: 'CDC — Diabetes Basics', url: 'https://www.cdc.gov/diabetes/basics/' },
      { label: 'NHS — Diabetes', url: 'https://www.nhs.uk/conditions/diabetes/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Diabetes is a chronic condition that occurs when the body cannot produce enough insulin or cannot effectively use the insulin it produces. Insulin regulates blood glucose. Over time, elevated blood glucose can damage the heart, blood vessels, eyes, kidneys and nerves.' },
      { id: 'types', title: 'Types of diabetes', content: 'The most common types are type 1 diabetes (the body does not produce insulin), type 2 diabetes (the body does not use insulin effectively), and gestational diabetes (occurring during pregnancy).' },
      { id: 'risk', title: 'Risk factors', content: 'Risk factors for type 2 diabetes include family history, excess body weight, physical inactivity, unhealthy diet and increasing age. Risk factors for type 1 diabetes are less well understood.' },
      { id: 'symptoms', title: 'Common symptoms', content: 'Symptoms include increased thirst, frequent urination, extreme fatigue, blurred vision, unintended weight loss and slow-healing wounds. Some people with type 2 diabetes have no symptoms at diagnosis.' },
      { id: 'prevention', title: 'Prevention', content: 'Healthy eating, regular physical activity, maintaining a healthy body weight, and avoiding tobacco use reduce the risk of type 2 diabetes.' },
      { id: 'seek-care', title: 'When to seek medical attention', content: 'Seek medical attention if you experience symptoms of very high or very low blood sugar, such as confusion, rapid breathing, fruity-smelling breath, or loss of consciousness. These require immediate emergency care.' }
    ],
    faq: [
      { q: 'Can type 2 diabetes be prevented?', a: 'Healthy lifestyle habits — balanced diet, regular activity, maintaining a healthy weight — significantly reduce the risk of type 2 diabetes.' },
      { q: 'Is diabetes curable?', a: 'Diabetes is a chronic condition. Type 2 diabetes can sometimes go into remission with significant lifestyle changes, but it requires ongoing management and monitoring.' }
    ]
  },
  {
    slug: 'hypertension',
    title: 'Hypertension (High Blood Pressure)',
    category: 'conditions',
    categoryLabel: 'Diseases & Conditions',
    excerpt: 'What high blood pressure is, why it matters and how it is managed.',
    icon: '❤️',
    published: '2024-03-05',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 6,
    sources: [
      { label: 'WHO — Hypertension', url: 'https://www.who.int/news-room/fact-sheets/detail/hypertension' },
      { label: 'CDC — High Blood Pressure', url: 'https://www.cdc.gov/high-blood-pressure/' },
      { label: 'NHS — High blood pressure', url: 'https://www.nhs.uk/conditions/high-blood-pressure-hypertension/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Hypertension, or high blood pressure, is a condition in which blood pressure in the arteries is persistently elevated. It is a major risk factor for heart disease, stroke, kidney disease and other serious conditions.' },
      { id: 'risk', title: 'Risk factors', content: 'Risk factors include family history, age, excess body weight, physical inactivity, high salt intake, excess alcohol consumption and tobacco use.' },
      { id: 'symptoms', title: 'Symptoms', content: 'Hypertension is often called the "silent killer" because it usually has no symptoms. Some people experience headaches, shortness of breath or nosebleeds, but these are not specific.' },
      { id: 'prevention', title: 'Prevention', content: 'Reducing salt intake, eating a balanced diet, exercising regularly, maintaining a healthy weight, limiting alcohol, and avoiding tobacco use all help prevent and manage hypertension.' },
      { id: 'seek-care', title: 'When to seek medical attention', content: 'Seek emergency care if you experience severe headache, chest pain, difficulty breathing, vision changes or confusion — signs of a hypertensive crisis.' }
    ],
    faq: [
      { q: 'Can hypertension be cured?', a: 'Hypertension is typically a lifelong condition. It can be managed effectively with lifestyle changes and, where prescribed, medication.' },
      { q: 'How often should I check my blood pressure?', a: 'Adults should have their blood pressure checked regularly. Ask your healthcare provider how often is appropriate for you.' }
    ]
  },
  {
    slug: 'asthma',
    title: 'Asthma',
    category: 'conditions',
    categoryLabel: 'Diseases & Conditions',
    excerpt: 'Asthma symptoms, triggers and management education.',
    icon: '🫁',
    published: '2024-03-20',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 5,
    sources: [
      { label: 'WHO — Asthma', url: 'https://www.who.int/news-room/fact-sheets/detail/asthma' },
      { label: 'CDC — Asthma', url: 'https://www.cdc.gov/asthma/' },
      { label: 'NHS — Asthma', url: 'https://www.nhs.uk/conditions/asthma/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Asthma is a chronic lung condition in which airways become inflamed, narrow and produce extra mucus, making breathing difficult.' },
      { id: 'triggers', title: 'Common triggers', content: 'Triggers include allergens (dust mites, pollen, animal dander), air pollution, smoke, cold air, respiratory infections and exercise in some people.' },
      { id: 'symptoms', title: 'Symptoms', content: 'Common symptoms are wheezing, shortness of breath, chest tightness and coughing, particularly at night or early morning.' },
      { id: 'management', title: 'Management principles', content: 'Management usually involves identifying triggers and using prescribed medication such as inhalers. People with asthma should have a personalised action plan from their healthcare provider.' },
      { id: 'seek-care', title: 'When to seek medical attention', content: 'Seek emergency care if you have severe difficulty breathing, your lips or fingers turn blue, you cannot speak in full sentences, or your rescue inhaler is not helping.' }
    ],
    faq: [
      { q: 'Is asthma curable?', a: 'Asthma is usually a lifelong condition. With proper management, most people with asthma can live active, healthy lives.' }
    ]
  },
  {
    slug: 'headache',
    title: 'Headache',
    category: 'symptoms',
    categoryLabel: 'Symptoms Guide',
    excerpt: 'Common causes of headache and warning signs that require medical attention.',
    icon: '🤕',
    published: '2024-04-01',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 5,
    sources: [
      { label: 'NHS — Headaches', url: 'https://www.nhs.uk/conditions/headaches/' },
      { label: 'MedlinePlus — Headache', url: 'https://medlineplus.gov/headache.html' },
      { label: 'WHO — Headache disorders', url: 'https://www.who.int/news-room/fact-sheets/detail/headache-disorders' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Headache is one of the most common health complaints. Most headaches are not caused by serious illness, but some require medical attention.' },
      { id: 'causes', title: 'Possible general causes', content: 'Common causes include tension, dehydration, lack of sleep, stress, eye strain, hunger, caffeine withdrawal and infections. Recurrent headaches may be migraines or tension-type headaches.' },
      { id: 'warning', title: 'Warning signs', content: 'Seek urgent medical attention if a headache is sudden and severe, follows a head injury, is accompanied by fever and stiff neck, is accompanied by confusion or vision changes, or worsens steadily over days.' }
    ],
    faq: [
      { q: 'When should I see a doctor about a headache?', a: 'If headaches are frequent, interfere with daily life, or are accompanied by warning signs such as sudden severe pain, fever and stiff neck, seek medical advice.' }
    ]
  },
  {
    slug: 'fever',
    title: 'Fever',
    category: 'symptoms',
    categoryLabel: 'Symptoms Guide',
    excerpt: 'Fever is a common sign of infection. Learn about causes and when to seek care.',
    icon: '🌡️',
    published: '2024-04-05',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 5,
    sources: [
      { label: 'NHS — Fever in adults', url: 'https://www.nhs.uk/conditions/fever-in-adults/' },
      { label: 'MedlinePlus — Fever', url: 'https://medlineplus.gov/fever.html' },
      { label: 'WHO — Fever', url: 'https://www.who.int/health-topics/fever' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Fever is a temporary increase in body temperature, often due to an infection. It is a common sign that the body is fighting illness.' },
      { id: 'causes', title: 'Causes', content: 'Fever can be caused by viral or bacterial infections, heat exhaustion, some medications, inflammatory conditions and vaccinations.' },
      { id: 'warning', title: 'When to seek care', content: 'Seek medical attention for high fever, fever lasting more than 3 days, fever in a newborn, or fever accompanied by severe headache, stiff neck, confusion or difficulty breathing.' }
    ],
    faq: [
      { q: 'Is fever dangerous?', a: 'Most fevers are not dangerous and are part of the body\'s response to infection. However, certain fevers — especially in newborns, or with warning signs — require medical attention.' }
    ]
  },
  {
    slug: 'healthy-eating',
    title: 'Healthy Eating Basics',
    category: 'nutrition',
    categoryLabel: 'Nutrition',
    excerpt: 'Guidance on balanced eating, food groups and hydration.',
    icon: '🥗',
    published: '2024-05-01',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 6,
    sources: [
      { label: 'WHO — Healthy diet', url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet' },
      { label: 'NHS — Eat well', url: 'https://www.nhs.uk/live-well/eat-well/' },
      { label: 'FAO — Sustainable healthy diets', url: 'https://www.fao.org/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'A healthy diet helps protect against malnutrition and non-communicable diseases such as diabetes, heart disease and stroke.' },
      { id: 'groups', title: 'Food groups', content: 'A balanced diet includes fruits, vegetables, grains (especially whole grains), proteins (legumes, fish, meat, eggs), dairy or alternatives, and healthy fats. Many traditional African foods — including beans, lentils, leafy greens, millet, sorghum, sweet potatoes, plantains and fish — fit well within healthy eating patterns.' },
      { id: 'hydration', title: 'Hydration', content: 'Water is the best choice for hydration. Adequate water intake supports many body functions. Needs vary by body size, climate and activity level.' },
      { id: 'safety', title: 'Food safety', content: 'Wash hands, keep food clean, cook thoroughly, separate raw and cooked food, and keep food at safe temperatures. These practices reduce the risk of foodborne illness.' }
    ],
    faq: [
      { q: 'How much water should I drink?', a: 'Water needs vary. The Water Intake Calculator on this site gives an educational estimate based on body weight and activity level.' }
    ]
  },
  {
    slug: 'physical-activity',
    title: 'Physical Activity and Exercise',
    category: 'fitness',
    categoryLabel: 'Fitness & Wellness',
    excerpt: 'Why physical activity matters and how to get moving safely.',
    icon: '🏃',
    published: '2024-05-10',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 5,
    sources: [
      { label: 'WHO — Physical activity', url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity' },
      { label: 'CDC — Physical Activity Basics', url: 'https://www.cdc.gov/physical-activity-basics/' },
      { label: 'NHS — Exercise', url: 'https://www.nhs.uk/live-well/exercise/' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Regular physical activity improves cardiovascular health, supports mental wellbeing, helps maintain a healthy weight and reduces the risk of many chronic diseases.' },
      { id: 'types', title: 'Types of activity', content: 'A balanced routine includes aerobic activity (walking, cycling, dancing), strength training at least twice weekly, and flexibility or balance exercises.' },
      { id: 'start', title: 'Getting started', content: 'Start with what you can do. A brisk walk of 20–30 minutes most days is a meaningful beginning. Build up gradually and consult a healthcare provider if you have a medical condition.' }
    ],
    faq: [
      { q: 'How much exercise do adults need?', a: 'The WHO recommends at least 150 minutes of moderate-intensity activity per week for adults, along with muscle-strengthening activities on two or more days per week.' }
    ]
  },
  {
    slug: 'first-aid-basics',
    title: 'First Aid Basics: Cuts, Burns and Bleeding',
    category: 'first-aid',
    categoryLabel: 'First Aid',
    excerpt: 'Basic first aid for minor injuries. Emergency situations require professional help immediately.',
    icon: '🩹',
    published: '2024-05-20',
    reviewed: '2024-06-01',
    reviewedBy: 'Sources-checked educational content',
    readingTime: 5,
    sources: [
      { label: 'NHS — First aid', url: 'https://www.nhs.uk/conditions/first-aid/' },
      { label: 'Red Cross — First Aid', url: 'https://www.redcross.org/take-a-class/first-aid' },
      { label: 'WHO — Emergency care', url: 'https://www.who.int/health-topics/emergency-care' }
    ],
    sections: [
      { id: 'overview', title: 'Overview', content: 'Basic first aid can help manage minor injuries until medical help is available. This information is educational only and does not replace proper first-aid training.' },
      { id: 'cuts', title: 'Minor cuts and wounds', content: 'Wash hands. Clean the wound with clean water. Apply gentle pressure if bleeding. Cover with a clean dressing. Seek medical attention for deep or dirty wounds, or wounds that do not stop bleeding.' },
      { id: 'burns', title: 'Minor burns', content: 'Cool the burn under cool running water for at least 20 minutes. Do not apply ice, butter or ointments. Cover loosely with a clean, non-fluffy dressing.' },
      { id: 'nosebleed', title: 'Nosebleeds', content: 'Sit upright and lean slightly forward. Pinch the soft part of the nose for 10 minutes. Seek medical attention if bleeding is heavy, lasts more than 20 minutes, or follows a head injury.' },
      { id: 'emergency', title: 'When to call emergency services', content: 'Call emergency services for severe bleeding that cannot be stopped, difficulty breathing, chest pain, loss of consciousness, seizures, or severe burns.' }
    ],
    faq: [
      { q: 'Is this a substitute for first aid training?', a: 'No. This information is educational only. Proper first aid training from a recognised organisation is strongly recommended.' }
    ]
  }
];
