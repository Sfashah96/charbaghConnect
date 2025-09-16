

export const tourismAttractions = [
  {
    id: '1',
    name: 'Malam Jabba Ski Resort',
    description: 'An iconic hill station in the Hindu Kush range, Malam Jabba is home to Pakistan\'s most prominent ski resort. At 8,700 feet, it offers breathtaking panoramic views of the Swat valley, thick pine forests, and majestic mountain peaks. Beyond skiing in winter, it\'s a year-round destination for zip-lining, hiking, and enjoying the serene alpine environment.',
    imageId: 'tourism-1',
  },
  {
    id: '2',
    name: 'Kalam Valley',
    description: 'A breathtakingly beautiful valley often called the "Switzerland of the East." Kalam is a paradise for nature lovers, famous for its lush green hills, dense forests, and crystal-clear Swat River. It serves as a base for exploring pristine lakes like Mahodand and Kundol, offering opportunities for camping, fishing, and trekking amidst stunning landscapes.',
    imageId: 'tourism-2',
  },
  {
    id: '3',
    name: 'Udegram Archaeological Site',
    description: 'Step back in time at Udegram, one of Swat\'s most significant historical sites. This ancient city, which was conquered by Alexander the Great, features the ruins of a historic castle, a mosque, and excavated artifacts dating back to the Indo-Greek and Kushan periods. It provides a fascinating glimpse into the region\'s rich Buddhist and pre-Islamic heritage.',
    imageId: 'tourism-3',
  },
  {
    id: '4',
    name: 'Mingora Bazaar',
    description: 'Immerse yourself in the vibrant local culture at Mingora Bazaar, the commercial heart of Swat. This bustling marketplace is a sensory delight, offering everything from exquisite traditional Swati embroidery and handcrafted jewelry to aromatic spices and precious gemstones. It\'s the perfect place to shop for souvenirs and experience the daily life of the region.',
    imageId: 'tourism-4',
  },
];

export const emergencyContacts = [
  {
    service: 'Police',
    name: 'Charbagh Police Station',
    phone: '15',
  },
  {
    service: 'Hospital',
    name: 'THQ Hospital Charbagh',
    phone: '+92 946 751234',
  },
  {
    service: 'Rescue',
    name: 'Rescue 1122 Swat',
    phone: '1122',
  },
  {
    service: 'Ambulance',
    name: 'Local Ambulance Service',
    phone: '+92 946 751111',
  },
  {
    service: 'Fire Brigade',
    name: 'District Fire Department',
    phone: '16',
  }
];

