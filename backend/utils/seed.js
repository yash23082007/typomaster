import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Text from '../models/Text.js';

dotenv.config();

const sampleTexts = [
  {
    title: 'The Art of Programming',
    body: 'Programming is not just about writing code; it is about solving problems and creating solutions that make a difference. Every line of code you write is a step toward building something meaningful. Whether you are developing a mobile app, designing a website, or working on artificial intelligence, the foundation remains the same: logic, creativity, and persistence.',
    difficulty: 'medium',
    language: 'en',
    category: 'programming'
  },
  {
    title: 'The Power of Practice',
    body: 'Success in any field requires dedication and consistent practice. Athletes train daily, musicians rehearse for hours, and professionals refine their skills continuously. The same principle applies to typing. Regular practice improves muscle memory, increases speed, and reduces errors. Set aside time each day to practice, and you will see remarkable progress.',
    difficulty: 'easy',
    language: 'en',
    category: 'motivation'
  },
  {
    title: 'Web Development Modern Stack',
    body: 'Modern web development involves a complex ecosystem of frameworks and tools. React has revolutionized front-end development with its component-based architecture. Node.js enables JavaScript on the server side. TypeScript adds static typing for better code quality. MongoDB provides flexible NoSQL database solutions. Together, these technologies create powerful, scalable web applications.',
    difficulty: 'hard',
    language: 'en',
    category: 'programming'
  },
  {
    title: 'The Digital Revolution',
    body: 'The internet has transformed how we communicate, work, and live. Social media connects billions of people across the globe. E-commerce has changed retail forever. Cloud computing enables businesses to scale rapidly. Artificial intelligence is reshaping industries. This digital revolution is just beginning, and the future holds endless possibilities for innovation.',
    difficulty: 'medium',
    language: 'en',
    category: 'technology'
  },
  {
    title: 'Common English Words',
    body: 'the and for are but not you all can her was one our out day get has him his how man new now old see two way who boy did its let put say she too use dad may oil big use yes had why ask men try car run sea sir end son top own row sun age ago off act led die arm nor sir hot cat job yet law low cup top cut gun yes',
    difficulty: 'easy',
    language: 'en',
    category: 'words'
  },
  {
    title: 'Artificial Intelligence Future',
    body: 'Artificial intelligence is advancing at an unprecedented pace. Machine learning algorithms can now recognize patterns, make predictions, and even create art. Natural language processing enables computers to understand human speech. Computer vision allows machines to interpret images and videos. As AI continues to evolve, it will revolutionize healthcare, transportation, education, and countless other fields.',
    difficulty: 'hard',
    language: 'en',
    category: 'technology'
  },
  {
    title: 'The Entrepreneurial Mindset',
    body: 'Starting a business requires vision, courage, and resilience. Entrepreneurs see opportunities where others see obstacles. They embrace failure as a learning experience and persist through challenges. Building a successful company involves understanding your customers, creating value, and adapting to market changes. The journey is difficult, but the rewards of creating something from nothing are immeasurable.',
    difficulty: 'medium',
    language: 'en',
    category: 'business'
  },
  {
    title: 'Climate Change Challenge',
    body: 'Climate change represents one of the greatest challenges facing humanity. Rising temperatures, extreme weather events, and sea level rise threaten ecosystems and communities worldwide. Addressing this crisis requires global cooperation, sustainable practices, and innovative technologies. Renewable energy, carbon capture, and conservation efforts are essential. Every individual action matters in the fight against climate change.',
    difficulty: 'medium',
    language: 'en',
    category: 'science'
  },
  {
    title: 'Advanced JavaScript Concepts',
    body: 'Understanding closures, promises, async await, and event loops is crucial for mastering JavaScript. Closures enable data privacy and factory functions. Promises handle asynchronous operations elegantly. The event loop manages callback execution. Prototypal inheritance differs from classical inheritance. Arrow functions provide concise syntax but behave differently with context binding.',
    difficulty: 'hard',
    language: 'en',
    category: 'programming'
  },
  {
    title: 'Quick Typing Warm Up',
    body: 'the quick brown fox jumps over the lazy dog pack my box with five dozen liquor jugs how vexingly quick daft zebras jump sphinx of black quartz judge my vow quick zephyrs blow vexing daft jim waltz nymph for quick jigs vex',
    difficulty: 'easy',
    language: 'en',
    category: 'practice'
  },
  {
    title: 'Data Science Analytics',
    body: 'Data science combines statistics, programming, and domain expertise to extract insights from data. Python and R are popular languages for analysis. Pandas and NumPy enable efficient data manipulation. Visualization libraries like Matplotlib and Seaborn communicate findings effectively. Machine learning models predict outcomes and identify patterns. Big data technologies process massive datasets at scale.',
    difficulty: 'hard',
    language: 'en',
    category: 'programming'
  },
  {
    title: 'The Learning Journey',
    body: 'Learning is a lifelong adventure that never truly ends. Every day presents opportunities to acquire new knowledge and skills. Reading expands your perspective, practice builds competence, and teaching reinforces understanding. Embrace curiosity, ask questions, and remain open to new ideas. The most successful people are perpetual students who never stop growing.',
    difficulty: 'easy',
    language: 'en',
    category: 'motivation'
  },
  {
    title: 'Cybersecurity Essentials',
    body: 'Protecting digital assets requires vigilance and best practices. Strong passwords, two-factor authentication, and regular updates form the foundation of security. Encryption protects data in transit and at rest. Firewalls block unauthorized access. Security audits identify vulnerabilities. As cyber threats evolve, staying informed and proactive is essential for individuals and organizations alike.',
    difficulty: 'hard',
    language: 'en',
    category: 'technology'
  },
  {
    title: 'Creative Writing Process',
    body: 'Writing begins with an idea, a spark of inspiration that demands expression. Brainstorming generates possibilities, outlining provides structure, and drafting brings words to life. Revision refines the message, editing polishes the prose, and proofreading catches final errors. Great writing requires patience, practice, and a willingness to rewrite until the piece truly shines.',
    difficulty: 'medium',
    language: 'en',
    category: 'literature'
  },
  {
    title: 'Health and Wellness',
    body: 'Maintaining good health involves balanced nutrition, regular exercise, adequate sleep, and stress management. Fresh fruits and vegetables provide essential nutrients. Cardiovascular exercise strengthens the heart, while strength training builds muscle. Quality sleep allows the body to recover and repair. Mindfulness and meditation reduce stress and improve mental clarity.',
    difficulty: 'medium',
    language: 'en',
    category: 'health'
  }
];

async function seed() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not set');
  }

  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  await Text.deleteMany({});
  await Text.insertMany(sampleTexts);

  console.log('Database seeded with sample texts');
  await mongoose.connection.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
