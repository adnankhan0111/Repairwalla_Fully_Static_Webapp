// Data for RepairWalla website

// Featured Services Data
const featuredServices = [
    {
        name: 'AC Repair',
        description: 'Professional AC repair services for all brands',
        icon: 'tools',
        price: '₹499 onwards'
    },
    {
        name: 'AC Installation',
        description: 'Expert AC installation with warranty',
        icon: 'home',
        price: '₹999 onwards'
    },
    {
        name: 'AC Maintenance',
        description: 'Regular maintenance to keep your AC running efficiently',
        icon: 'cogs',
        price: '₹299 onwards'
    }
];

// All Services Data
const servicesData = [
    {
        category: 'Repair Services',
        services: [
            {
                name: 'Split AC Repair',
                description: 'Complete repair services for split AC units',
                price: '₹499-1999',
                duration: '1-2 hours',
                brands: ['LG', 'Samsung', 'Daikin', 'Voltas', 'Godrej']
            },
            {
                name: 'Window AC Repair',
                description: 'Professional window AC repair and troubleshooting',
                price: '₹399-1499',
                duration: '1-2 hours',
                brands: ['LG', 'Samsung', 'Voltas', 'Godrej', 'Hitachi']
            },
            {
                name: 'Central AC Repair',
                description: 'Commercial and residential central AC system repair',
                price: '₹1999-5999',
                duration: '2-4 hours',
                brands: ['Carrier', 'Trane', 'Daikin', 'York', 'Blue Star']
            }
        ]
    },
    {
        category: 'Installation Services',
        services: [
            {
                name: 'New AC Installation',
                description: 'Professional AC installation with warranty',
                price: '₹999-2999',
                duration: '2-3 hours',
                brands: ['All major brands']
            },
            {
                name: 'AC Uninstallation',
                description: 'Safe AC removal and gas recovery',
                price: '₹699-1499',
                duration: '1-2 hours',
                brands: ['All brands']
            }
        ]
    },
    {
        category: 'Maintenance Services',
        services: [
            {
                name: 'AC Service & Cleaning',
                description: 'Deep cleaning and maintenance service',
                price: '₹299-799',
                duration: '1 hour',
                brands: ['All brands']
            },
            {
                name: 'Gas Refilling',
                description: 'AC gas top-up and leak checking',
                price: '₹1999-3999',
                duration: '1-2 hours',
                brands: ['All brands']
            }
        ]
    }
];

// Service Details Data
const serviceDetails = {
    'split-ac-repair': {
        name: 'Split AC Repair',
        description: 'Professional split AC repair services for all major brands',
        detailedDescription: 'Our expert technicians provide comprehensive split AC repair services including cooling issues, water leakage, strange noises, electrical problems, and remote control issues.',
        price: '₹499-1999',
        duration: '1-2 hours',
        brands: ['LG', 'Samsung', 'Daikin', 'Voltas', 'Godrej', 'Hitachi', 'Whirlpool'],
        commonIssues: [
            'AC not cooling properly',
            'Water leakage from indoor unit',
            'Strange noises from AC',
            'AC not turning on',
            'Remote control not working',
            'Ice formation on coils'
        ],
        warranty: '30 days service warranty',
        emergency: true
    },
    'window-ac-repair': {
        name: 'Window AC Repair',
        description: 'Professional window AC repair and troubleshooting services',
        detailedDescription: 'Comprehensive window AC repair including cooling problems, electrical issues, compressor problems, and general maintenance.',
        price: '₹399-1499',
        duration: '1-2 hours',
        brands: ['LG', 'Samsung', 'Voltas', 'Godrej', 'Hitachi'],
        commonIssues: [
            'Poor cooling performance',
            'Unusual noise from unit',
            'Water dripping inside room',
            'Electrical problems',
            'Compressor issues',
            'Filter cleaning required'
        ],
        warranty: '30 days service warranty',
        emergency: true
    },
    'ac-installation': {
        name: 'AC Installation',
        description: 'Professional AC installation services with warranty',
        detailedDescription: 'Expert installation of new AC units with proper mounting, electrical connections, and gas charging.',
        price: '₹999-2999',
        duration: '2-3 hours',
        brands: ['All major brands'],
        commonIssues: [
            'New AC installation',
            'AC relocation services',
            'Electrical wiring setup',
            'Proper mounting and support',
            'Gas charging and testing',
            'Performance optimization'
        ],
        warranty: '1 year installation warranty',
        emergency: false
    }
};