export const forumTopics = [
  {
    id: '1',
    title: 'Job Opportunity: Software Engineer at Tech Firm',
    slug: 'job-opportunity-software-engineer',
    excerpt: 'A leading tech firm in Mingora is looking for an experienced software engineer. Required skills: React, Node.js, and a passion for building great products...',
    content: 'A leading tech firm in Mingora is looking for an experienced software engineer. Required skills: React, Node.js, and a passion for building great products that serve the local community. This is a great chance to work on exciting projects without leaving Swat. The role involves developing and maintaining web applications, collaborating with a small team of developers, and contributing to the entire software development lifecycle. Competitive salary and benefits package offered. Interested candidates can email their resume to careers@techfirm.swat.',
    category: 'Jobs',
    author: {
      name: 'Ali Khan',
      avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan',
    },
    createdAt: '2 days ago',
    replyCount: 2,
    replies: [
        {
            id: '1-1',
            author: {
                name: 'Bilal Ahmed',
                avatarUrl: 'https://i.pravatar.cc/150?u=bilal-ahmed',
            },
            content: 'This sounds like a great opportunity! Is there a link to apply directly?',
            createdAt: '1 day ago',
        },
        {
            id: '1-2',
            author: {
                name: 'Ali Khan',
                avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan',
            },
            content: 'Thanks for your interest, Bilal. You can email your resume to the address mentioned in the post. We look forward to hearing from you.',
            createdAt: '2 hours ago',
        }
    ]
  },
  {
    id: '2',
    title: 'Best hiking trails for beginners near Charbagh?',
    slug: 'best-hiking-trails-beginners',
    excerpt: 'I\'m new to hiking and looking for recommendations for easy to moderate trails around Charbagh. I\'d love to find paths with great views...',
    content: 'I\'m new to hiking and looking for recommendations for easy to moderate trails around Charbagh. I\'d love to find paths with great views that aren\'t too strenuous for a family outing. We have young children, so safety and accessibility are key. Any suggestions for trails that take about 2-3 hours would be greatly appreciated! We are excited to explore the natural beauty of our area.',
    category: 'Social',
    author: {
      name: 'Fatima Ahmed',
      avatarUrl: 'https://i.pravatar.cc/150?u=fatima-ahmed',
    },
    createdAt: '5 days ago',
    replyCount: 3,
    replies: [
        {
            id: '2-1',
            author: {
                name: 'Jawad Khan',
                avatarUrl: 'https://i.pravatar.cc/150?u=jawad-khan',
            },
            content: 'The trail to White Palace is quite gentle and offers stunning views. It\'s paved most of the way and very family-friendly.',
            createdAt: '4 days ago',
        },
        {
            id: '2-2',
            author: {
                name: 'Sana Gul',
                avatarUrl: 'https://i.pravatar.cc/150?u=sana-gul',
            },
            content: 'I second the White Palace trail. Another option is the path along the Swat River just outside of town. It\'s flat and very scenic.',
            createdAt: '4 days ago',
        },
        {
            id: '2-3',
            author: {
                name: 'Fatima Ahmed',
                avatarUrl: 'https://i.pravatar.cc/150?u=fatima-ahmed',
            },
            content: 'Thank you both for the wonderful suggestions! We will try the White Palace trail this weekend.',
            createdAt: '3 days ago',
        }
    ]
  },
  {
    id: '3',
    title: 'Discussion on improving local school facilities',
    slug: 'improving-local-school-facilities',
    excerpt: 'Let\'s start a conversation on how we, as a community, can contribute to improving the facilities in our local schools. From fundraising to volunteering...',
    content: 'Let\'s start a conversation on how we, as a community, can contribute to improving the facilities in our local schools. From fundraising for new equipment to volunteering for maintenance, all ideas are welcome to support our children\'s education. Our schools need better libraries, science labs, and sports grounds. How can we organize ourselves to make a tangible impact? Sharing ideas and forming a committee could be a good first step.',
    category: 'Education',
    author: {
      name: 'Usman Tariq',
      avatarUrl: 'https://i.pravatar.cc/150?u=usman-tariq',
    },
    createdAt: '1 week ago',
    replyCount: 1,
     replies: [
        {
            id: '3-1',
            author: {
                name: 'Aisha Begum',
                avatarUrl: 'https://i.pravatar.cc/150?u=aisha-begum',
            },
            content: 'I\'m a retired teacher and would love to volunteer my time to help organize a fundraising campaign. I think we could start by approaching local businesses.',
            createdAt: '6 days ago',
        }
    ]
  },
];

export type Business = {
  id: string;
  name: string;
  slug: string;
  category: "restaurant" | "hotel" | "shop" | "clinic" | "service";
  description: string;
  ownerName: string;
  phone: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  imageId: string;
  createdAt: string;
};

