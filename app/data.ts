export const navItems = [
  { name: "Home", link: "#home" },
  { name: "About Us", link: "#about" },
  { name: "Team", link: "#team" },
  { name: "Events", link: "#events" },
  { name: "Gallery", link: "#gallery" },
];

//About

export const thumbnails = {
  1: "/images/1.webp",
  2: "/images/2.webp",
  3: "/images/3.webp",
  4: "/images/4.webp",
};

//MeetTheTeam
interface TeamMember {
  src: string;
  name: string;
}

interface Team {
  name: string;
  lead?: { src: string; name: string };
  members: TeamMember[];
}

export const teams: Team[] = [
  {
    name: "Core Team",
    members: [
      { src: "/images/c1.webp", name: "President<br />Gayathri Binoj" },
      {
        src: "/images/c2.webp",
        name: "Vice President<br />Abhishek Joby",
      },
      { src: "/images/c3.webp", name: "Secretary<br />Ayyappadas S" },
      {
        src: "/images/c4.webp",
        name: "Joint Secretary<br />Fathima Naja",
      },
      { src: "/images/c5.webp", name: "Treasurer<br />Suraj Panickar" },
      { src: "/images/c6.webp", name: "Executive Coordinator<br />Vishnu M P<br />" }
    ],
  },
  {
    name: "Technical Team",
    lead: {
      src: "/images/techlead.webp",
      name: "George <br />Soorya Das K S<br /> ( Lead )",
    },
    members: [
      { src: "/images/tech1.webp", name: "Riyan Raz<br/> (Co-Lead)" },
      // { src: "/images/tech2.webp", name: "Abhishek Joby" },
      // { src: "/images/tech3.webp", name: "Soorya Das K S" },
      // { src: "/images/tech4.webp", name: "K J Theophene Xavier Lynn" },
    ],
  },
  {
    name: "Marketing Team",
    lead: {
      src: "/images/marklead.jpg",
      name: "Alina Mary John<br /> ( Lead )",
    },
    members: [
      { src: "/images/mark1.jpg", name: "Ben George Simon <br/> (Co-Lead)" },
      { src: "/images/mark2.jpg", name: "Avanthika S" },
      // { src: "/images/mark3.webp", name: "Alina Mary John" },
    ],
  },
  {
    name: "Operations Team",
    lead: { src: "/images/oplead.jpg", name: "Aron Varghese John<br /> ( Lead )" },
    members: [
      { src: "/images/op1.jpg", name: "Sneha Phinoo<br/>(Co-Lead)" },
      { src: "/images/op2.jpeg", name: "Jovit Jerry" },
      { src: "/images/op3.jpg", name: "Elizabeth Joby" },
      { src: "/images/op4.jpg", name: "Lanet Varghese" },
    ],
  },
  {
    name: "Documentation Team",
    lead: {
      src: "/images/doclead.jpg",
      name: "Aaafiya Shameer<br /> ( Lead )",
    },
    members: [
      { src: "/images/doc1.jpg", name: "June Maria Sudhil<br/> (Co-Lead)" },
      { src: "/images/doc2.jpg", name: "Anjali Shaju" },
      // { src: "/images/doc3.webp", name: "Fathima Naja" },
    ],
  },
  {
    name: "Creative Team",
    lead: {
      src: "/images/crlead.jpg",
      name: "Sreya Raj<br /> ( Lead )",
    },
    members: [
      { src: "/images/cr1.jpg", name: "Kripa Ann John<br/> (Co-Lead)" },
      { src: "/images/cr2.jpg", name: "Vaishnavi Dev" },
      { src: "/images/cr3.jpg", name: "Krishna Priya K R" },
      // { src: "/images/cr4.webp", name: "Cyriac James Boby" },
    ],
  },
  {
    name: "Coordinators",
    members: [
      { src: "/images/cord1.webp", name: "Coordinator<br />Dr. Tripti C" },
      {
        src: "/images/cord2.webp",
        name: "Associate Coordinator<br />Ms. Bency Wilson",
      },
    ],
  },
];

//Events
export const upcomingEvents = [
  {
    id: 1,
    title: "AGM",
    description: "Coming Soon...",
    imageUrl: "",
    link: "https://your-link-here.com",
  },
  // Add more upcoming events as needed
];

