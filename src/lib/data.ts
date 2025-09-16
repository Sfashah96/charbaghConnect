
export const tourismAttractions = [
  {
    id: '1',
    name: 'Malam Jabba',
    description: 'A premier ski resort in the Hindu Kush mountain range, offering stunning views and winter sports activities. It\'s a perfect getaway for adventure enthusiasts.',
    imageId: 'tourism-1',
  },
  {
    id: '2',
    name: 'Kalam Valley',
    description: 'Known for its mesmerizing lakes, waterfalls, and lush green hills, Kalam Valley is a paradise for nature lovers. It is surrounded by majestic snow-capped mountains.',
    imageId: 'tourism-2',
  },
  {
    id: '3',
    name: 'Udegram',
    description: 'An important archaeological site with ruins dating back to the Indo-Greek period. Explore the historic castle and mosque for a glimpse into the region\'s rich past.',
    imageId: 'tourism-3',
  },
  {
    id: '4',
    name: 'Mingora Bazaar',
    description: 'The bustling main bazaar of Swat, where you can find everything from traditional handicrafts and shawls to local delicacies. A great place to experience local culture.',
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
    excerpt: 'A leading tech firm in Mingora is looking for an experienced software engineer. Required skills: React, Node.js, and a passion for building great products.',
    category: 'Jobs',
    author: {
      name: 'Ali Khan',
      avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan',
    },
    createdAt: '2 days ago',
    replyCount: 5,
  },
  {
    id: '2',
    title: 'Best hiking trails for beginners near Charbagh?',
    slug: 'best-hiking-trails-beginners',
    excerpt: 'I\'m new to hiking and looking for recommendations for easy to moderate trails around Charbagh. Any suggestions would be greatly appreciated!',
    category: 'Social',
    author: {
      name: 'Fatima Ahmed',
      avatarUrl: 'https://i.pravatar.cc/150?u=fatima-ahmed',
    },
    createdAt: '5 days ago',
    replyCount: 12,
  },
  {
    id: '3',
    title: 'Discussion on improving local school facilities',
    slug: 'improving-local-school-facilities',
    excerpt: 'Let\'s discuss how we as a community can contribute to improving the facilities in our local schools. All ideas are welcome.',
    category: 'Education',
    author: {
      name: 'Usman Tariq',
      avatarUrl: 'https://i.pravatar.cc/150?u=usman-tariq',
    },
    createdAt: '1 week ago',
    replyCount: 23,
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
    }
];