export const businesses: Business[] = [
    {
        id: '1',
        name: 'Charbagh Hotel & Restaurant',
        slug: 'charbagh-hotel-restaurant',
        category: 'hotel',
        description: 'A family-friendly hotel and restaurant located in the heart of Charbagh. We offer comfortable rooms with modern amenities and serve a variety of delicious traditional Swati, Pakistani, and Continental dishes. Perfect for tourists and families looking for a pleasant stay and a great meal.',
        ownerName: 'Haji Karim',
        phone: '+92 333 1234567',
        address: 'Main Bazaar, Charbagh Swat',
        location: { lat: 35.115, lng: 72.470 },
        imageId: 'business-1',
        createdAt: '2023-01-15T10:00:00Z',
    },
    {
        id: '2',
        name: 'Swat Herbal Clinic',
        slug: 'swat-herbal-clinic',
        category: 'clinic',
        description: 'Providing natural and effective herbal remedies that have been trusted by the local community for generations. Our experienced Hakims offer consultations for various ailments and provide personalized treatments using locally sourced herbs.',
        ownerName: 'Dr. Zahir Shah',
        phone: '+92 345 9876543',
        address: 'Near Charbagh Bus Stand, Swat',
        location: { lat: 35.120, lng: 72.475 },
        imageId: 'business-2',
        createdAt: '2023-02-20T14:30:00Z',
    },
    {
        id: '3',
        name: 'Al-Madina Super Store',
        slug: 'al-madina-super-store',
        category: 'shop',
        description: 'Your one-stop shop for all your daily needs. We stock a wide range of groceries, fresh produce, household items, personal care products, and other daily essentials at competitive prices.',
        ownerName: 'Abdul Rahim',
        phone: '+92 332 5551234',
        address: 'Charbagh Main Road, Swat',
        location: { lat: 35.118, lng: 72.468 },
        imageId: 'business-3',
        createdAt: '2023-03-10T09:00:00Z',
    },
    {
        id: '4',
        name: 'Swat View Restaurant',
        slug: 'swat-view-restaurant',
        category: 'restaurant',
        description: 'Enjoy delicious local and continental dishes with a breathtaking panoramic view of the Swat valley. Our specialty is trout fish and traditional Swati BBQ. A perfect spot for a memorable dining experience.',
        ownerName: 'Imran Khan',
        phone: '+92 300 1122334',
        address: 'Hilltop, Charbagh',
        location: { lat: 35.112, lng: 72.472 },
        imageId: 'business-4',
        createdAt: '2023-04-05T18:00:00Z',
    },
    {
        id: '5',
        name: 'Charbagh Computer Services',
        slug: 'charbagh-computer-services',
        category: 'service',
        description: 'We provide a comprehensive range of IT services including computer and laptop repairs, software installation, virus removal, and high-speed internet access. We also sell computer accessories.',
        ownerName: 'Nadeem Ahmed',
        phone: '+92 313 9876543',
        address: 'Side street, Main Bazaar, Charbagh',
        location: { lat: 35.116, lng: 72.469 },
        imageId: 'business-5',
        createdAt: '2023-05-01T11:00:00Z',
    },
    {
        id: '6',
        name: 'Charbagh Electrician',
        slug: 'charbagh-electrician',
        category: 'service',
        description: 'Reliable and certified electrician available for all residential and commercial electrical needs. Services include new wiring, repairs, and emergency call-outs. Fast and efficient service guaranteed.',
        ownerName: 'Sultan Mehmood',
        phone: '+92 301 8765432',
        address: 'Shamshikhan Road, Charbagh',
        location: { lat: 35.114, lng: 72.471 },
        imageId: 'business-6',
        createdAt: '2023-06-12T13:00:00Z',
    },
    {
        id: '7',
        name: 'Swat Auto Workshop',
        slug: 'swat-auto-workshop',
        category: 'service',
        description: 'Experienced mechanics for all types of car repairs and maintenance. We specialize in engine tuning, oil changes, and brake services. Quality work with genuine parts.',
        ownerName: 'Bakhtawar Khan',
        phone: '+92 321 4567890',
        address: 'Landikass, Charbagh Bypass',
        location: { lat: 35.122, lng: 72.478 },
        imageId: 'business-7',
        createdAt: '2023-07-08T10:30:00Z',
    },
    {
        id: '8',
        name: 'Charbagh Plumbing Services',
        slug: 'charbagh-plumbing-services',
        category: 'service',
        description: 'Professional and reliable plumbing services for all your needs. From fixing leaky faucets to installing new pipes, we handle all residential and commercial plumbing jobs with expertise.',
        ownerName: 'Irfanullah',
        phone: '+92 315 1234567',
        address: 'Gulshan Colony, Charbagh',
        location: { lat: 35.113, lng: 72.465 },
        imageId: 'business-8',
        createdAt: '2023-08-01T11:00:00Z',
    },
    {
        id: '9',
        name: 'Zameer Tailoring House',
        slug: 'zameer-tailoring-house',
        category: 'shop',
        description: 'Expert tailoring for men\'s shalwar kameez and waistcoats. We are known for our precise fitting, quality stitching, and a wide variety of fabrics. Get your custom outfits made by the best in town.',
        ownerName: 'Zameer Ahmed',
        phone: '+92 333 7654321',
        address: 'Old Bazaar, Charbagh',
        location: { lat: 35.117, lng: 72.471 },
        imageId: 'business-9',
        createdAt: '2023-09-15T15:00:00Z',
    }
];

