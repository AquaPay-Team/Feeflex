import heroSlide1 from '@/assets/images/hero-slide-1.jpg';
import heroSlide2 from '@/assets/images/hero-slide-2.jpg';
import heroSlide3 from '@/assets/images/hero-slide-3.jpg';
import heroSlide4 from '@/assets/images/hero-slide-4.jpg';
import heroSlide5 from '@/assets/images/hero-slide-5.jpg';
import tuitionZone1 from '@/assets/images/Tution_zone_1.png';
import tuitionZone2 from '@/assets/images/Tution_zone_2.png';
import tuitionZone3 from '@/assets/images/Tution_zone_3.png';

export const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About Company', href: '#tutor-process', active: false },
  { label: 'Tutors', href: '#recent-tutors', active: false },
  { label: 'Services', href: '#subjects', active: false },
  { label: 'Contact Us', href: '#footer', active: false },
];

export const HERO_SLIDES = [
  {
    badge: 'Welcome to FeeFlex Education',
    title: 'One Stop Solution to All Your Educational Need',
    subtitle: 'FeeFlex Education - Rooting from Education & Moving towards Successful Career',
    img: heroSlide1,
    fallbackImg: heroSlide1,
  },
  {
    badge: 'Welcome to FeeFlex Education',
    title: 'Educational Information at Your Fingertips',
    subtitle: 'Complete Education Solutions with all Its Derivatives',
    img: heroSlide2,
    fallbackImg: heroSlide1,
  },
  {
    badge: 'Welcome to FeeFlex Education',
    title: 'Location No Longer Limits Your Educational Options',
    subtitle: 'Education without Boundaries - We call it as E- Education',
    img: heroSlide3,
    fallbackImg: heroSlide1,
  },
  {
    badge: 'Welcome to FeeFlex Education',
    title: 'Shape Your Career with the Help of FeeFlex Education',
    subtitle: 'A Pathway to a Bright Future',
    img: heroSlide4,
    fallbackImg: heroSlide1,
  },
  {
    badge: 'Welcome to FeeFlex Education',
    title: 'A Knowledge Sharing Platform',
    subtitle: 'An Era of New World of Education',
    img: heroSlide5,
    fallbackImg: heroSlide1,
  },
];

export const SEARCH_OPTIONS = {
  categories: [
    { value: '', label: 'Select Category' },
    { value: 'Home Tuition', label: 'Home Tuition (Class I–XII)' },
    { value: 'Language', label: 'Language Coaching' },
    { value: 'Test Preparations', label: 'Test Preparations (JEE / NEET / SSC)' },
    { value: 'Online 1-on-1', label: 'Online 1-on-1 Tutoring' },
  ],
  qualifications: [
    { value: '', label: 'Select Qualification' },
    { value: 'Graduate', label: 'Graduate (B.Sc / B.A / B.Com / B.Tech)' },
    { value: 'Post Graduate', label: 'Post Graduate (M.Sc / M.A / M.Tech)' },
    { value: 'B.Ed Certified', label: 'B.Ed / M.Ed Certified' },
    { value: 'PhD Scholar', label: 'PhD / Research Scholar' },
    { value: 'Subject Specialist', label: 'Competitive Exam Specialist' },
  ],
  locations: [
    { value: '', label: 'Select Location' },
    { value: 'Delhi', label: 'Delhi' },
    { value: 'Gurgaon', label: 'Gurgaon' },
    { value: 'Faridabad', label: 'Faridabad' },
    { value: 'Noida', label: 'Noida' },
    { value: 'Ghaziabad', label: 'Ghaziabad' },
    { value: 'Patna', label: 'Patna' },
    { value: 'Chandigarh', label: 'Chandigarh' },
    { value: 'Mohali', label: 'Mohali' },
    { value: 'Panchkula', label: 'Panchkula' },
    { value: 'Jaipur', label: 'Jaipur' },
  ],
  feeRanges: ['Any Fee', '₹500 – ₹1,000 / hr', '₹1,000 – ₹2,000 / hr', '₹2,000+ / hr'],
};

