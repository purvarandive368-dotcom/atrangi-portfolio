export interface LogbookEntry {
  date: string;
  day: string;
  hours: string;
  work: string;
  learning: string;
  isHoliday?: boolean;
}

export interface LogbookWeek {
  weekNumber: number;
  dateRange: string;
  workingDaysLabel: string;
  totalHours: string;
  months: Array<'Sep' | 'Oct' | 'Nov' | 'Dec'>;
  entries: LogbookEntry[];
}

export interface LogbookDepartment {
  name: string;
  sections: string;
}

export interface LogbookTaskArea {
  title: string;
  description: string;
}

export const logbookOverview = {
  studentName: 'Purva Mahesh Randive',
  institution: 'ITM Institute of Design & Media',
  course: 'B.Des in UXD (2024 – 2028)',
  semesterYear: '5th Semester, 3rd Year',
  organisation: 'Crafx Studio, Ghatkopar, Mumbai',
  role: 'UI/UX & Graphic Designer Intern',
  roleDetails: 'UI/UX & Graphic Designer Intern (3 months, 5th Semester)',
  duration: '07 Sep 2026 – 07 Dec 2026',
  totalWeeks: '14',
  totalWorkingDaysLogged: '70',
  totalDaysLoggedLabel: '70 working days + 1 holiday (71 days logged)',
  totalHoursWorked: '522 h 40 m',
  totalHoursShort: '522h',
};