export const pastEvents = [
  {
    id: 1,
    title: "From Scratch",
    description:
      "A hands-on Scratch workshop. The event was exclusively for the first years from all branches. ",
    imageUrl: "/images/pe1.webp",
  },
  {
    id: 2,
    title: "Min to Win",
    description:
      "An engaging jam session for 1st-year students to enhance their spontaneous speaking skills.",
    imageUrl: "/images/pe2.webp",
  },
  {
    id: 3,
    title: "GitHub Workshop",
    description:
      "The purpose of this online meet was to provide participants with valuable insights into GitHub.",
    imageUrl: "/images/pe3.webp",
  },
  {
    id: 4,
    title: "Coding 101",
    description: "A special coding challenge tailored for first-year students.",
    imageUrl: "/images/pe4.webp",
  },
  {
    id: 5,
    title: "Say Cheese",
    description:
      "This one-hour extravaganza celebrated creativity, spontaneity, and the art of capturing moments through the lens.",
    imageUrl: "/images/pe5.webp",
  },
  {
    id: 6,
    title: "Cyber Sense",
    description:
      "An insightful seminar featuring Geevarghese Regi as the resource person, who delved into the fundamentals of cybersecurity.",
    imageUrl: "/images/pe6.webp",
  },
  {
    id: 8,
    title: "ByteWise",
    description: "An an exciting technical quiz competition.",
    imageUrl: "/images/pe8.webp",
  },
  {
    id: 9,
    title: "Coder of the Month November",
    description:
      "A coding challenge, open to all students from various branches.",
    imageUrl: "/images/pe9.webp",
  },
  {
    id: 10,
    title: "TechFemme",
    description:
      "A one week long quiz competion was conducted as part of Woman's Day",
    imageUrl: "/images/pe10.webp",
  },
  {
    id: 11,
    title: "Coder of the Month March",
    description:
      "A coding challenge, open to all students from various branches.",
    imageUrl: "/images/pe11.webp",
  },
  {
    id: 12,
    title: "ML 101",
    description:
      "An online hands-on workshop that helped the participants to delve deep into the realms of NLP and Deep Learning.",
    imageUrl: "/images/pe12.webp",
  },
  {
    id: 13,
    title: "Coder of the Month Aaugust",
    description:
      "A coding challenge, open to all students from various branches.",
    imageUrl: "/images/pe13.webp",
  },
  {
    id: 14,
    title: "NeuroVerse",
    description:
      "A session on the cutting-edge world of AI and machine learning. The session was handled by Mr. Nandakishor M",
    imageUrl: "/images/pe14.webp",
  },
  {
    id: 15,
    title: "GridStory",
    description:
      "The competition tasked participants with crafting a compelling story using AI-generated images.",
    imageUrl: "/images/pe15.webp",
  },
  {
    id: 16,
    title: "Machaane Pani Paali",
    description:
      "An online, hands-on workshop. The event aimed to introduce participants to MachanScript, a new programming language developed by George Emmanuel Thomas.",
    imageUrl: "/images/pe16.webp",
  },
  {
    id: 17,
    title: "Inauguration of Techna XV",
    description:
      "Inauguration of Techna XV the launch of the 15 years anniversary celebration of the RSET CSI SB ,TECHNA 15 and the launch of our official website.",
    imageUrl: "/images/pe17.webp",
  },
  {
    id: 18,
    title: "Code-a-pookalam",
    description:
      "As part of the Onam festivities, the CSI RSET Student Branch organized Code-a-Pookalam, an innovative event aimed at blending coding skills with artistic vision to celebrate Kerala's heritage. Open to students from all years and other colleges, this unique competition invited participants to create a digital pookalam (floral design) using code",
    imageUrl: "/images/pe18.webp",
  },
  {
    id: 19,
    title: "Mavelikk Oru Portfolio",
    description:
      "As part of the Onam celebrations, CSI RSET Student Branch hosted 'Mavelikk Oru Portfolio', a creative design event that invited participants to craft a unique portfolio for Maveli, the legendary king. Open to students from all years and other colleges",
    imageUrl: "/images/pe19.webp",
  },
  {
    id: 20,
    title: "Hear It From Your Senior",
    description:
      "As part of Homecoming Week 2.0, the CSI RSET Student Branch hosted 'Hear It from Your Senior', an inspiring online event on September 21, 2024, featuring alumnus Ajoe Joseph. He shared his journey, tech industry experiences, and practical advice, inspiring first-year students as they began their engineering paths within the CSI RSET community.",
    imageUrl: "/images/pe20.webp",
  },
  {
    id: 21,
    title: "Mastering C",
    description:
      "On October 4, 2024, as part of Homecoming Week 2.0, CSI RSET SB organized an offline C programming workshop, 'Mastering C', led by Savio Sunny of S7 AD. Designed for first-year students, the workshop covered essential programming concepts with hands-on exercises, helping participants build confidence and enhance their coding and problem-solving skills.",
    imageUrl: "/images/pe21.webp",
  },
  {
    id: 22,
    title: "Frame by Frame",
    description:
      "On October 18, 2024, CSI RSET SB hosted 'Frame by Frame', a hands-on video editing workshop led by Milan Joe Baby at Zuse Lab. Participants learned essential editing techniques, software tools, and creative tips, equipping them with foundational skills for producing high-quality digital content for projects and media platforms.",
    imageUrl: "/images/pe22.webp",
  },
  // {
  //   id: 23,
  //   title: "Engineering Beyond Classrooms",
  //   description:
  //     "On November 15, 2024, CSI RSET SB hosted 'Engineering Beyond Classroom', led by Shaino Sajimon at the Multimedia Hall. The session explored real-world applications of engineering, bridging theory and practice to inspire creative problem-solving and innovative thinking, and was highly appreciated for promoting experiential learning.",
  //   imageUrl: "/images/pe23.webp",
  // },
  {
    id: 24,
    title: "Ciper Cross",
    description:
      "Unleash your inner coder and solve a mind-bending crossword with clues derived from the outputs of given input codes.",
    imageUrl: "/images/pe24.webp",
  },
  {
    id: 25,
    title: "The UX Factor",
    description:
      "✨ A day dedicated to exploring the power of UI/UX design, creative problem-solving, and building intuitive digital experiences.",
    imageUrl: "/images/pe25.webp",
  },
  { id: 26,
    title: "BINCRACK",
    description:
      "A fast-paced logic showdown that puts your speed, problem-solving, and pattern recognition to the test. Decode cleverly crafted binary puzzles under a ticking clock and compete to be the sharpest mind in the room!",
    imageUrl: "/images/pe26.webp",
  },
  { id: 27,
    title: "Code-For-Freedom",
    description:
      "A 5‑day online Capture the Flag (CTF) competition to celebrate the 78th Independence Day. The event will engage participants in coding and cybersecurity challenges inspired by India’s freedom struggle and cultural heritage.",
    imageUrl: "/images/pe27.jpg",
  },
  { id: 28,
    title: "Hear It from your Senior",
    description:
      "CSI RSET SB conducted Hear It From Your Senior on August 17, 2025, from 6:30 p.m. to 7:30 p.m. The session featured Mr. Kuriakose Mathew, RSET alumnus (Batch of 2017) and currently a Senior Research Engineer at Yahoo.",
    imageUrl: "/images/pe28.jpeg",
  },
  { id: 29,
    title: "Mindcraft",
    description:
      "CSI RSET SB hosted “MindCraft: Architecting Agentic Intelligence”, a dynamic, hands-on workshop aimed at equipping students with practical skills in developing intelligent agent systems. The session was held on 9th August 2025 at the CCF Lab from 10:00 a.m. to 3:30 p.m., led by Ajoe Joseph, RSET alumnus (Batch of 2024) and Software Engineer.",
    imageUrl: "/images/pe29.jpeg",
  },
  { id: 30,
    title: "BEFORE YOU APPLY: YOUR COMPLETE INTERNSHIP GUIDE",
    description:
      "This insightful session aims to provide students with clearer future direction and a better understanding of how to approach internships effectively.",
    imageUrl: "/images/pe30.jpg",
  },
  { id: 31,
    title: "TRIQUEST",
    description:
      "The CSI Student Branch of Rajagiri School of Engineering and Technology (RSET) organized Triquest, a three-round technical challenge, on December 5, 2025, at the Photon Lab as part of its student engagement activities.",
    imageUrl: "/images/pe31.jpg",
  },
  { id: 32,
    title: "Agent 101- Hands on workshop on Agentic AI & Machine Learning",
    description:
      "As part of Abhiyanthriki 2025, the CSI SB RSET conducted a hands-on workshop titled Agents 101: Agentic AI & Machine Learning on October 15, 2025. The session was led by Mr. Alex V. Ajith, an AI Developer at PixDynamics and an alumnus of RSET. ",
    imageUrl: "/images/pe32.jpg",
  },
  { id: 33,
    title: "Decode & Conquer – An Online Multi-Level Tech Puzzle",
    description:
      "The CSI Student Branch of RSET hosted “Decode & Conquer – An Online Multi-Level Tech Puzzle” as part of Homecoming Week 3.0, on October 2, 2025. The event was conducted from 8:00 PM to 9:00 PM in an online mode, engaging students in an intellectually stimulating puzzle challenge.",
    imageUrl: "/images/pe33.jpg",
  },
  { id: 34,
    title: "Meme-o-Logic",
    description:
      "The Computer Society of India(CSI) SB RSET is organizing Meme-o-Logic, an online meme-making competition for all S1 students. Participants will be given two interesting captions and are required to create two original memes (one per caption).",
    imageUrl: "/images/pe34.jpg",
  },
  { id: 35,
    title: "PASSION UNPLUGGED",
    description:
      "Computer Society of India SB RSET is conducting Passion Unplugged, an interactive session featuring Mr. R Balagopal, RSET Media Team Lead. Open to all years and branches, the event helps students explore life beyond B.Tech. and align passion with profession. ",
    imageUrl: "/images/pe35.jpg",
  },
  { id: 36,
    title: "Say Cheese!!! – A Campus Selfie Hunt",
    description:
      "The CSI Student Branch of RSET hosted “Say Cheese!!! – A Campus Selfie Hunt” as part of Homecoming Week 3.0, on September 12, 2025, at the RSET campus. The event was conducted from 11:35 AM to 12:30 PM, bringing together students for a fun and interactive photography challenge.",
    imageUrl: "/images/pe36.jpg",
  },
  { id: 37,
    title: "Script to Screen: Filmmaking Workshop 2.0",
    description:
      "As part of Confluence 2.0, the Rajagiri School of Engineering and Technology (RSET) in association with CSI organized Script to Screen: Filmmaking Workshop 2.0 on September 27, 2025. The session was held at Lecture Hall 2, Main Block, from 2:00 PM to 4:00 PM.",
    imageUrl: "/images/pe37.png",
  },
  { id: 38,
    title: "Techmoji",
    description:
      "CSI RSET SB hosted the “Techmoji” on 28th September 2025, an engaging online tech Pictionary conducted through the Quizizz platform. The event was exclusively for first-year students, designed to spark curiosity and creativity while testing technical knowledge in a fun and interactive way.",
    imageUrl: "/images/pe38.jpg",
  },
  { id: 39,
    title: "SPIN THE WHEEL",
    description:
      "The event is a technical challenge in which participating teams receive questions through an interactive spinning wheel. Teams are required to solve the problems and submit their responses.",
    imageUrl: "/images/pe39.jpeg",
  },
  { id: 40,
    title: " AgentX – The Agentic AI Hackathon",
    description:
      "A 24-hour intensive hackathon centered on autonomous and agentic AI systems. The hackathon was held in partnership with Code Vipassana by Google and supported by Title Sponsor Voyon Folks, ensuring strong industry alignment, expert mentorship, and access to enterprise-grade tools and resources.",
    imageUrl: "/images/pe40.jpeg",
  },
  { id: 41,
    title: "Getting Noticed in a Competitive Market",
    description:
      "The CSI Student Branch of RSET organized an impactful talk session titled          “Getting Noticed in a Competitive Market” on 30 January 2026 at the Multimedia Hall from 11:35AM to 12:30PM. The session featured Ashik Joy, Co-founder of Verbi and a leading professional in student-focused talent acceleration.",
    imageUrl: "/images/pe41.jpeg",
  },
];

//Gallery

export const images = [
  //"/images/g1.webp",
  
  "/images/g15.webp",
  "/images/g16.webp",
  "/images/g17.webp",
  "/images/g18.webp",
  "/images/g19.webp",
  
  "/images/g2.webp",
  "/images/g3.webp",
  "/images/g4.webp",
  "/images/g5.webp",
  //"/images/g6.webp",
  "/images/g7.webp",
  //"/images/g8.webp",
  "/images/g9.webp",
  //"/images/g10.webp",
  //"/images/g11.webp",
  "/images/g12.webp",
  //"/images/g13.webp",
  //"/images/g14.webp",
];
