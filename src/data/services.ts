import { Service } from '@/lib/types'

export const services: Service[] = [
  {
    id: 'structural',
    title: 'Structural Engineering',
    description:
      'At Denso Construction, we offer a wide range of services for structural construction, delivered with precision and expertise.',
    icon: 'Building2',
    items: [
      'Commercial Buildings',
      'Industrial Buildings',
      'Sports Facilities',
      'Bridges and Drainage Structures',
    ],
  },
  {
    id: 'civil',
    title: 'Civil Engineering',
    description:
      'Our team has the expertise and equipment to handle all types of civil construction projects, large or small.',
    icon: 'HardHat',
    items: [
      'Township infrastructure',
      'Highways',
      'Storm water drainage',
      'Road Rehabilitation',
      'Earthworks',
      'Sewer reticulation',
    ],
  },
  {
    id: 'plant-hire',
    title: 'Plant Hire',
    description:
      'We offer a range of plant hire services to meet your construction needs, with well-maintained equipment.',
    icon: 'Tractor',
    items: [
      'Excavators',
      'Loaders',
      'Dump trucks',
      'Bulldozers',
      'Compactors',
      'Concrete mixers',
    ],
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    description:
      'We understand the importance of maintaining your construction projects to ensure their longevity and functionality.',
    icon: 'Wrench',
    items: [
      'Structural Maintenance',
      'Civil Maintenance',
      'Plant Equipment Maintenance',
    ],
  },
]

export interface ServiceDetail {
  id: string
  title: string
  description: string
  details: { title: string; text: string }[]
  image: string
}

export const serviceDetails: ServiceDetail[] = [
  {
    id: 'structural',
    title: 'Structural Construction',
    description:
      'At Denso Construction, we offer a wide range of services for structural construction, including:',
    details: [
      {
        title: 'Foundation and structural work',
        text: 'We specialize in all aspects of foundation and structural work, including excavation, piling, concrete work, and steel work.',
      },
      {
        title: 'Building construction',
        text: 'We have extensive experience in building construction, from small-scale residential projects to large-scale commercial and industrial buildings.',
      },
      {
        title: 'Renovation and retrofitting',
        text: 'We can help you transform your existing structure with our renovation and retrofitting services, which include structural upgrades, additions, and remodeling.',
      },
      {
        title: 'Project management',
        text: 'Our team can manage all aspects of your construction project, from start to finish, to ensure that it is completed on time, within budget, and to your satisfaction.',
      },
    ],
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80',
  },
  {
    id: 'civil',
    title: 'Civil Construction',
    description:
      'At Denso Construction, we offer a wide range of services for civil construction, including:',
    details: [
      {
        title: 'Earthworks',
        text: 'Our team has the expertise and equipment to handle all types of earthworks, including excavation, grading, and site preparation.',
      },
      {
        title: 'Concrete works',
        text: 'We specialize in concrete works, including the construction of foundations, slabs, columns, and walls.',
      },
      {
        title: 'Roadworks',
        text: 'We have extensive experience in roadworks, including the construction of new roads, as well as the repair and maintenance of existing ones.',
      },
      {
        title: 'Drainage and sewerage',
        text: 'We offer a range of drainage and sewerage solutions, including the installation of new systems, as well as the repair and maintenance of existing ones.',
      },
      {
        title: 'Water supply systems',
        text: 'We can design and install water supply systems for residential, commercial, and industrial buildings.',
      },
    ],
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
  },
  {
    id: 'plant-hire',
    title: 'Plant Hire',
    description:
      'At Denso Construction, we also offer a range of plant hire services to meet your construction needs. Our plant hire services include:',
    details: [
      {
        title: 'Excavators',
        text: 'We offer a range of excavators for hire, including mini, midi, and large excavators, to suit your specific needs and requirements.',
      },
      {
        title: 'Loaders',
        text: 'Our loaders are available for hire in various sizes and configurations, and can be used for a range of applications, including material handling, site preparation, and landscaping.',
      },
      {
        title: 'Tipper trucks',
        text: 'We offer dump trucks of various sizes for hire, which can be used for the transportation of materials and debris.',
      },
      {
        title: 'Rollers',
        text: 'Our rollers are available for hire in various sizes and types, and can be used for compaction of soil, gravel, and asphalt.',
      },
      {
        title: 'Concrete mixers',
        text: 'We offer a range of concrete mixers for hire, including portable and stationary models, to suit your specific needs and requirements.',
      },
      {
        title: 'Generators',
        text: 'Our generators are available for hire in various sizes and power outputs, and can be used to power your construction site or event.',
      },
    ],
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
  },
  {
    id: 'maintenance',
    title: 'Maintenance Services',
    description:
      'At Denso Construction, we understand the importance of maintaining your construction projects to ensure their longevity and functionality.',
    details: [
      {
        title: 'Preventative maintenance',
        text: 'We can develop a customized preventative maintenance plan for your construction project, which can help reduce the risk of unexpected breakdowns and extend the lifespan of your assets.',
      },
      {
        title: 'Repairs and maintenance',
        text: 'We offer a range of repair and maintenance services, including structural repairs, roofing repairs, plumbing repairs, and electrical repairs.',
      },
      {
        title: 'Safety inspections',
        text: 'We can perform safety inspections on your construction projects to identify potential hazards and ensure compliance with relevant regulations and standards.',
      },
      {
        title: 'Facility management',
        text: 'We offer facility management services to help you manage your construction projects and facilities, including maintenance scheduling, budgeting, and reporting.',
      },
    ],
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
  },
]