export const SAMPLE_TUTORS = [
  { name: 'Ms. Diksha Dwiwedi', subject: 'Informatics Practices & CS', location: 'Delhi', qual: 'Post Graduate (MCA)', fee: '₹1,000 – ₹2,000 / hr', rating: '4.9' },
  { name: 'Raja Kumar', subject: 'Physics & IIT-JEE', location: 'Patna', qual: 'B.Tech • Subject Specialist', fee: '₹1,000 – ₹2,000 / hr', rating: '5.0' },
  { name: 'RAJAT MISHRA', subject: 'Chemistry & MED-NEET', location: 'Chandigarh', qual: 'M.Sc Chemistry', fee: '₹2,000+ / hr', rating: '4.9' },
  { name: 'Deepika', subject: 'Maths & Science (VI-X)', location: 'Delhi', qual: 'B.Sc, B.Ed Certified', fee: '₹500 – ₹1,000 / hr', rating: '4.7' },
  { name: 'Samiksha', subject: 'English & French', location: 'Gurgaon', qual: 'Post Graduate', fee: '₹1,000 – ₹2,000 / hr', rating: '4.8' },
  { name: 'T.KIRAN', subject: 'Computer Science & Python', location: 'Jaipur', qual: 'Graduate (B.E)', fee: '₹500 – ₹1,000 / hr', rating: '4.8' },
];

export const RECENT_TUTORS = [
  {
    name: 'Deepika',
    shortSubject: 'Maths & Science',
    modalSubject: 'Mathematics & Science • Class VI-X',
    city: 'Delhi',
    stars: 4,
    img: '/divya-lakshmi-1789377638-448.jpg',
  },
  {
    name: 'Raja Kumar',
    shortSubject: 'Physics • JEE',
    modalSubject: 'Physics & IIT-JEE Foundation',
    city: 'Patna',
    stars: 5,
    img: '/rohit-garg-1789377629-776.jpg',
  },
  {
    name: 'Ayush Pathak',
    shortSubject: 'Accounts & Econ',
    modalSubject: 'Commerce & Accounts • Class XI-XII',
    city: 'Noida',
    stars: 3,
    img: '/ayush-1789377633-217.jpg',
  },
  {
    name: 'Samiksha',
    shortSubject: 'English & French',
    modalSubject: 'English & French Language',
    city: 'Gurgaon',
    stars: 4,
    img: '/richa-reddy-1789377634-324.jpg',
  },
  {
    name: 'RAJAT MISHRA',
    shortSubject: 'Chemistry • NEET',
    modalSubject: 'Chemistry & MED-NEET Mentor',
    city: 'Chandigarh',
    stars: 5,
    img: '/amit-jain-1789377633-353.jpg',
  },
  {
    name: 'T.KIRAN',
    shortSubject: 'Computer Science',
    modalSubject: 'Computer Science & Informatics Practices',
    city: 'Jaipur',
    stars: 4,
    img: '/bhanu-venkata-sai-kiran-kota-1789377638-768.jpg',
  },
];

export const SUBJECT_CATEGORIES = {
  homeTuition: {
    id: 'home-tuition',
    title: 'Home Tuition',
    badge: '13 Subjects',
    accentRgb: '37, 99, 235',
    borderRgb: '59, 130, 246',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    fallbackImg: heroSlide3,
    subjects: [
      'Class I-V',
      'Class VI-X',
      'Class XI-XII',
      'English',
      'Maths',
      'Physics',
      'Chemistry',
      'Biology',
      'Commerce',
      'Accounts',
      'Humanities',
      'Computer Science',
      'Business Studies',
    ],
  },
  language: {
    id: 'language',
    title: 'Language',
    badge: '9 Languages',
    accentRgb: '14, 165, 233',
    borderRgb: '14, 165, 233',
    img: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=900&q=80',
    fallbackImg: heroSlide4,
    subjects: [
      { label: 'English', value: 'English Language' },
      { label: 'French', value: 'French' },
      { label: 'Hindi', value: 'Hindi' },
      { label: 'Chinese (Mandarin)', value: 'Chinese (Mandarin)' },
      { label: 'Japanese', value: 'Japanese' },
      { label: 'Spanish', value: 'Spanish' },
      { label: 'German', value: 'German' },
      { label: 'Portuguese', value: 'Portuguese' },
      { label: 'Russian', value: 'Russian' },
    ],
  },
  testPrep: {
    id: 'test-prep',
    title: 'Test Preparations',
    badge: '10 Exam Tracks',
    accentRgb: '99, 102, 241',
    borderRgb: '79, 70, 229',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    fallbackImg: heroSlide1,
    subjects: [
      'NDA, CDS, SSB',
      'Bank PO, Bank Clerk',
      'RRB',
      'SSC CGL',
      'LIC AAO',
      'NET',
      'TET',
      'IIT-JEE',
      'CAT, MAT, XAT, CET, CSAT',
      'MED-NEET',
    ],
  },
};

