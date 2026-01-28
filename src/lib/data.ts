import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    // Fallback for safety, though data should be consistent
    return {
        id: 'fallback',
        description: 'A placeholder image',
        imageUrl: 'https://picsum.photos/seed/fallback/200/200',
        imageHint: 'placeholder'
    };
  }
  return image;
};


export const tutors = [
  {
    id: '1',
    name: 'Dr. Eleanor Vance',
    subjects: ['Physics', 'Calculus', 'Astrophysics'],
    price: 75,
    rating: 4.9,
    reviews: [
      { id: 1, name: 'Alex', rating: 5, comment: 'Dr. Vance is an amazing physics tutor. She makes complex topics so easy to understand!' },
      { id: 2, name: 'Mia', rating: 5, comment: 'Helped me ace my calculus exam. Highly recommend.' },
    ],
    experience: '10+ years as a university professor and private tutor. PhD in Theoretical Physics from MIT.',
    qualifications: ['PhD in Theoretical Physics, MIT', 'M.S. in Applied Mathematics, Stanford'],
    availability: ['9am-12pm', '2pm-5pm', '9am-12pm'],
    image: getImage('tutor-1'),
    bio: 'Passionate about demystifying the world of physics and math. My goal is to empower students to think critically and solve problems with confidence. I use a mix of visual aids and real-world examples to make learning engaging.'
  },
  {
    id: '2',
    name: 'Benjamin Carter',
    subjects: ['History', 'Literature', 'Writing'],
    price: 50,
    rating: 4.8,
    reviews: [
      { id: 1, name: 'Jordan', rating: 5, comment: 'Ben is fantastic. He brought history to life for me.' },
      { id: 2, name: 'Chloe', rating: 4, comment: 'My essay writing has improved so much with his guidance.' },
    ],
    experience: '5 years of tutoring experience with high school and college students. Published author.',
    qualifications: ['M.A. in English Literature, University of Oxford', 'B.A. in History, Yale University'],
    availability: ['4pm-7pm', '4pm-7pm', '10am-1pm'],
    image: getImage('tutor-2'),
    bio: 'I believe stories are the best way to learn. Whether it\'s a historical event or a classic novel, I help students uncover the narratives that shape our world and find their own voice in writing.'
  },
  {
    id: '3',
    name: 'Sophia Chen',
    subjects: ['Biology', 'Chemistry', 'Organic Chemistry'],
    price: 65,
    rating: 5,
    reviews: [
      { id: 1, name: 'Liam', rating: 5, comment: 'Sophia is the best! I finally understand organic chemistry.' },
      { id: 2, name: 'Olivia', rating: 5, comment: 'Patient, knowledgeable, and great at explaining things.' },
    ],
    experience: 'Pre-med graduate with 4 years of experience as a teaching assistant and tutor for STEM subjects.',
    qualifications: ['B.S. in Molecular Biology, Johns Hopkins University', 'MCAT Score: 525'],
    availability: ['6pm-9pm', '6pm-9pm', '1pm-4pm'],
    image: getImage('tutor-3'),
    bio: 'I love breaking down complex biological and chemical processes into manageable pieces. I focus on building a strong conceptual foundation to ensure long-term success, especially for students on a pre-health track.'
  },
  {
    id: '4',
    name: 'David Rodriguez',
    subjects: ['Spanish', 'French', 'ESL'],
    price: 45,
    rating: 4.7,
    reviews: [
      { id: 1, name: 'Emily', rating: 5, comment: 'Learning Spanish with David has been a wonderful experience. He is very patient and makes the lessons fun.' },
    ],
    experience: 'Certified language instructor with 8 years of teaching experience in both classroom and one-on-one settings.',
    qualifications: ['Certified Language Instructor (DELE, DELF)', 'B.A. in Linguistics, University of Barcelona'],
    availability: ['10am-1pm', '10am-1pm', '2pm-5pm'],
    image: getImage('tutor-4'),
    bio: 'Hola! Bonjour! I\'m a language enthusiast dedicated to helping students achieve fluency. My sessions are immersive and conversational, focusing on practical communication skills from day one.'
  },
  {
    id: '5',
    name: 'Marcus Holloway',
    subjects: ['Computer Science', 'Python', 'Java'],
    price: 70,
    rating: 4.9,
    reviews: [
      { id: 1, name: 'Sam', rating: 5, comment: 'Great for coding interview prep! Marcus knows his stuff.' },
      { id: 2, name: 'Fiona', rating: 5, comment: 'I went from knowing nothing to building my own Python project. Awesome tutor.' },
    ],
    experience: 'Software Engineer at a major tech company with 6 years of industry experience. Passionate about mentoring the next generation of coders.',
    qualifications: ['M.Eng in Computer Science, Cornell University', 'Senior Software Engineer'],
    availability: ['7pm-9pm', '7pm-9pm'],
    image: getImage('tutor-5'),
    bio: 'I bridge the gap between academic concepts and real-world software development. I specialize in data structures, algorithms, and practical programming skills to help you land your dream job or ace your CS courses.'
  },
  {
    id: '6',
    name: 'Isabella Rossi',
    subjects: ['Art History', 'Studio Art', 'Graphic Design'],
    price: 55,
    rating: 4.8,
    reviews: [
      { id: 1, name: 'Noah', rating: 5, comment: 'Incredibly inspiring. She helped me build my portfolio for art school.' },
    ],
    experience: 'Professional graphic designer and artist with a passion for art education. Has taught workshops at local art centers.',
    qualifications: ['MFA in Visual Communication, Rhode Island School of Design (RISD)', 'Practicing Artist'],
    availability: ['1pm-4pm', '1pm-4pm', '10am-1pm'],
    image: getImage('tutor-6'),
    bio: 'I believe everyone has a creative spark. My goal is to help you find and nurture yours, whether through understanding the great masters, mastering a new artistic technique, or learning the principles of modern design.'
  },
];

export type Tutor = typeof tutors[0];
export type Review = typeof tutors[0]['reviews'][0];

export const subjects = [...new Set(tutors.flatMap(t => t.subjects))].sort();
