export interface TakeawayStatement {
  number: string;
  text: string;
}

export interface MemoryPhoto {
  id: string;
  indexLabel: string;
  src: string;
  alt: string;
  objectPosition: string;
}

export const takeawayContent = {
  intro: {
    label: '(Takeaways)',
    heading: 'More than just an internship.',
    subheading:
      'Three months of creating, experimenting, making mistakes, learning new things and collecting memories along the way.',
  },
  statementsLabel: '(My takeaways)',
  statements: [
    {
      number: '01',
      text: 'Good design starts with asking better questions.',
    },
    {
      number: '02',
      text: "Not every idea works, and that's part of the process.",
    },
    {
      number: '03',
      text: 'Collaboration makes creative thinking stronger.',
    },
    {
      number: '04',
      text: 'Small details can make a big difference.',
    },
    {
      number: '05',
      text: 'Feedback is an opportunity to improve, not a setback.',
    },
    {
      number: '06',
      text: 'Turning ideas into real projects teaches you more than just designing screens.',
    },
    {
      number: '07',
      text: 'Every project has something new to teach.',
    },
    {
      number: '08',
      text: 'The best learning happens when you step outside your comfort zone.',
    },
    {
      number: '09',
      text: "Creativity is not just about making things look good; it's about making them meaningful.",
    },
    {
      number: '10',
      text: 'Sometimes, the best part of an internship is the people you meet along the way.',
    },
  ] as TakeawayStatement[],
  gallery: {
    label: '(Internship memories)',
    displayCount: '12',
    displayTitle: 'MEMORIES',
    metaNote: 'Crafx Studio · Hover or tap to reveal colour',
    photos: [
      {
        id: 'memory-01',
        indexLabel: '01',
        src: '/assets/memories/memory-01.jpg',
        alt: 'Crafx Studio internship memory 01 — team dinner gathering',
        objectPosition: '50% 34%',
      },
      {
        id: 'memory-02',
        indexLabel: '02',
        src: '/assets/memories/memory-02.jpg',
        alt: 'Crafx Studio internship memory 02 — studio group photo',
        objectPosition: '50% 36%',
      },
      {
        id: 'memory-03',
        indexLabel: '03',
        src: '/assets/memories/memory-03.jpg',
        alt: 'Crafx Studio internship memory 03 — terrace festive celebration',
        objectPosition: '50% 50%',
      },
      {
        id: 'memory-04',
        indexLabel: '04',
        src: '/assets/memories/memory-04.jpg',
        alt: 'Crafx Studio internship memory 04 — evening festive team selfie',
        objectPosition: '50% 42%',
      },
      {
        id: 'memory-05',
        indexLabel: '05',
        src: '/assets/memories/memory-05.jpg',
        alt: 'Crafx Studio internship memory 05 — team studio portrait',
        objectPosition: '50% 24%',
      },
      {
        id: 'memory-06',
        indexLabel: '06',
        src: '/assets/memories/memory-06.jpg',
        alt: 'Crafx Studio internship memory 06 — dusk terrace group moment',
        objectPosition: '50% 60%',
      },
      {
        id: 'memory-07',
        indexLabel: '07',
        src: '/assets/memories/memory-07.jpg',
        alt: 'Crafx Studio internship memory 07 — studio birthday celebration',
        objectPosition: '50% 58%',
      },
      {
        id: 'memory-08',
        indexLabel: '08',
        src: '/assets/memories/memory-08.jpg',
        alt: 'Crafx Studio internship memory 08 — studio desk and laptop',
        objectPosition: '50% 78%',
      },
      {
        id: 'memory-09',
        indexLabel: '09',
        src: '/assets/memories/memory-09.jpg',
        alt: 'Crafx Studio internship memory 09 — studio snack challenge moment',
        objectPosition: '50% 48%',
      },
      {
        id: 'memory-10',
        indexLabel: '10',
        src: '/assets/memories/memory-10.jpg',
        alt: 'Crafx Studio internship memory 10 — studio pani puri table spread',
        objectPosition: '50% 50%',
      },
      {
        id: 'memory-11',
        indexLabel: '11',
        src: '/assets/memories/memory-11.jpg',
        alt: 'Crafx Studio internship memory 11 — team pizza lunch at the studio',
        objectPosition: '50% 52%',
      },
      {
        id: 'memory-12',
        indexLabel: '12',
        src: '/assets/memories/memory-12.jpg',
        alt: 'Crafx Studio internship memory 12 — festive night sparklers with the team',
        objectPosition: '50% 62%',
      },
    ] as MemoryPhoto[],
  },
  closing: {
    label: '(Until next time)',
    heading: 'Taking the lessons. Keeping the memories.',
    description:
      'A little more experienced, a lot more curious, and always ready to create something unexpected.',
  },
};
