export const plans = ['Starter', 'Growth', 'Premium'];
export const durations = ['1 month', '3 months', '5 months'];
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');
export type Service = {
  slug: string;
  name: string;
  photo: string;
  intro: string;
  offer: string[];
  fees: number[];
  tiers: string[][];
  faq: string[][];
};
export const services: Service[] = [
  {
    slug: 'video-editing',
    name: 'Video editing',
    photo: 'edit',
    intro:
      'Turn a screen recording, a founder interview or a product demo into a story people can follow.',
    offer: [
      'Vertical reels that get to the point in the opening seconds',
      'Founder and creator videos that share your expertise',
      'Motion graphics, animated type and transitions',
      'Product demonstrations, feature videos and reviews',
    ],
    fees: [7999, 21999, 35999],
    tiers: [
      ['Basic editing', 'Colour grading and captions', '2 reels per week', 'Content script'],
      [
        'Standard editing',
        'Colour grading and captions',
        'Sound effects and scripts',
        '1 product video',
        '3 reels per week',
        '1 long video',
      ],
      [
        'Premium editing with After Effects',
        'Motion graphics and sound effects',
        'Captions and colour grading',
        'Content scripts',
        'Product shoot and 2 product videos',
        '4 reels per week',
        '2 long videos',
      ],
    ],
    faq: [
      [
        'What footage can I send?',
        'We work with MP4, MOV and MXF files from phones and professional cameras.',
      ],
      ['How should I send the footage?', 'Share a Google Drive or Dropbox link with the team.'],
    ],
  },
  {
    slug: 'social-media-marketing',
    name: 'Social media marketing',
    photo: 'social',
    intro:
      'Give people a reason to come back between product launches. We plan, make and schedule content around your audience.',
    offer: [
      'Audience research, brand voice and publishing strategy',
      'Copy, graphics and opening ideas for video',
      'A shared content calendar and scheduled posts',
      'Monthly reports on impressions and click rates',
      'Community management across comments and messages',
    ],
    fees: [6999, 19999, 31999],
    tiers: [
      [
        '2 managed accounts',
        '12 posts per month',
        'Basic content creation',
        'Simple hashtags',
        '1 month content strategy',
      ],
      [
        '4 managed accounts',
        '20 posts per month',
        'Advanced content creation',
        'Curated hashtags',
        '3 month content strategy',
      ],
      [
        'All major accounts',
        '35 posts per month',
        'Premium content and copywriting',
        'Monthly analytics dashboard',
        'Dedicated community manager',
        'Custom campaign strategies',
      ],
    ],
    faq: [
      ['Which platforms do you manage?', 'Instagram, YouTube, LinkedIn and Facebook.'],
      [
        'Which plan includes a dedicated community manager?',
        'Premium includes a dedicated community manager and a monthly analytics dashboard.',
      ],
    ],
  },
  {
    slug: 'design',
    name: 'Design and branding',
    photo: 'p94',
    intro:
      'Make your company recognisable in a small thumbnail, a pitch deck and everything in between.',
    offer: [
      'Launch announcements, hiring posts and news graphics',
      'YouTube thumbnails that show what a video offers',
      'Interactive story templates',
      'Instagram carousels that explain complex topics in steps',
      'Vector logos for digital and print',
      'Typography guidelines and corporate identity systems',
    ],
    fees: [6999, 19999, 31999],
    tiers: [
      [
        'Custom logo',
        'Business card design',
        '4 thumbnails',
        '3 Instagram carousels per month',
        'Cover designs for 2 social platforms',
      ],
      [
        'Logo and branding kit',
        'Social templates and offer letters',
        'Cover designs for 4 social platforms',
        '10 thumbnails',
        '8 Instagram carousels per month',
      ],
      [
        'Corporate identity guidelines',
        'Custom presentation design',
        'Unlimited social cover layouts',
        '25 custom thumbnails',
        '18 Instagram carousels per month',
        'Stationery and merchandise files ready for print',
      ],
    ],
    faq: [
      [
        'Do I receive editable files?',
        'We provide editable AI, EPS and Figma files for the design deliverables. Confirm the specific source files in your agreement.',
      ],
      ['What can I use on the web?', 'We also provide PNG and SVG versions for digital use.'],
    ],
  },
  {
    slug: 'tech-event-coverage',
    name: 'Tech event coverage',
    photo: 'coverage',
    intro:
      'Bring the room to people who missed it. We photograph and film launches, conferences, campus events and hackathons.',
    offer: [
      'Professional video coverage of the event',
      'High resolution candid photographs of speakers and attendees',
      'Highlight edits and social clips from the footage',
    ],
    fees: [9000, 16000, 25000],
    tiers: [
      ['Up to 3 hours on site', '50 edited photos', '1 highlight video', '2 reels'],
      [
        'Up to 6 hours on site',
        '100 edited photos',
        '1 full event video',
        '1 highlight video',
        '3 reels',
      ],
      [
        'Full day on site',
        '200+ edited high resolution photos',
        'Full event film and highlight edit',
        '5 reels or shorts',
        'Secondary camera or gimbal setup',
        'Raw footage within 48 hours',
      ],
    ],
    faq: [
      [
        'Where do you cover events?',
        'We cover Hyderabad and surrounding areas. Include the venue and date in your enquiry so we can check availability.',
      ],
      [
        'How much time is included on site?',
        'Starter covers up to 3 hours, Growth up to 6 hours and Premium a full day. We confirm the event schedule and scope with you before signing.',
      ],
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital marketing',
    photo: 'p93',
    intro:
      'Help the right people find your product through search and paid campaigns. See which visits turn into enquiries.',
    offer: [
      'Search engine optimisation for organic visibility',
      'Paid search for people already looking for a solution',
      'Performance campaigns measured against conversions',
      'Paid advertising across relevant platforms',
      'Landing page and conversion funnel improvements',
      'Analytics and strategy based on campaign performance',
    ],
    fees: [7999, 20999, 32999],
    tiers: [
      [
        'SEO audit and keyword map',
        'Ad strategy and audience targeting',
        'Campaign setup on 1 ad platform',
        'Analytics dashboard integration',
        'Monthly conversion report',
      ],
      [
        'SEO and paid search management',
        'Conversion funnel design',
        'Up to 3 ad platforms',
        'Dashboard updates every 2 weeks',
        'Landing page assets for A/B tests',
        'Growth consultations',
      ],
      [
        'Paid strategy and campaigns across channels',
        'Full funnel design and conversion optimisation',
        '5+ platforms including Google, Meta and LinkedIn',
        'Weekly consultation and reporting calls',
        'Retargeting and lifetime value analytics',
        'Dedicated growth marketer',
      ],
    ],
    faq: [
      [
        'Can you manage our ads?',
        'We handle campaign setup, tracking, copy, creative assets and bids across Google, Meta and LinkedIn.',
      ],
      [
        'When could we see results?',
        'Initial traffic from paid campaigns typically appears within 24 to 48 hours. Organic search often takes 3 to 6 months. Timing varies by audience and market.',
      ],
    ],
  },
];
