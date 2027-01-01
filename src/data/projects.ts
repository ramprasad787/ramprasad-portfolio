export interface Project {
  id: string
  category: string
  name: string
  subtitle?: string
  problem: string
  summary: string
  stack: string[]
  features: string[]
  /** My own part, taken from the resume. */
  contributions: string[]
  highlights: string[]
  architecture: { layer: string; name: string; detail: string }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'skillconnect',
    category: 'Full Stack Development',
    name: 'SkillConnect',
    subtitle: 'Hyperlocal Skill Exchange and Service Marketplace',
    featured: true,
    problem: 'People who need a local service and the nearby providers who offer it lack a single, convenient platform for discovery and booking.',
    summary:
      'A MERN-based platform that connects customers with nearby service providers, covering provider profiles, service listings, category search and booking, with separate customer, provider and administrator roles.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: ['Customer and service-provider profiles', 'Service listings', 'Category-based search', 'Booking', 'Customer, provider and administrator roles'],
    contributions: [
      'Built the MERN platform with provider profiles, service listings, category search and booking.',
      'Implemented customer, provider and administrator roles with REST APIs and MongoDB data management.',
    ],
    highlights: ['Role-based design covering three user types', 'REST API between the React client and Express server', 'MongoDB-based data management'],
    architecture: [
      { layer: 'Client', name: 'React.js', detail: 'Customer, provider and admin views' },
      { layer: 'Server', name: 'Node.js + Express', detail: 'REST API' },
      { layer: 'Database', name: 'MongoDB', detail: 'Profiles, listings, bookings' },
    ],
  },
  {
    id: 'bloodbank',
    category: 'Web Development',
    name: 'Blood Bank Management System',
    problem: 'Scattered or manually maintained donor and recipient records delay the search for a compatible blood group.',
    summary: 'A web application for managing donor and recipient information, with availability search by blood group and database-backed records.',
    stack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    features: ['Donor registration', 'Recipient registration', 'Availability search by blood group', 'Administrative management of donor and request data'],
    contributions: [
      'Developed donor and recipient registration with blood group availability search and database backed records.',
      'Created the administrative module for managing donor and request data.',
    ],
    highlights: ['Records persisted in MySQL', 'Separate administrative module', 'Search organised around blood group'],
    architecture: [
      { layer: 'Interface', name: 'HTML, CSS, JavaScript', detail: 'Registration and search screens' },
      { layer: 'Modules', name: 'Search and admin', detail: 'Availability, donors, requests' },
      { layer: 'Database', name: 'MySQL', detail: 'Donor and recipient records' },
    ],
  },
  {
    id: 'foodozers',
    category: 'Web Development',
    name: 'Foodozers',
    subtitle: 'Food Ordering and Delivery Management System',
    problem: 'Disconnected tracking of menus, orders and deliveries makes it easy for information to be missed.',
    summary: 'A food ordering and delivery management application that unifies menu browsing, user and order management and delivery status tracking.',
    stack: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    features: ['Menu browsing', 'User management', 'Order management', 'Delivery status tracking', 'Administrative dashboard'],
    contributions: [
      'Built menu browsing, user and order management and delivery status tracking.',
      'Designed the admin dashboard and integrated MySQL for order and customer data.',
    ],
    highlights: ['Order and customer data stored in MySQL', 'Admin dashboard for day-to-day management', 'Status tracking across the order lifecycle'],
    architecture: [
      { layer: 'Interface', name: 'HTML, CSS, JavaScript', detail: 'Menu and ordering screens' },
      { layer: 'Modules', name: 'Orders and admin', detail: 'Users, orders, delivery status' },
      { layer: 'Database', name: 'MySQL', detail: 'Customer and order data' },
    ],
  },
]
