import { DashboardProject } from '@/lib/types'

export const initialDashboardProjects: DashboardProject[] = [
  {
    id: 'dp1',
    name: 'Sunninghill Commercial Centre',
    description:
      'Construction of a 3-storey commercial building with retail space and offices.',
    status: 'active',
    image:
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&q=80',
    startDate: '2026-01-15',
    location: 'Sunninghill, Johannesburg',
    budget: 8500000,
    client: 'Prime Properties Group',
  },
  {
    id: 'dp2',
    name: 'Mamelodi Road Rehabilitation',
    description: 'Rehabilitation of 5km of road infrastructure in Mamelodi township.',
    status: 'active',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=600&q=80',
    startDate: '2026-03-01',
    location: 'Mamelodi, Pretoria',
    budget: 6200000,
    client: 'Tshwane Metro Municipality',
  },
  {
    id: 'dp3',
    name: 'Atteridgeville Sports Complex',
    description: 'Development of a multi-purpose sports facility with parking and landscaping.',
    status: 'completed',
    image:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80',
    startDate: '2025-06-01',
    endDate: '2025-12-15',
    location: 'Atteridgeville, Pretoria',
    budget: 15000000,
    client: 'Tshwane Sports and Recreation',
  },
  {
    id: 'dp4',
    name: 'Centurion Residential Estate',
    description:
      'Construction of 20 luxury residential units with associated infrastructure.',
    status: 'active',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    startDate: '2026-02-01',
    location: 'Centurion, Pretoria',
    budget: 35000000,
    client: 'Prestige Developments SA',
  },
  {
    id: 'dp5',
    name: 'Soshanguve Storm Water System',
    description:
      'Installation of comprehensive storm water drainage system for flood prevention.',
    status: 'completed',
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&q=80',
    startDate: '2025-08-01',
    endDate: '2026-01-30',
    location: 'Soshanguve, Pretoria',
    budget: 7800000,
    client: 'City of Tshwane',
  },
]