// Testimonials Data
const testimonials = [
    {
        customerName: 'Rajesh Kumar',
        rating: 5,
        reviewText: 'Excellent service! My AC was not cooling at all, and their technician fixed it within an hour. Very professional and affordable.',
        serviceType: 'AC Repair',
        location: 'Gurgaon',
        featured: true
    },
    {
        customerName: 'Priya Sharma',
        rating: 5,
        reviewText: 'RepairWalla installed my new AC perfectly. The technician was punctual and explained everything clearly. Highly recommended!',
        serviceType: 'AC Installation',
        location: 'New Delhi',
        featured: true
    },
    {
        customerName: 'Mohammed Ali',
        rating: 4,
        reviewText: 'Quick response for emergency repair. Fixed my AC at midnight during summer. Great 24/7 service!',
        serviceType: 'Emergency Repair',
        location: 'Noida',
        featured: true
    }
];

// AC Brands Data
const acBrands = [
    'LG', 'Samsung', 'Daikin', 'Voltas', 'Godrej', 'Hitachi', 
    'Whirlpool', 'Carrier', 'Blue Star', 'O General', 'Panasonic', 'Lloyd'
];

// Service Areas Data
const serviceAreas = [
    '<a href="ac-repair-services-delhi.html">Delhi</a>', '<a href="ac-repair-services-gurgaon.html">Gurgaon</a>', '<a href="ac-repair-services-noida.html">Noida</a>', '<a href="ac-repair-services-goa.html">Goa</a>', '<a href="ac-repair-services-ghaziabad.html">Ghaziabad</a>', '<a href="ac-repair-services-bangalore.html">Bangalore</a>',
    '<a href="ac-repair-services-lucknow.html">Lucknow</a>', '<a href="ac-repair-services-chennai.html">Chennai</a>', '<a href="ac-repair-services-kerala.html">Kerala</a>', '<a href="ac-repair-services-kolkata.html">Kolkata</a>', '<a href="ac-repair-services-mumbai.html">Mumbai</a>', '<a href="ac-repair-services-pune.html">Pune</a>', 
    '<a href="ac-repair-services-gujarat.html">Gujarat</a>', '<a href="ac-repair-services-hydrabad.html">Hydrabad</a>', '<a href="ac-repair-services-jaipur.html">Jaipur</a>', '<a href="ac-repair-services-vishakhapatnam.html">Vishakhapatnam</a>', '<a href="ac-repair-services-ghazipur.html">Ghazipur City</a>'
];


// Contact Form Service Types
const serviceTypes = [
    'AC Repair',
    'AC Installation', 
    'AC Maintenance',
    'AC Gas Refilling',
    'AC Cleaning',
    'Emergency Repair'
];

// Company Statistics
const companyStats = {
    happyCustomers: '10,000+',
    repairsCompleted: '15,000+',
    yearsExperience: '5+',
    customerRating: '4.8/5'
};

// FAQ Data
const faqData = [
    {
        question: 'Do you charge for diagnosis?',
        answer: 'No, we provide free diagnosis and cost estimation. You only pay if you decide to proceed with the repair.'
    },
    {
        question: 'What brands do you service?',
        answer: 'We service all major AC brands including LG, Samsung, Daikin, Voltas, Godrej, Hitachi, Whirlpool, Carrier, Blue Star, and many more.'
    },
    {
        question: 'Do you provide warranty on repairs?',
        answer: 'Yes, all our repair work comes with a 30-day comprehensive warranty. If the same issue occurs within 30 days, we\'ll fix it for free.'
    },
    {
        question: 'How quickly can you come for service?',
        answer: 'For emergency calls, we reach within 1 hour. For regular service appointments, we typically arrive within 2 hours of your call.'
    },
    {
        question: 'Are your technicians certified?',
        answer: 'Yes, all our technicians are certified professionals with minimum 3 years of experience and regular training updates.'
    },
    {
        question: 'Do you work on weekends?',
        answer: 'Yes, we provide service 7 days a week. Our emergency service is available 24/7 including weekends and holidays.'
    }
];

// Pricing Plans
const pricingPlans = [
    {
        name: 'Inspection & Diagnosis',
        price: 'FREE',
        features: [
            'Problem diagnosis',
            'Cost estimation', 
            'No obligation quote'
        ],
        popular: false
    },
    {
        name: 'Basic Repair',
        price: '₹499+',
        features: [
            'Minor repairs',
            'Parts replacement',
            '30-day warranty'
        ],
        popular: true
    },
    {
        name: 'Major Repair', 
        price: '₹1999+',
        features: [
            'Complex repairs',
            'Component replacement',
            'Extended warranty'
        ],
        popular: false
    }
];

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        featuredServices,
        servicesData,
        serviceDetails,
        testimonials,
        acBrands,
        serviceAreas,
        serviceTypes,
        companyStats,
        faqData,
        pricingPlans
    };
}