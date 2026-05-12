export const interviewCategories = [
  { id: 1, title: 'Frontend Developer', icon: '🎨', questions: 45, difficulty: 'Medium', color: 'from-blue-500 to-cyan-500', tag: 'Popular', desc: 'HTML, CSS, JS, Performance & Browser APIs' },
  { id: 2, title: 'React Developer', icon: '⚛️', questions: 60, difficulty: 'Hard', color: 'from-primary-500 to-primary-400', tag: 'Trending', desc: 'Hooks, State, Redux, Testing & Optimization' },
  { id: 3, title: 'JavaScript', icon: '🟨', questions: 80, difficulty: 'Medium', color: 'from-yellow-500 to-orange-500', tag: 'Core', desc: 'ES6+, Async, Closures, Prototypes & DOM' },
  { id: 4, title: 'Backend Developer', icon: '⚙️', questions: 55, difficulty: 'Hard', color: 'from-green-500 to-emerald-500', tag: 'In Demand', desc: 'Node.js, REST APIs, Auth & Databases' },
  { id: 5, title: 'Java Full Stack', icon: '☕', questions: 70, difficulty: 'Hard', color: 'from-orange-500 to-red-500', tag: 'Hot', desc: 'Spring Boot, Hibernate, MySQL & Microservices' },
  { id: 6, title: 'HR Interview', icon: '🤝', questions: 30, difficulty: 'Easy', color: 'from-purple-500 to-pink-500', tag: 'Essential', desc: 'Behavioral, Situational & Culture Fit' },
  { id: 7, title: 'Database & SQL', icon: '🗄️', questions: 40, difficulty: 'Medium', color: 'from-teal-500 to-cyan-600', tag: 'Evergreen', desc: 'Queries, Joins, Indexes & Optimization' },
  { id: 8, title: 'UI/UX Design', icon: '✏️', questions: 25, difficulty: 'Easy', color: 'from-pink-500 to-rose-500', tag: 'Creative', desc: 'Design Principles, Figma & User Research' },
];

export const mockQuestions = {
  react: [
    { id: 1, question: 'What is the difference between useState and useRef?', category: 'Hooks', difficulty: 'Medium', hint: 'Think about renders and mutable values.', answer: 'useState triggers re-render on change; useRef does not. useRef holds mutable values that persist across renders without causing a re-render.' },
    { id: 2, question: 'Explain the concept of React reconciliation.', category: 'Core', difficulty: 'Hard', hint: 'Virtual DOM comparison algorithm.', answer: 'React uses a diffing algorithm to compare the virtual DOM tree with the previous version. It updates only what has changed using keys to identify list items.' },
    { id: 3, question: 'What are React Portals and when would you use them?', category: 'Advanced', difficulty: 'Hard', hint: 'Think about modals and z-index issues.', answer: 'Portals allow rendering children outside the parent DOM hierarchy. Useful for modals, tooltips, and dropdowns where CSS stacking contexts cause issues.' },
    { id: 4, question: 'How does useCallback differ from useMemo?', category: 'Hooks', difficulty: 'Medium', hint: 'Memoization of functions vs values.', answer: 'useCallback memoizes a function reference; useMemo memoizes the return value of a function. Both prevent unnecessary re-computations.' },
    { id: 5, question: 'Explain React Context and its limitations.', category: 'State', difficulty: 'Medium', hint: 'Global state without prop drilling.', answer: 'Context provides a way to pass data through the component tree without props. Limitation: all consumers re-render when context value changes, which can hurt performance.' },
  ],
  javascript: [
    { id: 1, question: 'Explain event loop, call stack, and microtasks.', category: 'Async', difficulty: 'Hard', hint: 'Think about synchronous vs asynchronous execution.', answer: 'The call stack handles synchronous code. The event loop moves async callbacks from the task queue to the call stack when it\'s empty. Microtasks (Promises) are processed before macrotasks (setTimeout).' },
    { id: 2, question: 'What is closure and provide a practical use case?', category: 'Core', difficulty: 'Medium', hint: 'Functions remembering their lexical scope.', answer: 'A closure is a function that retains access to its outer scope even after the outer function returns. Used in data encapsulation, currying, and module patterns.' },
  ],
  java: [
    { id: 1, question: 'What is the difference between @RestController and @Controller in Spring Boot?', category: 'Spring Boot', difficulty: 'Easy', hint: 'Think about response types.', answer: '@RestController is @Controller + @ResponseBody combined. It returns JSON/XML responses directly. @Controller returns view names resolved by ViewResolver.' },
    { id: 2, question: 'Explain Spring Boot auto-configuration mechanism.', category: 'Spring Boot', difficulty: 'Medium', hint: 'How Spring Boot sets up beans automatically.', answer: 'Spring Boot scans classpath dependencies and auto-configures beans based on @ConditionalOnClass, @ConditionalOnMissingBean annotations using spring.factories / AutoConfiguration.imports.' },
  ],
};

export const dashboardStats = [
  { label: 'Interviews Completed', value: '47', change: '+12%', icon: '🎯', color: 'primary' },
  { label: 'Current Streak', value: '14 days', change: '+3 days', icon: '🔥', color: 'orange' },
  { label: 'Avg. Score', value: '82%', change: '+5%', icon: '📈', color: 'accent' },
  { label: 'Skills Mastered', value: '23', change: '+4', icon: '⚡', color: 'purple' },
];

export const weeklyProgress = [
  { day: 'Mon', score: 65, interviews: 2 },
  { day: 'Tue', score: 72, interviews: 3 },
  { day: 'Wed', score: 68, interviews: 1 },
  { day: 'Thu', score: 85, interviews: 4 },
  { day: 'Fri', score: 78, interviews: 3 },
  { day: 'Sat', score: 90, interviews: 5 },
  { day: 'Sun', score: 88, interviews: 2 },
];