export const ARTICLES = [
  {
    date: '30th May, 2023',
    cardTitle: 'Success : Student should follow these ma...',
    cardExcerpt: 'Students need to score well in their exams and upgrade their execution. We at FeeFlex Education,...',
    modalTitle: 'Success : Student should follow these mantras for top exam results',
    body: 'Students need to score well in their exams and upgrade their execution. We at FeeFlex Education believe consistency, active recall, and structured mock test analysis are the true pillars of academic excellence. Breaking down vast syllabi into weekly milestones with a dedicated mentor ensures zero last-minute panic and higher retention.',
    img: tuitionZone1,
    fallbackImg: tuitionZone1,
  },
  {
    date: '29th May, 2023',
    cardTitle: 'Soft Skills - Necessity to Beat the Compe...',
    cardExcerpt: 'Soft skills in every practical sense imply the ways you act in the master world. Your coordinated effort with ...',
    modalTitle: 'Soft Skills - Necessity to Beat the Competition',
    body: 'Soft skills in every practical sense imply the ways you act in the modern world. Your coordinated effort with peers, articulate communication, emotional intelligence, and presentation confidence set you apart far beyond textbook grades. Our language and personality mentors integrate real-world communication drills into every session.',
    img: tuitionZone2,
    fallbackImg: tuitionZone2,
  },
  {
    date: '23rd January, 2019',
    cardTitle: 'PREPARATORY LEAVES : how to make the bes...',
    cardExcerpt: 'Preparation between the exams might feel very hectic right! But there is nothing to worry about if you have...',
    modalTitle: 'PREPARATORY LEAVES : how to make the best use of it!',
    body: 'Preparation between the exams might feel very hectic right! But there is nothing to worry about if you have a clear revision timetable. Prioritize high-weightage chapters first, solve previous 5-year board module papers under timed conditions, and keep short summary flashcards handy for the final morning review.',
    img: tuitionZone3,
    fallbackImg: tuitionZone3,
  },
];

export const REVIEWS = [
  {
    role: 'Student',
    name: 'Shweta M, XII, CBSE',
    org: 'DAV Public School',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    fallbackAvatar: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=SM',
    fullStars: 4,
    halfStar: true,
    text: '"At the time I have started online search for tutor I never thought that I would receive so effective response. In 11th standard I hired an Informatics Practices (IP) teacher from FeeFlex Education, Tutor Ms. Diksha Dwiwedi was so good. She had guided me though her pre-prepared module papers and kept me motivated during the exam. My parents are very happy with my marks."',
  },
  {
    role: 'Parent',
    name: 'Anurag Verma, Parent (Class X)',
    org: 'Delhi Public School, R.K. Puram',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    fallbackAvatar: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=AV',
    fullStars: 5,
    halfStar: false,
    text: '"FeeFlex Education made finding a reliable Mathematics and Physics home tutor in Delhi completely effortless. Within 24 hours we had a free demo class scheduled, and my son’s confidence in problem-solving jumped dramatically within two months. Transparent fee structure and very responsive coordinators."',
  },
  {
    role: 'Tutor',
    name: 'Rajat Mishra, Chemistry Educator',
    org: 'Verified Tutor • Chandigarh',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    fallbackAvatar: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=RM',
    fullStars: 5,
    halfStar: false,
    text: '"Joining FeeFlex Education as a verified tutor has helped me connect with serious NEET and Class XII aspirants across Chandigarh and Mohali. The student enquiries are genuine, demo scheduling is smooth, and the platform truly values dedicated teachers."',
  },
  {
    role: 'Parent',
    name: 'Meenakshi Kapoor, Parent (Class VIII)',
    org: 'Gurgaon • Home Tuition',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    fallbackAvatar: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=MK',
    fullStars: 5,
    halfStar: false,
    text: '"The verified tutor matching and clear monthly fee tracking gave us total peace of mind. Samiksha ma’am helped my daughter strengthen both spoken English and French grammar within one term."',
  },
  {
    role: 'Tutor',
    name: 'Raja Kumar, Physics Mentor',
    org: 'Verified Tutor • Patna',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    fallbackAvatar: 'https://placehold.co/150x150/4F46E5/FFFFFF?text=RK',
    fullStars: 5,
    halfStar: false,
    text: '"FeeFlex connects educators directly with motivated learners in our city. Scheduling demo sessions and keeping parents updated on weekly test progress has never been simpler."',
  },
];

export const SERVING_AREA_GRID = [
  'Delhi',
  'Mohali',
  'Gurgaon',
  'Panchkula',
  'Faridabad',
  'Jaipur',
  'Noida',
  'Ghaziabad',
  'Patna',
  'Chandigarh',
];

export const ENQUIRY_CITIES = [
  'Delhi',
  'Gurgaon',
  'Noida',
  'Faridabad',
  'Ghaziabad',
  'Chandigarh',
  'Mohali',
  'Panchkula',
  'Patna',
  'Jaipur',
];