export const logbookWeeks: LogbookWeek[] = [
  {
    weekNumber: 1,
    dateRange: '07 Sep 2026 – 13 Sep 2026',
    workingDaysLabel: '6 working days',
    totalHours: '46 h 40 m',
    months: ['Sep'],
    entries: [
      {
        date: '07 Sep 2026',
        day: 'Monday',
        hours: '7 h 30 m',
        work: 'Estate Ease: Worked on UI improvements and documented the design changes in the project report. Shopify: Selected a suitable Shopify theme for the store website and explored its setup.',
        learning:
          'Learned the basics of Shopify theme selection and improved my understanding of UI/UX improvements for better usability. Challenge: understanding the Shopify platform and its interface.',
      },
      {
        date: '08 Sep 2026',
        day: 'Tuesday',
        hours: '8 h 00 m',
        work: 'Created the Crafx Store website on Shopify using a pre-designed theme. Set up the store structure, customised the theme and arranged the product sections.',
        learning:
          'Learned how to work with Shopify themes, customise website sections, arrange product layouts and build the basic structure of an e-commerce store. Challenge: modifying the layout, sections and product cards to match the required design.',
      },
      {
        date: '09 Sep 2026',
        day: 'Wednesday',
        hours: '8 h 00 m',
        work: 'Analysed the existing ArtBild website and redesigned it in Figma by developing its Information Architecture, content structure, navigation, page hierarchy and overall visual design, including modern interactions, animations and an improved Hero section.',
        learning:
          'Learned how to analyse an existing website and convert its content into a clear Information Architecture, and how to use Figma more effectively for website redesign. Challenge: initial difficulty using Claude for the redesign and implementation; switching to Figma made the structuring and redesign easier and the task was completed successfully.',
      },
      {
        date: '10 Sep 2026',
        day: 'Thursday',
        hours: '7 h 40 m',
        work: 'Created the Crafx UI/UX Improvements documentation, researched suitable online course-selling platforms for Crafx Academy, and assisted with image selection and visual assets for the Glass Artwork project.',
        learning:
          'Learned how to document UI/UX improvements systematically, evaluate online course platforms based on their features and security, and select appropriate visual assets to support creative design projects.',
      },
      {
        date: '11 Sep 2026',
        day: 'Friday',
        hours: '7 h 40 m',
        work: 'Created a new Crafx Academy email account and worked on the backend/admin setup of the Crafx Academy website on Learnyst. Created a product packaging mockup using the provided artwork.',
        learning:
          'Learned about backend management and content setup of an academy website. Challenge: understanding the backend structure and the different settings of the platform.',
      },
      {
        date: '12 Sep 2026',
        day: 'Saturday',
        hours: '7 h 50 m',
        work: 'Created the Crafx Academy presentation covering the academy structure, content, goals, courses, services, plans and overall concept. Researched UI8 for website UI references and explored interactive hero-section ideas for the Crafx Academy frontend.',
        learning:
          'Learned how to structure an educational-platform presentation and organise information clearly, and how to gather UI references and inspiration from UI8.',
      },
    ],
  },
  {
    weekNumber: 2,
    dateRange: '14 Sep 2026 – 20 Sep 2026',
    workingDaysLabel: '4 working days',
    totalHours: '29 h 30 m',
    months: ['Sep'],
    entries: [
      {
        date: '15 Sep 2026',
        day: 'Tuesday',
        hours: '7 h 00 m',
        work: 'Continued the frontend design of the Crafx Academy website, exported the website code and link, and sent them to Pushpak Sir for review. Searched for suitable images and created photos for the Crafx website. Edited the group photo in Photoshop and prepared the final version.',
        learning:
          'Learned new Photoshop tools and techniques that improved my photo-editing and image-composition skills. Challenge: getting comfortable with Photoshop.',
      },
      {
        date: '16 Sep 2026',
        day: 'Wednesday',
        hours: '7 h 30 m',
        work: 'Created Instagram Highlight cover pages and banner images for LinkedIn, Behance and other social media platforms. Wrote the caption and description for the Crafx Studio logo reveal video for Instagram. Researched design references for the Crafx Store frontend and created its base code. Assisted in finding suitable images for the packaging design.',
        learning:
          'Learned how to adapt branding across different social media formats, write short captions for brand videos, and translate design references into a starting frontend structure.',
      },
      {
        date: '17 Sep 2026',
        day: 'Thursday',
        hours: '7 h 30 m',
        work: 'Researched and studied the Fanjoy and MerchGarage websites as references and began work on the FanPick website.',
        learning:
          'Learned how to study live merchandise and fan-commerce websites, and to identify layout, product-display and navigation patterns that can guide a new design.',
      },
      {
        date: '18 Sep 2026',
        day: 'Friday',
        hours: '7 h 30 m',
        work: 'FanPick: created a presentation, developed the Information Architecture (IA) and built the base frontend code for the website.',
        learning:
          "Learned how to plan a website's structure through an Information Architecture before design, and how to present a project idea clearly in a presentation.",
      },
    ],
  },
  {
    weekNumber: 3,
    dateRange: '21 Sep 2026 – 27 Sep 2026',
    workingDaysLabel: '6 working days',
    totalHours: '42 h 45 m',
    months: ['Sep'],
    entries: [
      {
        date: '21 Sep 2026',
        day: 'Monday',
        hours: '7 h 25 m',
        work: 'Created the complete final frontend for FanPick with code. Searched for product designs for Crafx Academy and uploaded them to the website.',
        learning:
          'Learned how to take a website from base code to a finished frontend and how to manage and upload product visuals on a live website.',
      },
      {
        date: '22 Sep 2026',
        day: 'Tuesday',
        hours: '7 h 50 m',
        work: 'Created a new logo for FanPick: collected references, created a moodboard and developed logo options.',
        learning:
          'Learned the logo design process from reference research and moodboarding to developing multiple logo options.',
      },
      {
        date: '23 Sep 2026',
        day: 'Wednesday',
        hours: '7 h 50 m',
        work: 'Analysed the Crafx Studio website and prepared a UI/UX audit document with suggested improvements and changes. Worked on the laser magazine, changing its images and content.',
        learning:
          'Learned how to audit a live website for usability and visual consistency, document findings clearly, and edit the layout and content of a magazine design.',
      },
      {
        date: '24 Sep 2026',
        day: 'Thursday',
        hours: '8 h 10 m',
        work: 'Helped Aviral with the Unique U frames. Created the HTML code file for the XPole landing page. Searched for and saved images for the Crafx services and academy sections.',
        learning:
          'Learned to collaborate on a shared project, structure a landing page in HTML, and source consistent imagery for service pages.',
      },
      {
        date: '25 Sep 2026',
        day: 'Friday',
        hours: '4 h 00 m',
        work: 'Made changes to the images of the Crafx services section and added new images. Created mockups for the Bhargwati Construction case study.',
        learning:
          'Learned how to refine website imagery for consistency and how to present branding work through realistic mockups for a case study.',
      },
      {
        date: '26 Sep 2026',
        day: 'Saturday',
        hours: '7 h 30 m',
        work: 'Created more mockups for Bhargwati Construction and worked with Aviral on the Savisawara case study. Merged all beam videos into a single video in Premiere Pro and rendered each frame as PNG. Created the cover page for Crafx branding for the website in Figma.',
        learning:
          'Learned how to combine multiple clips into one sequence in Premiere Pro, export frames as images, and prepare branding cover pages in Figma.',
      },
    ],
  },
  {
    weekNumber: 4,
    dateRange: '28 Sep 2026 – 04 Oct 2026',
    workingDaysLabel: '4 working days',
    totalHours: '30 h 50 m',
    months: ['Sep', 'Oct'],
    entries: [
      {
        date: '28 Sep 2026',
        day: 'Monday',
        hours: '7 h 45 m',
        work: 'Refined the viewing angles of the Ekotek product images, replaced the About Us images on the Crafx Studio website, and updated the mobile designs by incorporating product visuals and modifying the content across 12 phone layouts.',
        learning:
          'Learned how to adjust product imagery for better presentation and keep content consistent across multiple mobile layouts.',
      },
      {
        date: '29 Sep 2026',
        day: 'Tuesday',
        hours: '7 h 50 m',
        work: 'Unique U: worked on layout changes for the 2-frame design. Hone: assisted with dieline modifications and adjustments. Innara: supported shape and colour refining and selection. Mr. DIY: created mockups for the Select Series.',
        learning:
          'Learned how packaging dielines work, how layout and colour decisions are refined for different client briefs, and how to switch between several projects in one day.',
      },
      {
        date: '30 Sep 2026',
        day: 'Wednesday',
        hours: '7 h 40 m',
        work: 'Created a Mr. DIY Select tissue box mockup in Photoshop and designed number cards (10–20) for Innara.',
        learning:
          'Learned how to build realistic packaging mockups in Photoshop and design a consistent set of number cards.',
      },
      {
        date: '01 Oct 2026',
        day: 'Thursday',
        hours: '7 h 35 m',
        work: 'Created the Estate Ease branding case study for Behance, worked on the social media post moodboard and helped with mockups.',
        learning:
          'Learned how to structure a branding case study for Behance and how a moodboard sets the visual direction for social media posts.',
      },
    ],
  },
  {
    weekNumber: 5,
    dateRange: '05 Oct 2026 – 11 Oct 2026',
    workingDaysLabel: '6 working days',
    totalHours: '46 h 10 m',
    months: ['Oct'],
    entries: [
      {
        date: '05 Oct 2026',
        day: 'Monday',
        hours: '7 h 30 m',
        work: 'Worked on the social media moodboard, finalised the Crafx social media character (inspiration-based), worked on Optellix wall branding and created mockups.',
        learning:
          'Learned how to develop a brand character for social media, apply branding to wall graphics and present it through mockups.',
      },
      {
        date: '06 Oct 2026',
        day: 'Tuesday',
        hours: '7 h 30 m',
        work: 'Created six Optellix slides (week 2 of October) as a PDF carousel, along with two social media posts.',
        learning:
          'Learned how to design carousel content for social media and plan a weekly content series.',
      },
      {
        date: '07 Oct 2026',
        day: 'Wednesday',
        hours: '7 h 35 m',
        work: 'Resized the Optellix videos and created mockups for the case study.',
        learning:
          'Learned how to resize videos for different platforms and present project work through case study mockups.',
      },
      {
        date: '08 Oct 2026',
        day: 'Thursday',
        hours: '7 h 30 m',
        work: 'Designed two new screens, each with two design options, and resized the same screens.',
        learning:
          'Learned how to explore alternative design options for the same screen and adapt screens to different sizes.',
      },
      {
        date: '09 Oct 2026',
        day: 'Friday',
        hours: '7 h 55 m',
        work: 'Created the Information Architecture for Collab, defined the design direction for the Collab flows and searched for UI design references.',
        learning:
          "Learned how to plan a product's IA and user flows and how to set a design direction from references.",
      },
      {
        date: '10 Oct 2026',
        day: 'Saturday',
        hours: '8 h 10 m',
        work: 'Created the full, detailed Estate Ease UI/UX case study.',
        learning:
          'Learned how to document an entire UI/UX process, from research and structure to final screens, as a complete case study.',
      },
    ],
  },
  {
    weekNumber: 6,
    dateRange: '12 Oct 2026 – 18 Oct 2026',
    workingDaysLabel: '5 working days',
    totalHours: '37 h 55 m',
    months: ['Oct'],
    entries: [
      {
        date: '12 Oct 2026',
        day: 'Monday',
        hours: '7 h 50 m',
        work: 'Edited mockups in Photoshop and created AI videos for Arkannect. Prepared the Crafx Marketplace document with all user flows, including the client point-of-view information architecture.',
        learning:
          'Learned how to mark up user flows for different user types and use AI tools to generate brand videos.',
      },
      {
        date: '13 Oct 2026',
        day: 'Tuesday',
        hours: '7 h 20 m',
        work: 'Finished the Information Architecture of the marketplace and created mid-fidelity screens for Crafx Marketplace. Created GitHub and Vercel accounts and learned their basics.',
        learning:
          'Learned how to move from IA to mid-fidelity screens and the basics of version control with GitHub and deployment with Vercel.',
      },
      {
        date: '14 Oct 2026',
        day: 'Wednesday',
        hours: '7 h 35 m',
        work: 'Created the Home screen, sign-up flow and client-perspective website by coding in Codex, then deployed it to Vercel through GitHub.',
        learning:
          'Learned how to build and deploy a working website using Codex, GitHub and Vercel together.',
      },
      {
        date: '15 Oct 2026',
        day: 'Thursday',
        hours: '7 h 35 m',
        work: 'Created the case study for the Akinomori brand design.',
        learning:
          'Learned how to present a brand identity project with a clear narrative in a case study.',
      },
      {
        date: '16 Oct 2026',
        day: 'Friday',
        hours: '7 h 35 m',
        work: 'Studied the Dev Solar content and brand, created the site map for the website and the company profile webpage, and searched for UI references on UI8.',
        learning:
          "Learned how to understand a company's content and brand before planning a site map and layout.",
      },
    ],
  },
  {
    weekNumber: 7,
    dateRange: '19 Oct 2026 – 25 Oct 2026',
    workingDaysLabel: '5 working days',
    totalHours: '38 h 15 m',
    months: ['Oct'],
    entries: [
      {
        date: '19 Oct 2026',
        day: 'Monday',
        hours: '7 h 40 m',
        work: 'Created three selfie booth design options for Arkannect and helped Aviral create the script and storyboard for the Ekotek videos.',
        learning:
          'Learned how to present multiple concepts for a physical brand activation and how a script and storyboard guide a product video.',
      },
      {
        date: '21 Oct 2026',
        day: 'Wednesday',
        hours: '8 h 20 m',
        work: 'Created AI images and videos for Arkannect.',
        learning:
          'Learned how to write better prompts to produce consistent AI images and videos for a brand.',
      },
      {
        date: '22 Oct 2026',
        day: 'Thursday',
        hours: '7 h 50 m',
        work: 'Worked on the Ekotek Pro Plus box design and Akinomori mockups.',
        learning:
          'Learned how to design product box packaging and prepare mockups for brand presentation.',
      },
      {
        date: '23 Oct 2026',
        day: 'Friday',
        hours: '7 h 00 m',
        work: 'Continued the Ekotek Pro Plus box design.',
        learning:
          'Learned how to refine packaging layout, hierarchy and product information.',
      },
      {
        date: '24 Oct 2026',
        day: 'Saturday',
        hours: '7 h 25 m',
        work: 'Created AI images and videos, then edited the Ekotek 3600 all-in-one inverter video.',
        learning:
          'Learned how to combine AI-generated footage with video editing to build a complete product video.',
      },
    ],
  },
  {
    weekNumber: 8,
    dateRange: '26 Oct 2026 – 01 Nov 2026',
    workingDaysLabel: '5 working days',
    totalHours: '38 h 15 m',
    months: ['Oct', 'Nov'],
    entries: [
      {
        date: '26 Oct 2026',
        day: 'Monday',
        hours: '7 h 10 m',
        work: 'Worked on the Dev Solar company profile webpage, coding in Google Antigravity.',
        learning:
          'Learned how to build a company profile webpage using Google Antigravity.',
      },
      {
        date: '27 Oct 2026',
        day: 'Tuesday',
        hours: '7 h 35 m',
        work: 'Continued the Dev Solar company profile webpage in Google Antigravity, updated the website language, connected the project to GitHub and made all required changes.',
        learning:
          'Learned how to manage website changes through GitHub and handle language updates in a coded website.',
      },
      {
        date: '28 Oct 2026',
        day: 'Wednesday',
        hours: '7 h 35 m',
        work: 'Completed the Dev Solar company profile webpage.',
        learning:
          'Learned how to take a webpage from build to completion with attention to detail.',
      },
      {
        date: '29 Oct 2026',
        day: 'Thursday',
        hours: '8 h 15 m',
        work: 'Coded the full Dev Group website and helped Aviral with the KIP case study mockup.',
        learning:
          "Learned how to scale a single webpage into a full multi-page website and support a teammate's case study.",
      },
      {
        date: '30 Oct 2026',
        day: 'Friday',
        hours: '7 h 40 m',
        work: 'Completed the KIP case study and the Fusion case study. Continued working on the Dev Group website and made changes to it.',
        learning:
          'Learned how to complete several case studies in parallel and keep a website project moving through revisions.',
      },
    ],
  },
  {
    weekNumber: 9,
    dateRange: '02 Nov 2026 – 08 Nov 2026',
    workingDaysLabel: '6 working days',
    totalHours: '44 h 45 m',
    months: ['Nov'],
    entries: [
      {
        date: '02 Nov 2026',
        day: 'Monday',
        hours: '7 h 15 m',
        work: 'Worked on the new Ekotek design and created AI videos for Ekotek in Flow. Helped Shraddha with chemical colour scales and with finding files on OneDrive.',
        learning:
          'Learned how to generate product videos using Flow and how to support teammates with colour and file organisation.',
      },
      {
        date: '03 Nov 2026',
        day: 'Tuesday',
        hours: '7 h 40 m',
        work: 'Converted the Dev Solar website HTML into Figma files, created a research document on salon appointment booking and its backend, and updated the spec sheet data on two sheets in the new Ekotek design.',
        learning:
          'Learned how to convert coded pages into editable Figma designs and how booking systems work behind the scenes.',
      },
      {
        date: '04 Nov 2026',
        day: 'Wednesday',
        hours: '7 h 05 m',
        work: 'Worked on the Soigne Salon logo.',
        learning: 'Learned how to explore logo ideas for a salon brand.',
      },
      {
        date: '05 Nov 2026',
        day: 'Thursday',
        hours: '7 h 20 m',
        work: 'Worked on Ekotek product images, then created three draft logos for RV Hygiene.',
        learning:
          'Learned how to prepare product imagery and develop initial logo drafts for a hygiene brand.',
      },
      {
        date: '06 Nov 2026',
        day: 'Friday',
        hours: '7 h 30 m',
        work: 'Created the text logo and three icon marks for Soigne.',
        learning: 'Learned how to pair a wordmark with an icon mark.',
      },
      {
        date: '07 Nov 2026',
        day: 'Saturday',
        hours: '7 h 55 m',
        work: 'Worked on the RV Hygiene logo.',
        learning: 'Learned how to refine a logo through iteration.',
      },
    ],
  },
  {
    weekNumber: 10,
    dateRange: '09 Nov 2026 – 15 Nov 2026',
    workingDaysLabel: '5 working days',
    totalHours: '38 h 25 m',
    months: ['Nov'],
    entries: [
      {
        date: '09 Nov 2026',
        day: 'Monday',
        hours: '7 h 45 m',
        work: 'Worked on RV Hygiene logo presentation mockups and AI image generation.',
        learning:
          'Learned how to present a logo in realistic mockups and use AI-generated images to support it.',
      },
      {
        date: '10 Nov 2026',
        day: 'Tuesday',
        hours: '7 h 35 m',
        work: "Created the About Us images, including the Sir and Ma'am images, and organised an OneDrive folder of all cleaned images for the Crafx website.",
        learning:
          'Learned how to prepare and organise a clean image library for a website.',
      },
      {
        date: '11 Nov 2026',
        day: 'Wednesday',
        hours: '7 h 30 m',
        work: 'Worked on Crafx Dev content, design inspiration and Information Architecture, and made changes to the Kid4Fit logo.',
        learning:
          "Learned how to plan a website's content and IA, and how to revise a logo from feedback.",
      },
      {
        date: '12 Nov 2026',
        day: 'Thursday',
        hours: '7 h 50 m',
        work: 'Made changes to the birthday game file, created images, worked in Photoshop and then made changes in Illustrator.',
        learning:
          'Learned how to move work between Photoshop and Illustrator for different design needs.',
      },
      {
        date: '13 Nov 2026',
        day: 'Friday',
        hours: '—',
        work: 'Holiday.',
        learning: '—',
        isHoliday: true,
      },
      {
        date: '14 Nov 2026',
        day: 'Saturday',
        hours: '7 h 45 m',
        work: "Worked on Patel's birthday frames, executed the graphics for the Dev website and finalised Kid4Fit.",
        learning:
          'Learned how to prepare celebration frames, apply graphics to a website and bring a brand project to its final stage.',
      },
    ],
  },
  {
    weekNumber: 11,
    dateRange: '16 Nov 2026 – 22 Nov 2026',
    workingDaysLabel: '6 working days',
    totalHours: '45 h 30 m',
    months: ['Nov'],
    entries: [
      {
        date: '16 Nov 2026',
        day: 'Monday',
        hours: '7 h 45 m',
        work: 'Created 12 font options and three icon marks for Soigne, and started the Crafx Dev website.',
        learning:
          'Learned how to compare typefaces for a brand and start a website project.',
      },
      {
        date: '17 Nov 2026',
        day: 'Tuesday',
        hours: '7 h 50 m',
        work: 'Made changes and created three logo marks for Soigne, developed ideas for the birthday cake, made changes to the birthday game and created the Soigne presentation mockup.',
        learning:
          'Learned how to refine logo marks, present brand work in a presentation, and manage several smaller tasks at once.',
      },
      {
        date: '18 Nov 2026',
        day: 'Wednesday',
        hours: '7 h 30 m',
        work: 'Created AI images of the Pro One 3600, enhanced the Crafx Dev website and created mockups for the third Soigne presentation.',
        learning:
          'Learned how to craft AI prompts for product imagery and enhance a website with refined details.',
      },
      {
        date: '19 Nov 2026',
        day: 'Thursday',
        hours: '7 h 20 m',
        work: 'Generated images and videos for Magic Bulb and Mighty Lite.',
        learning:
          'Learned how to keep AI-generated visuals consistent across different products.',
      },
      {
        date: '20 Nov 2026',
        day: 'Friday',
        hours: '7 h 15 m',
        work: 'Created composition videos of the Pro One 3600 and Mighty Lite.',
        learning:
          'Learned how to compose multiple clips and visuals into one polished product video.',
      },
      {
        date: '21 Nov 2026',
        day: 'Saturday',
        hours: '7 h 50 m',
        work: 'Completed the full edit of the Pro One 3600 video and helped Keemaya and Shashi with image and video generation.',
        learning:
          'Learned how to complete a full product video edit and guide teammates in AI generation.',
      },
    ],
  },
  {
    weekNumber: 12,
    dateRange: '23 Nov 2026 – 29 Nov 2026',
    workingDaysLabel: '5 working days',
    totalHours: '38 h 10 m',
    months: ['Nov'],
    entries: [
      {
        date: '23 Nov 2026',
        day: 'Monday',
        hours: '7 h 40 m',
        work: 'Made changes to the Pro One 3600 video and generated new videos for Magic Bulb.',
        learning: 'Learned how to revise a video based on feedback.',
      },
      {
        date: '24 Nov 2026',
        day: 'Tuesday',
        hours: '8 h 10 m',
        work: 'Composed the Magic Bulb video, made some changes to the Pro One 3600 video and generated images for the Go X product of Ekotek.',
        learning: 'Learned how to manage multiple product videos at once.',
      },
      {
        date: '25 Nov 2026',
        day: 'Wednesday',
        hours: '7 h 30 m',
        work: '1) Completed the final Magic Bulb video. 2) Changed the text in the Pro One 3600 video. 3) Created five screens for Estate Ease.',
        learning:
          'Learned how to finalise a video and switch between video editing and UI design.',
      },
      {
        date: '26 Nov 2026',
        day: 'Thursday',
        hours: '7 h 20 m',
        work: 'Created 8–9 buyer point-of-view screens for Estate Ease for desktop, phone and tablet.',
        learning:
          'Learned how to design a responsive experience across desktop, phone and tablet.',
      },
      {
        date: '27 Nov 2026',
        day: 'Friday',
        hours: '7 h 30 m',
        work: 'Worked on the cake design for Pratik Patel Sir, reviewed the Estate Ease designs, made screens for the required changes and arranged the screens.',
        learning:
          'Learned how to review a design critically and organise screens clearly.',
      },
    ],
  },
  {
    weekNumber: 13,
    dateRange: '30 Nov 2026 – 06 Dec 2026',
    workingDaysLabel: '6 working days',
    totalHours: '37 h 15 m',
    months: ['Nov', 'Dec'],
    entries: [
      {
        date: '30 Nov 2026',
        day: 'Monday',
        hours: '8 h 00 m',
        work: 'Worked on the Patel cake design and made changes to the Estate Ease screens and prototype.',
        learning:
          'Learned how to update a prototype to reflect design changes.',
      },
      {
        date: '01 Dec 2026',
        day: 'Tuesday',
        hours: '7 h 20 m',
        work: 'Worked on the Estate Ease mobile screens and prototype and made a change to the Pro One 3600 video.',
        learning:
          'Learned how to build and link mobile screens into a prototype.',
      },
      {
        date: '02 Dec 2026',
        day: 'Wednesday',
        hours: '9 h 30 m',
        work: 'Worked on Duo X changes and Crafx Store website changes.',
        learning:
          'Learned how to apply client feedback to a store website and product design.',
      },
      {
        date: '03 Dec 2026',
        day: 'Thursday',
        hours: '4 h 50 m',
        work: 'Prepared the Crafx Dev change notes, worked on the Crafx Store case study and created the Marketplace logo.',
        learning:
          'Learned how to document website changes and shape a case study narrative.',
      },
      {
        date: '04 Dec 2026',
        day: 'Friday',
        hours: '7 h 35 m',
        work: 'Created Crafx Store mockups, the Crafx Network logo, the Crafx Store product design content in text and worked on the Crafx Marketplace case study.',
        learning:
          'Learned how to present a store through mockups and develop a logo for a new network brand.',
      },
      {
        date: '05 Dec 2026',
        day: 'Saturday',
        hours: '—',
        work: 'Worked on the Estate Ease flow, numbered and named the screens, then worked on the Crafx Network case study and logo.',
        learning:
          'Learned how to organise a prototype flow by numbering and naming screens clearly, and how to shape a case study for a new brand.',
      },
    ],
  },
  {
    weekNumber: 14,
    dateRange: '07 Dec 2026 – 13 Dec 2026',
    workingDaysLabel: '1 working day',
    totalHours: '8 h 15 m',
    months: ['Dec'],
    entries: [
      {
        date: '07 Dec 2026',
        day: 'Monday',
        hours: '8 h 15 m',
        work: 'Worked on the Crafx Network case study and finalised it. Finalised the Ekotek videos, made changes and worked on the text changes in the Ekotek video.',
        learning:
          'Learned how to finalise a case study for presentation and handle final text revisions in a product video.',
      },
    ],
  },
];