export const skillProgress = [
  { skill: 'React.js', level: 82, color: '#5865f2' },
  { skill: 'JavaScript', level: 75, color: '#f59e0b' },
  { skill: 'Java / Spring Boot', level: 68, color: '#ef4444' },
  { skill: 'SQL & Databases', level: 70, color: '#06b6d4' },
  { skill: 'System Design', level: 45, color: '#8b5cf6' },
  { skill: 'DSA', level: 55, color: '#10b981' },
];

export const recentActivity = [
  { id: 1, type: 'completed', title: 'React Developer Interview', score: 87, time: '2h ago', icon: '⚛️' },
  { id: 2, type: 'completed', title: 'JavaScript Core Concepts', score: 92, time: '5h ago', icon: '🟨' },
  { id: 3, type: 'started', title: 'Java Full Stack Round', score: null, time: '1d ago', icon: '☕' },
  { id: 4, type: 'completed', title: 'HR Behavioral Interview', score: 78, time: '2d ago', icon: '🤝' },
  { id: 5, type: 'completed', title: 'SQL & Database Round', score: 83, time: '3d ago', icon: '🗄️' },
];

export const performanceData = [
  { month: 'Jan', score: 62 },
  { month: 'Feb', score: 68 },
  { month: 'Mar', score: 71 },
  { month: 'Apr', score: 75 },
  { month: 'May', score: 73 },
  { month: 'Jun', score: 80 },
  { month: 'Jul', score: 82 },
  { month: 'Aug', score: 85 },
];

export const categoryDistribution = [
  { name: 'React', value: 35, fill: '#5865f2' },
  { name: 'JavaScript', value: 25, fill: '#f59e0b' },
  { name: 'Java', value: 20, fill: '#ef4444' },
  { name: 'SQL', value: 12, fill: '#06b6d4' },
  { name: 'HR', value: 8, fill: '#8b5cf6' },
];

export const testimonials = [
  { name: 'Rahul Sharma', role: 'Frontend Dev @ Flipkart', avatar: 'RS', text: 'SmartHire AI completely transformed my interview prep. Cleared 3 rounds at Flipkart after just 2 weeks!', rating: 5 },
  { name: 'Priya Nair', role: 'Full Stack @ Razorpay', avatar: 'PN', text: 'The mock interviews are incredibly realistic. I was fully confident walking into my dream company interview.', rating: 5 },
  { name: 'Arjun Mehta', role: 'Java Dev @ TCS Digital', avatar: 'AM', text: 'Resume analyzer caught missing skills I didn\'t even realize. Got an interview call within a week!', rating: 5 },
  { name: 'Sneha Kulkarni', role: 'React Dev @ Zomato', avatar: 'SK', text: 'Best platform for interview prep. The analytics helped me track exactly where I needed to improve.', rating: 5 },
];

export const pricingPlans = [
  {
    name: 'Free', price: 0, period: 'forever',
    features: ['5 Mock Interviews/month', '2 Resume Scans', 'Basic Analytics', 'Community Access', '100+ Practice Questions'],
    cta: 'Get Started Free', popular: false,
  },
  {
    name: 'Pro', price: 499, period: 'month',
    features: ['Unlimited Mock Interviews', 'Unlimited Resume Scans', 'Advanced Analytics', 'AI-Powered Feedback', '1000+ Practice Questions', 'Priority Support', 'Interview Roadmaps'],
    cta: 'Start Pro Trial', popular: true,
  },
  {
    name: 'Team', price: 1999, period: 'month',
    features: ['Everything in Pro', 'Up to 10 Members', 'Team Analytics Dashboard', 'Custom Interview Sets', 'Dedicated Manager', 'API Access', 'White Label Option'],
    cta: 'Contact Sales', popular: false,
  },
];

export const faqs = [
  { q: 'How does the AI interview simulation work?', a: 'Our AI analyzes your responses in real-time, comparing them against expert answers to give you detailed feedback on accuracy, depth, and communication clarity.' },
  { q: 'Is the resume analyzer accurate?', a: 'Yes — it parses your resume and matches skills against current job market demands, giving you a score and specific improvement suggestions.' },
  { q: 'Can I practice for specific companies?', a: 'We have company-specific question banks for top tech firms like Google, Amazon, Flipkart, and more (available in Pro plan).' },
  { q: 'How often is the question bank updated?', a: 'Our team curates and updates questions weekly based on real interview reports from our user community.' },
  { q: 'Is there a refund policy?', a: 'Yes — we offer a 7-day no-questions-asked refund policy on all paid plans.' },
];

export const companies = ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Razorpay', 'Swiggy', 'Zomato', 'PhonePe', 'CRED', 'Meesho'];

export const achievements = [
  { id: 1, title: 'First Interview', icon: '🎯', desc: 'Completed your first mock interview', earned: true },
  { id: 2, title: '7-Day Streak', icon: '🔥', desc: 'Practiced for 7 consecutive days', earned: true },
  { id: 3, title: 'Score 90+', icon: '⭐', desc: 'Scored above 90% in any interview', earned: true },
  { id: 4, title: 'Resume Pro', icon: '📄', desc: 'Analyzed 5 resumes', earned: false },
  { id: 5, title: 'Master Coder', icon: '💻', desc: 'Completed all coding rounds', earned: false },
  { id: 6, title: '30-Day Streak', icon: '🏆', desc: 'Practiced for 30 consecutive days', earned: false },
];
