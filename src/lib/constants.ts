import lakshitaPhoto from "@/assets/therapist/dr_lakshita.jpeg";
import bharatPhoto from "@/assets/therapist/mr_bharat.png";

export const SITE = {
  name: "Prarambh Child Rehabilitation Centre",
  tagline: "Empowering young minds and bodies",
  shortName: "Prarambh",
  phone: "+91 70238 78048",
  whatsapp: "+91 7023878048",
  email: "prarambhrehabilitationcenter@gmail.com",
  address: "House no 45A, Golf Course Park Rd, near KV School, Airforce, Jodhpur, Rajasthan 342011",
  locality: "Jodhpur",
  region: "Rajasthan",
  postalCode: "342011",
  mapShareLink: "https://www.google.com/maps/place/Prarambh+Child+Rehabilitation+center/@26.2622252,73.03385,17z",
} as const;

export const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}`;

// ─── GOOGLE APPS SCRIPT FORM ENDPOINT ──────────────────────────────────────
// Intentionally not exported. Configure FORMS_APPS_SCRIPT_URL as a server-only
// environment variable. This endpoint must never be exposed to browser code.

// Legacy FORMS constant removed to prevent deployment URL exposure.

// ─── WORKING HOURS ─────────────────────────────────────────────────────────
export const HOURS = [
  { day: "Monday – Friday", time: "10:00 AM – 8:00 PM" },
  { day: "Sunday", time: "By Appointment Only" },
] as const;

// ─── NAV LINKS ─────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home",       href: "/" },
  { label: "Services",   href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Therapist",  href: "/therapist" },
  { label: "Gallery",    href: "/gallery" },
  { label: "FAQ",        href: "/faq" },
  { label: "Our founder", href: "/founder" },
  { label: "Contact",    href: "/contact" },
] as const;

// ─── TRUST ITEMS (HERO) ────────────────────────────────────────────────────
export const TRUST_ITEMS = [
  { icon: "🩺", text: "Child-focused assessment" },
  { icon: "✨", text: "Personalized therapy goals" },
  { icon: "🌱", text: "Warm, family-first support" },
] as const;

export const ASSESSMENT_STEPS = [
  {
    title: "Speak with our team",
    description:
      "Tell us about your child's development, concerns, and daily challenges so we can guide the right path.",
  },
  {
    title: "Detailed assessment",
    description:
      "We evaluate movement, communication, behavior, sensory needs, learning support, and developmental goals.",
  },
  {
    title: "Personalized care plan",
    description:
      "We create a therapy roadmap with realistic milestones, parent guidance, and clear follow-up steps.",
  },
  {
    title: "Progress & support",
    description:
      "Regular review helps families track improvement and stay confident through every stage of therapy.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Do I need a doctor referral before booking?",
    answer:
      "Not always. Parents can usually contact the centre directly to understand whether an assessment is the right next step.",
  },
  {
    question: "What happens during the first visit?",
    answer:
      "The first visit typically includes understanding the child’s concerns, discussing development history, and planning the assessment approach.",
  },
  {
    question: "Which therapies are available for children?",
    answer:
      "Prarambh supports pediatric physiotherapy, speech and language therapy, occupational therapy, behaviour therapy, special education, and psychological guidance.",
  },
  {
    question: "How do I know which therapy is best for my child?",
    answer:
      "The team reviews the child’s developmental profile and goals to recommend the most suitable therapy mix and next steps.",
  },
  {
    question: "Can parents be involved in the therapy plan?",
    answer:
      "Yes. Parent involvement is important. The team usually guides home activities and strategies to support progress outside the clinic.",
  },
  {
    question: "How can I contact the centre?",
    answer:
      "You can reach us by phone, WhatsApp, or enquiry form through the contact page for assessment and appointment guidance.",
  },
] as const;

// ─── HERO STATS ────────────────────────────────────────────────────────────
export const HERO_STATS = [
  { num: "3+",   label: "Years Exp." },
  { num: "6",    label: "Therapies" },
  { num: "100+", label: "Children" },
] as const;

// ─── CONDITIONS (PREVIEW + FULL PAGE) ─────────────────────────────────────
export interface Condition {
  icon: string;
  title: string;
  preview: string;
  overview: string;
  warnings: string[];
  therapyHelps: string[];
  dailyImpact: string;
  professionalEvaluation: string;
  availableInterventions: string[];
  possibleBenefits: string[];
  limitations: string[];
}

export const CONDITIONS: Condition[] = [
  {
    icon: "🗣️",
    title: "Speech Delay",
    preview: "Difficulty speaking, limited vocabulary, or unclear speech for their age.",
    overview:
      "A difference or delay in speech and language development can affect how a child understands and shares messages. Communication needs have many possible influences and vary from child to child.",
    warnings: [
      "No babbling by 12 months",
      "No single words by 16 months",
      "No two-word phrases by 24 months",
      "Loss of previously acquired language",
    ],
    therapyHelps: [
      "Structured language stimulation techniques",
      "Play-based communication strategies",
      "Parent coaching for home practice",
      "AAC tools if needed (non-verbal support)",
    ],
    dailyImpact:
      "A child may find it harder to express needs, understand directions, join conversations, or take part in play and learning. The impact depends on the child's communication strengths and environment.",
    professionalEvaluation:
      "Consider discussing persistent communication concerns with a qualified professional, especially if your child is losing skills they previously used. A clinician may also recommend checking hearing or other developmental factors.",
    availableInterventions: [
      "Speech and language therapy focused on useful everyday communication",
      "Play-based language activities and parent guidance",
      "Augmentative and alternative communication (AAC) options when appropriate",
    ],
    possibleBenefits: [
      "More ways to understand and communicate messages",
      "Improved participation in play, routines, and learning activities",
    ],
    limitations: [
      "A communication concern does not identify its cause by itself; a broader or hearing evaluation may be appropriate.",
      "Progress differs between children and depends on their needs, context, and consistency of support.",
    ],
  },
  {
    icon: "🧠",
    title: "Autism Spectrum",
    preview: "Communication, social, and behavioural challenges needing structured support.",
    overview:
      "Autism is a neurodevelopmental difference that can influence social communication, interests, sensory experiences, and routines. Each autistic child has an individual pattern of strengths and support needs.",
    warnings: [
      "Limited eye contact or social smiling",
      "No response to their name by 12 months",
      "Repetitive movements or restricted interests",
      "Difficulty with transitions or changes",
    ],
    therapyHelps: [
      "Applied Behaviour Analysis (ABA)",
      "Social skills training",
      "Sensory integration therapy",
      "Communication and speech development",
    ],
    dailyImpact:
      "Communication, sensory experiences, social situations, or changes in routine may affect participation at home, school, or in the community. The kinds of support that help are individual.",
    professionalEvaluation:
      "Consider professional guidance when ongoing communication, interaction, sensory, or routine-related needs are affecting daily life. Discuss any loss of previously acquired skills promptly with a qualified health professional.",
    availableInterventions: [
      "Speech and language support for communication goals",
      "Occupational therapy and sensory integration approaches when appropriate",
      "Behaviour therapy, special education, or psychological counselling based on the child's goals",
    ],
    possibleBenefits: [
      "Support for communication, daily routines, and participation",
      "Practical strategies for the child and family in relevant settings",
    ],
    limitations: [
      "Autism is not cured by therapy; support should respect the child's individuality and focus on meaningful goals.",
      "No single approach suits every child, and outcomes cannot be guaranteed.",
    ],
  },
  {
    icon: "⚡",
    title: "ADHD",
    preview: "Attention difficulties and hyperactivity affecting learning and daily life.",
    overview:
      "ADHD can involve ongoing differences in attention, activity level, and impulse control. These traits may affect daily tasks, but assessment is needed to understand what is contributing to a child's difficulties.",
    warnings: [
      "Unable to focus for age-appropriate time",
      "Constant movement, climbing, or running",
      "Interrupts constantly, can't wait for turn",
      "Difficulty completing schoolwork",
    ],
    therapyHelps: [
      "Structured routine and behaviour management",
      "OT for attention and regulation",
      "Parent training strategies",
      "School readiness programs",
    ],
    dailyImpact:
      "A child may need extra support with starting or finishing tasks, waiting, transitions, organisation, or managing activity in learning and family routines.",
    professionalEvaluation:
      "Seek guidance when attention, activity, or impulse-control concerns persist and interfere with learning, relationships, or daily routines. A qualified clinician can consider the child's development and circumstances before identifying a cause.",
    availableInterventions: [
      "Behaviour therapy and practical routine strategies",
      "Occupational therapy for functional attention and self-regulation goals",
      "Special education or psychological counselling when appropriate",
    ],
    possibleBenefits: [
      "Strategies for task participation, routines, and self-management",
      "Guidance that helps caregivers respond consistently to a child's needs",
    ],
    limitations: [
      "Attention and activity concerns can have different causes; therapy is not a substitute for clinical assessment.",
      "Therapy does not replace medical advice or treatment a child's clinician may recommend.",
    ],
  },
  {
    icon: "🚶",
    title: "Walking Difficulty",
    preview: "Gait abnormalities, toe-walking, balance issues, or delayed walking.",
    overview:
      "Differences in walking or balance can have many causes. A physiotherapy assessment can help describe movement and identify whether further clinical review or support may be useful.",
    warnings: [
      "Not walking independently by 18 months",
      "Persistent toe-walking after age 3",
      "Walking on insides or outsides of feet",
      "Frequent falls or poor balance",
    ],
    therapyHelps: [
      "Gait analysis and correction exercises",
      "Balance and coordination training",
      "Orthotic assessment and referral",
      "Strength-building for lower limbs",
    ],
    dailyImpact:
      "Walking, balance, stairs, playground activities, or keeping up with peers may be more difficult or tiring for a child with movement concerns.",
    professionalEvaluation:
      "Consider an evaluation for persistent toe-walking, delayed walking, frequent falls, or a gait difference that affects daily activities. Sudden changes, pain, or loss of movement skills should be discussed promptly with a medical professional.",
    availableInterventions: [
      "Pediatric physiotherapy for strength, balance, coordination, and movement goals",
      "Gait observation and practice tailored to the child's needs",
      "Orthotic assessment or referral when clinically appropriate",
    ],
    possibleBenefits: [
      "Support for balance, strength, and confidence in everyday movement",
      "Practical movement goals for home, school, and play where appropriate",
    ],
    limitations: [
      "Walking differences may require medical or specialist assessment to understand their cause.",
      "Orthotics or other referrals are considered individually; physiotherapy cannot guarantee a particular gait outcome.",
    ],
  },
  {
    icon: "💪",
    title: "Weak Muscles",
    preview: "Hypotonia, poor posture, or low muscle strength limiting activities.",
    overview:
      "Low muscle tone or reduced strength may affect posture, movement, and endurance. These observations can have different underlying causes and should be understood in the context of the child's health and development.",
    warnings: [
      "Difficulty holding head up or sitting unsupported",
      "Feeling 'floppy' when held",
      "Delayed motor milestones (rolling, crawling)",
      "Poor posture, tires quickly during activity",
    ],
    therapyHelps: [
      "Targeted muscle strengthening programs",
      "Core stability and postural training",
      "Proprioceptive and sensory input techniques",
      "Home exercise programs for parents",
    ],
    dailyImpact:
      "A child may find it harder to maintain posture, move between positions, play actively, or continue an activity without tiring. The effect varies with the child's abilities and health.",
    professionalEvaluation:
      "Consider professional guidance when low strength, posture, or movement is affecting daily activities or milestones. Sudden weakness, pain, or loss of skills warrants prompt medical advice.",
    availableInterventions: [
      "Pediatric physiotherapy for strength, posture, and movement goals",
      "Occupational therapy when motor or sensory needs affect daily activities",
      "Family guidance for activities selected for the child's plan",
    ],
    possibleBenefits: [
      "Support for strength, postural control, and participation in daily activities",
      "Caregiver strategies that can make movement practice more manageable",
    ],
    limitations: [
      "Low tone or weakness can be associated with different conditions and may need medical evaluation.",
      "Exercises and progress must be individualised; therapy does not guarantee a specific strength or milestone outcome.",
    ],
  },
  {
    icon: "🌱",
    title: "Developmental Delay",
    preview: "Delays in motor, cognitive, or social milestones vs. typical development.",
    overview:
      "Developmental delay describes progress that is slower than expected in one or more areas, such as movement, communication, learning, or social participation. It is a description of development, not a diagnosis of the underlying cause.",
    warnings: [
      "Significant delay in 2 or more developmental areas",
      "Not meeting expected milestones for age",
      "Regression — losing skills previously acquired",
      "Limited social engagement or play skills",
    ],
    therapyHelps: [
      "Comprehensive multi-disciplinary assessment",
      "Coordinated therapy across all affected areas",
      "Family education and coping strategies",
      "Regular progress reviews and goal updates",
    ],
    dailyImpact:
      "A child may need support with communication, movement, play, learning, self-care, or joining family and school routines. The areas affected and level of support vary widely.",
    professionalEvaluation:
      "Consider a developmental discussion when a child is not gaining expected skills or when concerns appear across more than one area. Loss of skills should be discussed promptly with a qualified health professional.",
    availableInterventions: [
      "A combination of physiotherapy, speech and language therapy, occupational therapy, behaviour therapy, or special education based on identified goals",
      "Psychological counselling and child guidance when relevant to the child's and family's needs",
      "Family guidance and regular goal review as part of the support plan",
    ],
    possibleBenefits: [
      "Support for functional skills and participation in activities that matter to the family",
      "Clearer shared goals and strategies across relevant areas of development",
    ],
    limitations: [
      "Developmental delay has many possible causes; therapy alone may not identify or treat an underlying medical condition.",
      "Children develop at different rates, and the pace and extent of progress cannot be predicted or guaranteed.",
    ],
  },
];

// ─── SERVICES ───────────────────────────────────────────────────────────────
export interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  outcome: string;
  isPrimary?: boolean;
}

export interface ServiceDetail extends ServiceCard {
  bgColor: string;
  badge?: string;
  headline: string;
  actionLabel: string;
  fullDescription: string;
  problems: string[];
  outcomes: string[];
}

export const SERVICES: ServiceDetail[] = [
  {
    icon: "🩺",
    title: "Pediatric Physiotherapy",
    description:
      "Helping your child move with confidence, strength, and joy.",
    outcome: "Children walk better, move freely",
    isPrimary: true,
    bgColor: "bg-teal-pale",
    badge: "Primary Service",
    headline: "Helping your child move with confidence, strength, and joy.",
    actionLabel: "Book a Physiotherapy Assessment",
    fullDescription:
      "Pediatric Physiotherapy at Prarambh focuses on improving gross motor function, balance, posture, and physical independence. Through structured exercises, play-based mobility routines, and targeted physical conditioning, we help children reach physical milestones comfortably.",
    problems: [
      "Children experiencing delayed motor milestones (rolling, sitting, crawling, walking)",
      "Conditions like Cerebral Palsy, Down syndrome, or Spina Bifida",
      "Balance, coordination, or gait abnormalities such as toe-walking",
      "Muscle weakness, poor muscle tone, or poor posture",
    ],
    outcomes: [
      "Improved muscle strength, flexibility, and physical endurance",
      "Better balance, posture control, and gross motor coordination",
      "Independent movement in daily routines such as running, jumping, and climbing stairs",
      "Prevention of joint stiffness and musculoskeletal complications",
    ],
  },
  {
    icon: "🗣️",
    title: "Speech & Language Therapy",
    description:
      "Support that meets your child where they are.",
    outcome: "Clear speech, confident communication",
    bgColor: "bg-blue-pale",
    headline: "Support that meets your child where they are.",
    actionLabel: "Book a Speech Assessment",
    fullDescription:
      "Speech therapy at Prarambh addresses communication and feeding disorders across all levels — from non-verbal children to those navigating articulation, fluency, or language processing challenges. Our approach is play-based, parent-inclusive, and tailored to functional daily life.",
    problems: [
      "Children with speech delay or limited vocabulary",
      "Autism-related communication challenges and non-verbal needs",
      "Stuttering, stammering, or fluency difficulties",
      "Articulation errors and unclear speech",
      "Feeding, chewing, and swallowing difficulties",
    ],
    outcomes: [
      "Clearer, more expressive verbal and non-verbal communication",
      "Enhanced receptive language and understanding",
      "Social communication skills such as turn-taking and pragmatic language",
      "Safe and effective chewing and swallowing habits",
    ],
  },
  {
    icon: "✓",
    title: "Occupational Therapy (OT) & Sensory Integration",
    description:
      "Building independence in every daily task, play, and learning moment.",
    outcome: "Independence in daily activities",
    bgColor: "bg-sage-pale",
    headline: "Building independence in every daily task, play, and learning moment.",
    actionLabel: "Book an Occupational Therapy Assessment",
    fullDescription:
      "Pediatric Occupational Therapy helps children master the occupations of childhood — playing, self-care, classroom tasks, and sensory regulation. We focus on the connection between sensory processing and motor skills to make everyday routines manageable and enjoyable.",
    problems: [
      "Sensory processing challenges involving sounds, textures, or touch",
      "Fine motor difficulties such as pencils, scissors, or buttons",
      "Difficulties with self-care such as brushing, feeding, or dressing",
      "Poor hand-eye coordination or visual-motor integration",
    ],
    outcomes: [
      "Enhanced sensory regulation and emotional calm",
      "Mastery of fine motor skills and handwriting readiness",
      "Greater autonomy and independence in daily personal care",
      "Improved focus and attention in structured classroom settings",
    ],
  },
  {
    icon: "🧠",
    title: "Behaviour Therapy",
    description:
      "Nurturing positive behaviors, emotional regulation, and social connection.",
    outcome: "Calmer, focused, cooperative",
    bgColor: "bg-yellow-50",
    headline: "Nurturing positive behaviors, emotional regulation, and social connection.",
    actionLabel: "Book a Behaviour Assessment",
    fullDescription:
      "Our Behaviour Therapy program helps children manage intense emotions, develop adaptive behaviors, and replace challenging habits with constructive coping strategies. We work closely with parents to create predictable, positive routines at home and school.",
    problems: [
      "Frequent meltdowns, aggression, or severe tantrums",
      "Attention-Deficit/Hyperactivity Disorder (ADHD) and impulsivity",
      "Difficulty following routines, instructions, or transitions",
      "Social interaction and cooperative play struggles",
    ],
    outcomes: [
      "Healthy emotional regulation and impulse management",
      "Reduction in disruptive or unsafe behaviors",
      "Improved listening, compliance, and task completion skills",
      "Practical positive-reinforcement strategies for parents and caregivers",
    ],
  },
  {
    icon: "📚",
    title: "Special Education",
    description:
      "Individualized learning journeys tailored to your child's unique potential.",
    outcome: "Learning at their own pace",
    bgColor: "bg-blue-pale",
    headline: "Individualized learning journeys tailored to your child's unique potential.",
    actionLabel: "Book a Special Education Consultation",
    fullDescription:
      "Special Education provides tailored academic and cognitive intervention for children with learning differences and developmental delays. We bridge the gap between curriculum demands and a child's learning style using customized Individualized Education Plans (IEPs).",
    problems: [
      "Specific Learning Difficulties such as Dyslexia, Dysgraphia, or Dyscalculia",
      "Global developmental delays and intellectual disabilities",
      "Challenges with working memory, comprehension, or concentration",
      "School readiness and foundational pre-academic difficulties",
    ],
    outcomes: [
      "Customized reading, writing, and mathematical comprehension",
      "Strengthened cognitive functions, memory, and executive processing",
      "Academic confidence and adaptive learning strategies",
      "Smooth school integration and individualized classroom support",
    ],
  },
  {
    icon: "💬",
    title: "Psychological Counselling & Child Guidance",
    description:
      "Safe, compassionate mental health and developmental support for children and families.",
    outcome: "Stronger family, resilient child",
    bgColor: "bg-teal-pale",
    headline: "Safe, compassionate mental health and developmental support for children and families.",
    actionLabel: "Book a Psychological Consultation",
    fullDescription:
      "Psychological Counselling offers clinical assessments, therapeutic interventions, and parent guidance to address emotional, cognitive, and social well-being. We support the whole family system to foster resilience and healthy mental development.",
    problems: [
      "Childhood anxiety, fears, low self-esteem, or mood changes",
      "Adjustment issues related to family changes, grief, or academic pressure",
      "Diagnostic evaluations, developmental profiles, ADHD, or Autism screening",
      "Parent guidance and stress support",
    ],
    outcomes: [
      "Building emotional awareness, resilience, and healthy coping mechanisms",
      "Clear diagnostic clarity to guide personalized developmental pathways",
      "Reduced anxiety, stress, and behavioral distress",
      "Empowered and supportive parenting strategies",
    ],
  },
];

// ─── THERAPISTS ─────────────────────────────────────────────────────────────
export interface Therapist {
  name: string;
  slug: string;
  designation: string;
  qualifications: string[];
  experience: string;
  specializations: string[];
  bio: string[];
  avatar: string;
  stats: { val: string; key: string }[];
  timeline: { emoji: string; title: string; description: string }[];
}

export function getTherapistBySlug(slug: string) {
  return THERAPISTS.find((therapist) => therapist.slug === slug);
}

export function getTherapistImage(therapist: Therapist) {
  if (therapist.name === "Lakshita Chouhan") return lakshitaPhoto;
  if (therapist.name === "Bharat Kumar") return bharatPhoto;
  return lakshitaPhoto;
}

export const THERAPISTS: Therapist[] = [
{
  name: "Lakshita Chouhan",
  slug: "lakshita-chouhan",
  designation: "Pediatric Physiotherapist & Founder",
  qualifications: [
    "MPT Physiotherapy", 
    "BPT", 
    "Pediatric Specialist"
  ],
  experience: "3+ Years",
  avatar: "/images/therapist/dr_lakshita.jpeg",
  specializations: [
    "Pediatric Physiotherapy",
    "Neurodevelopmental Therapy (NDT)",
    "Sensory Integration",
    "Gait Training & Analysis",
    "Early Intervention",
    "Parent Training",
    "Cerebral Palsy Rehabilitation",
    "Post-Surgical Rehab"
  ],
  stats: [
    { val: "3+", key: "Years Exp." },
    { val: "8", key: "Specialties" }, 
    { val: "61+", key: "Children" }   
  ],
  bio: [
    "Lakshita Chouhan is a Master of Physiotherapy (MPT) graduate specializing in Pediatric Physiotherapy. She founded Prarambh Child Rehabilitation Centre to give families in Jodhpur access to expert, compassionate care close to home.",
    "She blends evidence-based physical therapy with a deep understanding of child development to help kids reach their unique milestones.",
    "Because therapy works best when families are involved, she builds practical parent training into every single treatment plan."
  ],
  timeline: [
    {
      emoji: "🎓",
      title: "Bachelor of Physiotherapy (BPT)",
      description: "Foundational qualification in physiotherapy — anatomy, biomechanics, and clinical assessment."
    },
    {
      emoji: "🎯",
      title: "Master of Physiotherapy (MPT) — Pediatrics",
      description: "Specialized postgraduate training focused on pediatric rehabilitation and neurodevelopment."
    },
    {
      emoji: "🩺",
      title: "Clinical Experience — 3+ Years",
      description: "Hands-on pediatric physiotherapy in clinical settings, treating children with diverse conditions."
    },
    {
      emoji: "🏥",
      title: "Founded Prarambh Child Rehabilitation Centre, Jodhpur",
      description: "Established the centre to bring specialized pediatric rehabilitation to Jodhpur."
    }
  ]
},
 {
  name: "Bharat Kumar",
  slug: "bharat-kumar",
  designation: "Special Educator",
  qualifications: [
    "Special Education Specialist",
    "Inclusive Education Professional"
  ],
  experience: "Dedicated Professional",
  avatar: "/images/therapist/dr_bharat.jpeg",
  specializations: [
    "Individualized Education Plans (IEPs)",
    "Cognitive & Skill Development",
    "Behavioral Intervention",
    "Sensory Integration Support",
    "Multi-sensory Teaching",
    "Parent Counseling & Training"
  ],
  stats: [
    { val: "100%", key: "Dedication" },
    { val: "IEP", key: "Specialist" }, 
    { val: "1-on-1", key: "Care Focus" }   
  ],
  bio: [
    "Mr. Bharat Kumar is a dedicated Special Educator who specializes in creating adaptive and inclusive learning environments for children with diverse developmental needs.",
    "His primary focus is on designing and implementing Individualized Education Plans (IEPs) that are tailored to each child's unique cognitive, social, and emotional abilities.",
    "Using evidence-based instructional techniques and multi-sensory teaching strategies, he helps children overcome learning barriers and achieve crucial developmental milestones."
  ],
  timeline: [
    {
      emoji: "🧩",
      title: "Individualized Assessment",
      description: "Evaluating a child's unique learning style, strengths, and areas for growth to establish a clear baseline."
    },
    {
      emoji: "📝",
      title: "IEP Development",
      description: "Creating targeted, step-by-step learning goals tailored to the child's specific developmental needs."
    },
    {
      emoji: "🎯",
      title: "Skill Building & Intervention",
      description: "Using play-based and multi-sensory techniques to build cognitive, social, and foundational academic skills."
    },
    {
      emoji: "🤝",
      title: "Family Collaboration",
      description: "Working closely with parents and the therapy team to ensure a cohesive support system at home and in the clinic."
    }
  ]
},
];

// ─── TESTIMONIALS ───────────────────────────────────────────────────────────
// Real reviews from parents and patients of Prarambh, Jodhpur.
// COLOR ROTATION: teal → blue → sage → repeat
// To add new reviews: copy one block, fill fields, keep color rotating.

export interface Testimonial {
  initial: string; // First letter of reviewer name
  name: string;
  role: string;    // e.g. "Parent" or "Patient"
  quote: string;
  color: string;   // Avatar background — rotate between 3 colors below
}

// Avatar colors
const TC = { teal: "#0E7C7B", blue: "#1A5FA8", sage: "#4A8C6F" } as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    initial: "R",
    name: "Ritik Chouhan",
    role: "Parent",
    quote: "My child was around 5 years old but was unable to walk properly or speak a single word. After therapy, he started walking and speaking a little.",
    color: TC.teal,
  },
  {
    initial: "A",
    name: "Anuj Sharma",
    role: "Parent",
    quote: "My father had spine surgery. After physiotherapy here, his range of motion improved. Your encouragement and positive attitude kept him going. Fantastic physio!",
    color: TC.blue,
  },
  {
    initial: "M",
    name: "Mitanshi Maheshwari",
    role: "Parent",
    quote: "Prarambh became a big support for us. My child showed positive changes after therapy. Therapists are patient and caring.",
    color: TC.sage,
  },
  {
    initial: "P",
    name: "Priyal Arora",
    role: "Parent",
    quote: "This place is perfect for children facing problems. My child is growing well after joining. Thank you Prarambh team.",
    color: TC.teal,
  },
  {
    initial: "A",
    name: "Ateendar Singh Chouhan",
    role: "Parent",
    quote: "Wonderful place for recovery. Professional, caring, supportive staff. Clean and safe environment.",
    color: TC.blue,
  },
  {
    initial: "D",
    name: "Deepika Chouhan",
    role: "Parent",
    quote: "Excellent rehabilitation center for children. Top-quality physiotherapy and special education services.",
    color: TC.sage,
  },
  {
    initial: "A",
    name: "Aman Mathur",
    role: "Parent",
    quote: "Excellent physiotherapy care. Staff is professional, treatment effective, atmosphere motivating.",
    color: TC.teal,
  },
  {
    initial: "S",
    name: "Sandeep Bhati",
    role: "Parent",
    quote: "My child had stammering issues. After therapy, he is improving day by day. Thanks Prarambh team.",
    color: TC.blue,
  },
  {
    initial: "N",
    name: "Nikita Bhati",
    role: "Parent",
    quote: "Highly recommend Dr. Lakshita. Her expertise and dedication are impressive.",
    color: TC.sage,
  },
  {
    initial: "D",
    name: "Dilip Rathore",
    role: "Parent",
    quote: "Amazing home therapy for special children from the Prarambh team. Very satisfied with the results.",
    color: TC.teal,
  },
  {
    initial: "M",
    name: "Meenakshi Jaipal",
    role: "Parent",
    quote: "We got amazing home therapy for our child. The team is dedicated and the results are visible.",
    color: TC.blue,
  },
  {
    initial: "N",
    name: "Naresh Kumar",
    role: "Patient",
    quote: "Physiotherapy experience was very nice. I recovered from pain easily. Thanks team Prarambh.",
    color: TC.sage,
  },
  {
    initial: "S",
    name: "Shanu Agrawal",
    role: "Patient",
    quote: "After knee surgery, physiotherapy sessions helped me feel much better and recover faster.",
    color: TC.teal,
  },
  {
    initial: "P",
    name: "Pradeep Kumar",
    role: "Parent",
    quote: "Best rehabilitation centre in Jodhpur. Excellent service for children with special needs.",
    color: TC.blue,
  },
  {
    initial: "S",
    name: "Sumit Vaishnav",
    role: "Parent",
    quote: "Lakshita ma'am and her team leave no stone unturned. Very hardworking and dedicated to every child.",
    color: TC.sage,
  },
  {
    initial: "N",
    name: "Nitesh Jeengar",
    role: "Parent",
    quote: "Wonderful activities, silent environment, teacher-friendly behavior. Great place for children.",
    color: TC.teal,
  },
  {
    initial: "P",
    name: "Praveen",
    role: "Parent",
    quote: "Excellent staff. Strongly recommended for parents of special children. Very professional.",
    color: TC.blue,
  },
  {
    initial: "B",
    name: "Bhupinder Singh",
    role: "Parent",
    quote: "Hardworking, caring staff giving time to kids with dedication. Truly remarkable team.",
    color: TC.sage,
  },
  {
    initial: "B",
    name: "Bhavesh Chauhan",
    role: "Parent",
    quote: "Wonderful space and experienced therapist. My child has shown great improvement.",
    color: TC.teal,
  },
  {
    initial: "L",
    name: "Lokesh Chouhan",
    role: "Parent",
    quote: "Best centre in Jodhpur for child rehabilitation. Highly recommend to every parent.",
    color: TC.blue,
  },
  {
    initial: "J",
    name: "Jayesh Jangid",
    role: "Parent",
    quote: "Amazing results from physiotherapy treatment. The team is very skilled and patient.",
    color: TC.sage,
  },
  {
    initial: "V",
    name: "Vivek Jeengar",
    role: "Parent",
    quote: "My best experience at Prarambh rehab centre. Professional and caring in every way.",
    color: TC.teal,
  },
  {
    initial: "B",
    name: "Bhavesh Jeengar",
    role: "Parent",
    quote: "Best environment and best therapist. Children feel comfortable and happy here.",
    color: TC.blue,
  },
  {
    initial: "A",
    name: "Ajay Chawla",
    role: "Parent",
    quote: "Excellent care centre for children. The entire team is supportive and knowledgeable.",
    color: TC.sage,
  },
  {
    initial: "R",
    name: "Riya Shrivastav",
    role: "Parent",
    quote: "Good experience overall. Staff is helpful, environment is clean and child-friendly.",
    color: TC.teal,
  },
  {
    initial: "V",
    name: "Vinod Kumar",
    role: "Parent",
    quote: "Best work in one place. Everything your child needs under one roof. ✨",
    color: TC.blue,
  },
  {
    initial: "B",
    name: "Bheru Lal",
    role: "Parent",
    quote: "Very good experience. Therapists are dedicated and treatment has shown visible results.",
    color: TC.sage,
  },
  {
    initial: "S",
    name: "Shayani Mukherjee",
    role: "Parent",
    quote: "Splendid experience. Therapists evolve with the child in a homely way. Fully satisfied with progress.",
    color: TC.teal,
  },
  {
    initial: "A",
    name: "Anju Chouhan",
    role: "Parent",
    quote: "Great experience with the team. Very supportive and patient with children.",
    color: TC.blue,
  },
  {
    initial: "V",
    name: "Vinod Panwar",
    role: "Parent",
    quote: "Professional and supportive care. The team genuinely cares about every child's progress.",
    color: TC.sage,
  },
  {
    initial: "D",
    name: "Dinesh Singhvi",
    role: "Parent",
    quote: "Excellent rehabilitation services. Highly professional team with great results. Thank you Prarambh.",
    color: TC.teal,
  },
  {
    initial: "A",
    name: "Ateendar Singh Chouhan",
    role: "Patient",
    quote: "Great physiotherapy experience. Staff guided me step by step through recovery. I feel much stronger now.",
    color: TC.blue,
  },
  {
    initial: "M",
    name: "Meenakshi Jaipal",
    role: "Parent",
    quote: "Awesome place, better environment, experienced therapists. Very happy with the services.",
    color: TC.sage,
  },
  {
    initial: "V",
    name: "Vinod Kumar",
    role: "Parent",
    quote: "Excellent support and care at every step. The team is truly dedicated to children's wellbeing.",
    color: TC.teal,
  },
  {
    initial: "S",
    name: "Sumit Vaishnav",
    role: "Parent",
    quote: "Prarambh Child Rehabilitation Centre is the best rehabilitation centre in Jodhpur. Dr. Lakshita and team are exceptional.",
    color: TC.blue,
  },
];

// ─── WHY US ───────────────────────────────────────────────────────────────
export const WHY_US = [
  {
    num: "01",
    title: "Qualified & Experienced",
    description:
      "MPT-qualified physiotherapist with specialized pediatric training and 3+ years hands-on clinical experience.",
  },
  {
    num: "02",
    title: "Personalized Plans",
    description:
      "Every child receives a custom therapy plan based on their specific assessment, goals, and family routine.",
  },
  {
    num: "03",
    title: "Evidence-Based Methods",
    description:
      "All therapies are grounded in current clinical research and proven pediatric rehabilitation techniques.",
  },
  {
    num: "04",
    title: "Parent Involvement",
    description:
      "Parents are trained as partners. Home program guidance ensures progress continues between sessions.",
  },
] as const;

// ─── APPOINTMENT CONCERN OPTIONS ─────────────────────────────────────────
export const CONCERN_OPTIONS = [
  "Physiotherapy Assessment",
  "Speech Delay",
  "Autism / ASD",
  "ADHD",
  "Walking / Gait Issue",
  "Weak Muscles / Low Tone",
  "Developmental Delay",
  "Occupational Therapy",
  "Behaviour Therapy",
  "Special Education",
  "General Assessment",
] as const;
