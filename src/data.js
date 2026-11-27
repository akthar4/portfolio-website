export const CATEGORIES = ['All', 'Automation', 'AI & data', 'Cloud', 'Mobile & web', 'Product', 'Community'];

export const PROJECTS = [
  {
    id: 'order-bot',
    shotKind: 'wide',
    shots: [{"src": "./shots/order-bot-1.webp", "alt": "The robot's UiPath dependencies: UI automation, Excel, Word, Mail, Web API (Twilio) and System activities"}],
    title: 'Baking Order Bot',
    year: '2026',
    context: 'Robotic Process Automation module',
    cats: ['Automation'],
    stack: ['UiPath', 'Orchestrator', 'Excel', 'Word', 'Outlook', 'Twilio API'],
    figure: '5',
    figureLabel: 'apps in one robot run',
    summary: 'Turns a Microsoft Forms order into a priced Excel record, a PDF receipt, a confirmation email and an SMS alert, with no manual steps',
    problem: 'A home baking business took orders through Microsoft Forms, then did everything else by hand: reading each response, working out the price, typing it into Excel, writing a receipt, emailing the customer and alerting the baker. Retyping caused pricing mistakes and email typos, and confirmations waited whenever the baker was busy.',
    built: [
      'Reads the newest response using the stable QuestionId attribute, not the class names Forms regenerates on every build, wrapped in a Retry Scope for slow page loads.',
      'Validates all four answers and checks the email format before anything is processed.',
      'Stores the last processed response count, so re-runs and retries never process the same order twice.',
      'Reads the price list into a DataTable and queries it by flavour and size, so Excel drives the receipt and email.',
      'Puts Excel, PDF, email and SMS in separate Try Catch blocks: one failure is logged with its cause and the other stages still run.',
      'Triggered from Orchestrator through an API trigger.'
    ],
    next: 'Trigger from the Forms data instead of reading the screen, and move orders into an Orchestrator queue so each one is retried and reported on its own.',
    links: [{ label: 'Watch the demo', href: 'https://youtu.be/Mqbg3szpYSk' }]
  },
  {
    id: 'medisafe',
    shotKind: 'wide',
    shots: [{"src": "./shots/medisafe-1.webp", "alt": "Home page, served over HTTPS through CloudFront"}, {"src": "./shots/medisafe-2.webp", "alt": "Identify: Panadol matched at 95.3% confidence, with dosage and food instructions"}, {"src": "./shots/medisafe-3.webp", "alt": "The same result with the interface switched to Mandarin"}, {"src": "./shots/medisafe-4.webp", "alt": "Scan Prescription: a pharmacy label parsed into medication, instruction, warning, date and hospital"}, {"src": "./shots/medisafe-5.webp", "alt": "Dose history shared by patient and caregiver, saved to MySQL on RDS"}, {"src": "./shots/medisafe-6.webp", "alt": "SMS reminders through Amazon SNS, with create, edit and delete"}, {"src": "./shots/medisafe-7.webp", "alt": "Rekognition Custom Labels evaluation for the three trained medications"}, {"src": "./shots/medisafe-8.webp", "alt": "The single Node.js Lambda behind API Gateway that serves every route"}],
    title: 'MediSafe',
    year: 'Aug 2026',
    context: 'Cloud Technologies for AI module',
    cats: ['Cloud', 'AI & data'],
    stack: ['AWS Lambda', 'Rekognition', 'API Gateway', 'RDS MySQL', 'Cognito', 'Polly', 'Translate', 'SNS', 'CloudFront'],
    figure: '10',
    figureLabel: 'AWS services behind one Lambda',
    summary: 'Identifies a medication from a photo or live camera, then reads out its dosage and warnings in English, Mandarin, Malay or Tamil',
    problem: 'Older adults often manage five or more prescriptions, with dosage text printed small, tablets that look alike, and a caregiver giving the medicine. MediSafe targets identification, comprehension and adherence.',
    built: [
      'Identification combines a trained Rekognition Custom Labels model with DetectLabels and DetectText, then looks up purpose, dosage, food instructions and warnings in MySQL. If no known medication is in frame, it says so instead of guessing.',
      'Scans pharmacy labels and parses them into medication, instruction, warning, date and pharmacy.',
      'Reads content aloud with Polly and translates it with Amazon Translate.',
      'Shared dose history for patient and caregiver, plus SMS reminders through SNS.',
      'Cognito owns identity: no passwords in the database, and every protected route verifies the token first. MySQL access uses a least-privilege user over TLS; photos go to a private bucket.'
    ],
    next: 'The lab account had no NAT gateway, so Lambda runs outside a VPC to keep reaching Rekognition, Polly and SNS. In production I would put it in a VPC with endpoints and close the public database endpoint.',
    links: []
  },
  {
    id: 'cancer-model',
    shotKind: 'wide',
    shots: [{"src": "./shots/cancer-model-1.webp", "alt": "Project deck: which patients need the expensive test"}, {"src": "./shots/cancer-model-2.webp", "alt": "The decision after diagnosis"}, {"src": "./shots/cancer-model-3.webp", "alt": "What separates the two groups, and what it costs"}, {"src": "./shots/cancer-model-4.webp", "alt": "Real registry data, verified before modelling"}, {"src": "./shots/cancer-model-5.webp", "alt": "The leakage feature I removed"}, {"src": "./shots/cancer-model-6.webp", "alt": "Five iterations, one held-out test"}, {"src": "./shots/cancer-model-7.webp", "alt": "Accuracy ranks the models in reverse"}, {"src": "./shots/cancer-model-8.webp", "alt": "One decision changed everything: the threshold"}, {"src": "./shots/cancer-model-9.webp", "alt": "Results on 805 unseen patients"}, {"src": "./shots/cancer-model-10.webp", "alt": "The tool a clinician would use"}, {"src": "./shots/cancer-model-11.webp", "alt": "What I would not claim"}, {"src": "./shots/cancer-model-12.webp", "alt": "Notebook: mortality by age band, U-shaped as in published registry data"}, {"src": "./shots/cancer-model-13.webp", "alt": "Notebook: what the logistic regression learned, odds ratio per feature"}, {"src": "./shots/cancer-model-14.webp", "alt": "Notebook: choosing the decision threshold on training folds only"}, {"src": "./shots/cancer-model-15.webp", "alt": "Notebook: feature experiments, with Survival Months exposed as leakage"}],
    title: 'Breast Cancer Survival Risk Model',
    year: '2026',
    context: 'Machine Learning for Developers module',
    cats: ['AI & data'],
    stack: ['Python', 'pandas', 'scikit-learn', 'Streamlit'],
    figure: '0.78',
    figureLabel: 'recall on 805 unseen patients',
    summary: 'Estimates survival risk for node-positive breast cancer from data known at diagnosis, trained on 4,024 SEER registry records',
    problem: 'The decision on how aggressively to treat is made case by case. The question was whether risk could be estimated consistently from what is known at diagnosis, to support (not replace) an oncologist.',
    built: [
      'Verified the data was genuine registry data before modelling: mortality rises with every severity measure, and positive nodes never exceed nodes examined.',
      'Removed Survival Months, which is measured after the outcome and would let the model read the answer.',
      'Scored on recall and PR-AUC instead of accuracy, since predicting "alive" for everyone already scores 84.7%. PR-AUC 0.377 against a 0.153 base rate.',
      'Compared logistic regression, random forest and gradient boosting; chose logistic regression for the best validation PR-AUC and smallest overfitting gap.',
      'Excluded race deliberately: the disparity reflects access to care, not biology. Deployed as a Streamlit app.'
    ],
    next: 'The data is US, 2006 to 2010, and records all-cause deaths. I would validate it on recent local data before anyone relied on it.',
    links: []
  },
  {
    id: 'autopilot',
    shotKind: 'phone',
    shots: [{"src": "./shots/autopilot-1.webp", "alt": "Dashboard: balance, recent autonomous moves, coming-up warnings"}, {"src": "./shots/autopilot-2.webp", "alt": "Action log in plain English, with undo on every entry"}, {"src": "./shots/autopilot-3.webp", "alt": "Overdraft Guardian: predicted low-balance day and the planned move"}, {"src": "./shots/autopilot-4.webp", "alt": "Subscription Autopilot: duplicate and unused charges"}, {"src": "./shots/autopilot-5.webp", "alt": "Autonomy settings: dial, max transfer, never-touch accounts, undo window"}],
    title: 'AutoPilot',
    year: '2026',
    context: 'PolyFinTech100 API Hackathon, OCBC',
    cats: ['Product', 'Automation'],
    stack: ['Product design', 'Banking APIs', 'Agentic AI'],
    figure: '24h',
    figureLabel: 'undo window on every action',
    summary: 'Banking that acts within limits you set: it moves money before an overdraft and cancels unused subscriptions, and every action can be undone',
    problem: 'Banking apps tell you about a shortfall after it happens. Our user, a 28-year-old paid on the 25th and broke by the 15th, needed the app to act before the problem, without losing control of their money.',
    built: [
      'Overdraft Guardian forecasts the low-balance day from the bill calendar and moves funds from a lower-priority goal in advance.',
      'Subscription Autopilot flags duplicate and unused subscriptions and cancels them under user thresholds, asking first above them.',
      'A plain-language action log explains every move, with "Ask AutoPilot why" answered from the real forecast.',
      'An autonomy dial (notify only, guarded, full), max transfer per action, never-touch accounts, and a 24-hour penalty-free undo.'
    ],
    next: 'The guardrails are the product: automation people trust is automation they can see, limit and reverse.',
    links: []
  },
  {
    id: 'scoreboard',
    shotKind: 'phone',
    shots: [{"src": "./shots/scoreboard-1.webp", "alt": "Login with email or Google"}, {"src": "./shots/scoreboard-2.webp", "alt": "Home: averages, weekly trend, events"}, {"src": "./shots/scoreboard-3.webp", "alt": "New session: date, distance, bow type"}, {"src": "./shots/scoreboard-4.webp", "alt": "Arrow-by-arrow scoring"}, {"src": "./shots/scoreboard-5.webp", "alt": "Sessions list"}, {"src": "./shots/scoreboard-6.webp", "alt": "Session details with edit and delete"}, {"src": "./shots/scoreboard-7.webp", "alt": "Events to register for"}, {"src": "./shots/scoreboard-8.webp", "alt": "AI coach"}],
    title: 'Scoreboard',
    year: '2026',
    context: 'Mobile App Development module',
    cats: ['Mobile & web', 'AI & data'],
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firestore', 'Groq API'],
    figure: '',
    figureLabel: '',
    summary: 'A training logbook for archers: score arrow by arrow, see trends and shot distribution, and get advice from an AI coach',
    problem: 'I train with TP Archery and kept scores on paper, so I could not see whether I was improving or where my arrows were drifting.',
    built: [
      'Arrow-by-arrow scoring saved to Cloud Firestore, turned into averages, trend charts and a ring-by-ring shot distribution.',
      'An AI coach through the Groq API reads the same history, with an offline rule-based coach when there is no connection.',
      'Email, Google and GitHub sign-in, biometric unlock, dark mode and reminders.',
      'Event registration with a generated NETS QR code for payment.',
      'Screens never touch Firestore directly: screen, provider, then service, so every database operation lives in one file.'
    ],
    next: '',
    links: []
  },
  {
    id: 'fudgy',
    shotKind: 'wide',
    shots: [{"src": "./shots/fudgy-1.webp", "alt": "The dashboard sheet: money, time and flavour margins, all formulas"}, {"src": "./shots/fudgy-2.webp", "alt": "The product: Oreo cheesecake and Nutella brownies, boxed for delivery"}],
    title: 'Fudgy Affairs workbook',
    year: '2026',
    context: 'My home-based brownie business',
    cats: ['AI & data', 'Automation'],
    stack: ['Excel', 'Formulas', 'Dashboard'],
    figure: '333',
    figureLabel: 'formulas across 7 sheets',
    summary: 'The operations workbook behind my brownie business: costing, margins, stock and a one-page dashboard that calculates itself',
    problem: 'I run the business end to end and needed to know what each flavour really costs, which ones are worth baking, and when to reorder.',
    built: [
      'Orders and purchases are the only inputs; everything else is formulas.',
      'A cost model links inventory to per-flavour cost, margin and profit per hour in the kitchen.',
      'Inventory tracks stock on hand with reorder alerts.',
      'A P&L and a dashboard showing best and worst flavour per hour, average order value and items to reorder.',
      '37 orders fulfilled, $1,490 revenue at a 40% gross margin. The model set my prices.'
    ],
    next: '',
    links: []
  },
  {
    id: 'medicine-locker',
    shotKind: 'wide',
    shots: [{"src": "./shots/medicine-locker-1.webp", "alt": "Concept render of the cabinet and its features"}, {"src": "./shots/medicine-locker-2.webp", "alt": "Cabinet and caregiver app working together"}, {"src": "./shots/medicine-locker-3.webp", "alt": "Storyboard of a day with the cabinet"}, {"src": "./shots/medicine-locker-4.webp", "alt": "Ideation: a smart pill box, one of the concepts we tested"}, {"src": "./shots/medicine-locker-5.webp", "alt": "Ideation: a wearable band, another concept we tested"}],
    title: 'Smart Medicine Locker',
    year: 'Aug 2026',
    context: 'Innova project, team of 7, plus my own business model canvas',
    cats: ['Product'],
    stack: ['Design thinking', 'User research', 'Business Model Canvas'],
    figure: '',
    figureLabel: '',
    summary: 'A connected medicine cabinet that reminds elderly parents to take their medicine and tells their caregiver it was taken',
    problem: 'Caregivers said they worried their parents forgot medicine and could not always be there. Parents skipped doses, stored medicine in different places and kept expired medicine.',
    built: [
      'Took the problem through empathy map, point-of-view statement and "how might we" with the team.',
      'Wrote my own Business Model Canvas: the caregiver pays, the parent uses, so the value proposition has to work for both.',
      'Matched one-time hardware revenue against recurring cloud costs with a subscription.',
      'Iterated after testing: scheduling moved onto the device so reminders and lock releases work without internet, and spoken prompts replaced silent lights.'
    ],
    next: '',
    links: []
  },
  {
    id: 'workshop',
    shotKind: 'wide',
    shots: [{"src": "./shots/workshop-1.webp", "alt": "Title slide of the bilingual English and Mandarin deck"}, {"src": "./shots/workshop-2.webp", "alt": "The 2-hour plan"}, {"src": "./shots/workshop-3.webp", "alt": "Skill 1: talking to AI, with prompts seniors can copy"}, {"src": "./shots/workshop-4.webp", "alt": "Step-by-step phone screenshots for installing the app"}, {"src": "./shots/workshop-5.webp", "alt": "Everyday Singapore examples to try"}, {"src": "./shots/workshop-6.webp", "alt": "AI can sound confident and still be wrong"}, {"src": "./shots/workshop-7.webp", "alt": "Spotting an AI scam"}, {"src": "./shots/workshop-8.webp", "alt": "Real or scam: a game with the room"}, {"src": "./shots/workshop-9.webp", "alt": "The golden rule"}, {"src": "./shots/workshop-10.webp", "alt": "Ask, try, check: three words to remember"}],
    title: 'AI workshop for seniors',
    year: '2026',
    context: 'Service learning, Brahm Centre (Simei)',
    cats: ['Community'],
    stack: ['Teaching', 'Bilingual slides', 'Team coordination'],
    figure: '19',
    figureLabel: 'students coordinated',
    summary: 'A 2-hour bilingual workshop teaching seniors aged 60+ how to use AI tools safely',
    problem: 'Seniors are being shown AI everywhere but rarely taught how to use it or spot scams that use it.',
    built: [
      'As Class Module Representative, coordinated a 19-student team to plan and deliver the session.',
      'Built bilingual slides so seniors could follow in the language they were comfortable with.',
      'Covered practical uses and AI safety for a non-technical audience.'
    ],
    next: '',
    links: []
  },
  {
    id: 'restaurant',
    shotKind: 'wide',
    shots: [],
    title: 'Restaurant Review API',
    year: '2026',
    context: 'Year 1 web development',
    cats: ['Mobile & web'],
    stack: ['Node.js', 'Express', 'MySQL', 'REST'],
    figure: '',
    figureLabel: '',
    summary: 'A REST back end for restaurant listings and reviews, serving a static front end',
    problem: 'My first full back end: connect a web front end to a real database through an API.',
    built: [
      'Express server with get all, get one, create, update and delete routes for restaurants.',
      'MySQL connection module and SQL queries for each route, returning JSON.',
      'Static front end served from the same server.'
    ],
    next: '',
    links: []
  },
  {
    id: 'labs',
    shotKind: 'wide',
    shots: [{"src": "./shots/labs-1.webp", "alt": "Neural network from scratch: one neuron can only draw a straight line"}, {"src": "./shots/labs-2.webp", "alt": "One hidden layer lets the boundary bend"}, {"src": "./shots/labs-3.webp", "alt": "Why sigmoid learns where a step function cannot"}, {"src": "./shots/labs-4.webp", "alt": "SGD with momentum converges faster than plain updates"}, {"src": "./shots/labs-5.webp", "alt": "Spam or ham: no ham flagged, 7 of 75 spam missed"}, {"src": "./shots/labs-6.webp", "alt": "Five-class sentiment classifier confusion matrix"}],
    title: 'Deep learning and NLP labs',
    year: '2026',
    context: 'DLOR and NLP modules, ongoing',
    cats: ['AI & data'],
    stack: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Jupyter'],
    figure: '',
    figureLabel: '',
    summary: 'Coursework where I build the core models myself: a neural network from scratch, U-Net segmentation and text classifiers',
    problem: 'Understanding what the libraries do, not just calling them.',
    built: [
      'A dense neural network written from scratch before using a framework.',
      'U-Net image segmentation.',
      'A spam or ham text classifier with preprocessing and text representation.',
      'Image classification with AWS Rekognition in the cloud lab.'
    ],
    next: '',
    links: []
  }
];

export const TOOLS = ['Python', 'pandas', 'scikit-learn', 'UiPath', 'Excel', 'AWS', 'Node.js', 'Express', 'MySQL', 'Flutter', 'Dart', 'Firebase', 'React', 'Streamlit', 'PyTorch', 'TensorFlow', 'KNIME', 'Figma', 'Twilio'];