export const jobs = [
  {
    id: '1',
    title: 'Primary School Teacher',
    company: 'The Knowledge School, Charbagh Campus',
    location: 'Charbagh, Swat',
    type: 'Full-time',
    description: 'Seeking a passionate and qualified teacher for primary classes. Must have a Bachelor\'s degree in Education or a related field. Experience is preferred but fresh graduates are encouraged to apply.',
    postedAt: '3 days ago',
  },
  {
    id: '2',
    title: 'Hotel Manager',
    company: 'Charbagh Hotel & Restaurant',
    location: 'Charbagh, Swat',
    type: 'Full-time',
    description: 'We are looking for an experienced Hotel Manager to oversee our daily operations. The ideal candidate will have a background in hospitality management and excellent customer service skills.',
    postedAt: '1 week ago',
  },
  {
    id: '3',
    title: 'Pharmacist Assistant',
    company: 'Swat Herbal Clinic',
    location: 'Charbagh, Swat',
    type: 'Part-time',
    description: 'Part-time position available for an assistant to help with dispensing herbal medicines and managing inventory. A background in science or healthcare is a plus.',
    postedAt: '2 weeks ago',
  },
  {
    id: '4',
    title: 'Web Developer (Remote)',
    company: 'Swat Digital Solutions',
    location: 'Remote',
    type: 'Contract',
    description: 'Looking for a skilled web developer for a 3-month contract project. Must be proficient in Next.js, TypeScript, and Tailwind CSS to help build community-focused web applications.',
    postedAt: '1 month ago',
  }
];

export const lostAndFoundItems = [
  {
    id: '1',
    status: 'lost' as const,
    item: 'Brown Leather Wallet',
    description: 'A brown leather wallet containing a driver\'s license and some cash. Lost probably near the main bazaar.',
    location: 'Main Bazaar, Charbagh',
    date: '2 days ago',
    contactName: 'Ahmad Khan',
    imageId: 'lost-1',
  },
  {
    id: '2',
    status: 'found' as const,
    item: 'Set of Keys',
    description: 'A bunch of keys with a distinctive green keychain. Found on a bench in Charbagh Park.',
    location: 'Charbagh Park',
    date: '1 day ago',
    contactName: 'Community Admin',
    imageId: 'lost-2',
  },
  {
    id: '3',
    status: 'lost' as const,
    item: 'Samsung Smartphone',
    description: 'Black Samsung Galaxy phone in a blue case. It has a picture of a child as the lock screen. I think I dropped it while getting off the bus.',
    location: 'Charbagh Bus Stand',
    date: '5 days ago',
    contactName: 'Maria Bibi',
    imageId: 'lost-3',
  },
  {
    id: '4',
    status: 'found' as const,
    item: 'Child\'s School Bag',
    description: 'A small red backpack with school books inside. The name "Zain" is written on it. Found near The Knowledge School.',
    location: 'Near The Knowledge School',
    date: '3 days ago',
    contactName: 'Shopkeeper Ali',
    imageId: 'lost-4',
  },
];