export const logbookDepartments: LogbookDepartment[] = [
  {
    name: 'UI/UX Design',
    sections:
      'Information Architecture, user flows, mid-fidelity and responsive screens (desktop, tablet, mobile) and prototypes for Estate Ease, Crafx Marketplace, FanPick, ArtBild and Collab',
  },
  {
    name: 'Graphic Design & Branding',
    sections:
      'Logos and icon marks (Soigne Salon, RV Hygiene, FanPick, Crafx Network), moodboards, social media creatives, packaging and presentation mockups',
  },
  {
    name: 'Video Editing & AI Generation',
    sections:
      'AI image and video generation, product films for Ekotek Pro One 3600, Magic Bulb and Mighty Lite, editing in Adobe Premiere Pro',
  },
  {
    name: 'Web Design & Development',
    sections:
      'Shopify store, Learnyst academy website, frontend coding with Codex and Google Antigravity, GitHub and Vercel deployment',
  },
  {
    name: 'Case Studies & Documentation',
    sections:
      'UI/UX audit and improvement documents, Behance case studies, research documents and presentations',
  },
  {
    name: 'Client Communication & Teamwork',
    sections:
      'Attended online meetings with clients, discussed requirements and collaborated with team members on shared projects',
  },
];

export const logbookTasksPerformed: LogbookTaskArea[] = [
  {
    title: 'UI/UX Design',
    description:
      'Created Information Architecture, user flows, mid-fidelity screens and prototypes, including buyer point-of-view screens for Estate Ease across desktop, tablet and mobile, the Crafx Marketplace flows and the FanPick and ArtBild websites.',
  },
  {
    title: 'Graphic Design & Branding',
    description:
      'Designed logos, text logos and icon marks, moodboards, social media posts and carousels, banners and highlight covers, and mockups for packaging and brand presentations using Adobe Photoshop, Illustrator and Figma.',
  },
  {
    title: 'Video Editing & AI Generation',
    description:
      'Generated AI images and videos with prompts and edited product films for Ekotek Pro One 3600, Magic Bulb and Mighty Lite, and the Arkannect brand videos, in Adobe Premiere Pro.',
  },
  {
    title: 'Web Design & Development',
    description:
      'Built the Crafx Store on Shopify, set up the Crafx Academy backend on Learnyst, and coded websites with Codex and Google Antigravity, deploying through GitHub and Vercel.',
  },
  {
    title: 'Documentation & Case Studies',
    description:
      'Prepared UI/UX audit documents, Behance and website case studies, research documents on online course platforms and salon booking systems, and presentations.',
  },
  {
    title: 'Client Communication & Teamwork',
    description:
      'Attended online meetings with clients, discussed project requirements with them, and supported colleagues on shared projects.',
  },
];

export const logbookDevelopment = {
  skills: [
    'Adobe Photoshop, Illustrator, Premiere Pro and After Effects',
    'Figma UI design and prototyping',
    'AI image and video generation using prompts',
    'Frontend coding with Codex and Google Antigravity; GitHub and Vercel; backend setup on platforms like Learnyst and Shopify',
    'Mockups, packaging and social media creatives',
  ],
  knowledge: [
    'Information Architecture and user-flow planning',
    'UI/UX auditing and usability principles',
    'Branding and logo-design process',
    'Structure of e-commerce and course platforms (Shopify, Learnyst)',
    'Basics of writing effective prompts for AI tools',
  ],
  personalDevelopment: [
    'Confidence in communicating with clients',
    'Better time and task management across several projects',
    'Teamwork, collaboration and handling feedback',
    'Professional communication in client meetings',
    'Adaptability across varied project types',
  ],
};
