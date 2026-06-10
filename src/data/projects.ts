import { Project } from '@/lib/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'Sunninghill Commercial Centre',
    slug: 'sunninghill-commercial-centre',
    description:
      'A 3-storey commercial building featuring retail spaces, modern offices, and underground parking. Designed to meet Grade A office standards with energy-efficient systems and premium finishes throughout.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    budget: 8500000,
    startDate: '2025-01-15',
    endDate: '2025-09-30',
    challenge:
      'The site had unstable soil conditions requiring deep piling foundations. Coordinating with multiple subcontractors on a tight urban site with limited access for deliveries and equipment.',
    status: 'completed',
    location: 'Sunninghill, Johannesburg',
    client: 'Prime Properties Group',
    scope: [
      'Site preparation and deep piling foundations',
      'Reinforced concrete structural frame',
      'Curtain wall glazing installation',
      'Internal fit-out including MEP services',
      'Landscaping and parking lot construction',
    ],
  },
  {
    id: '2',
    title: 'Mamelodi Road Rehabilitation',
    slug: 'mamelodi-road-rehabilitation',
    description:
      'Complete rehabilitation of 5.2km of arterial road including resurfacing, storm water drainage upgrades, new street lighting, and pedestrian walkways to improve safety and traffic flow.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
    ],
    budget: 6200000,
    startDate: '2025-03-01',
    endDate: '2025-08-15',
    challenge:
      'Working on a live road with high traffic volumes required meticulous phasing and night work. Relocating existing utility services (water, fibre, electrical) added complexity to the schedule.',
    status: 'completed',
    location: 'Mamelodi, Pretoria',
    client: 'Tshwane Metro Municipality',
    scope: [
      'Road pavement rehabilitation and overlay',
      'Storm water drainage system upgrade',
      'LED street lighting installation',
      'Pedestrian walkways and crossings',
      'Road marking and signage',
    ],
  },
  {
    id: '3',
    title: 'Kilimanjaro Bridge Construction',
    slug: 'kilimanjaro-bridge-construction',
    description:
      'Design and construction of a 120-metre reinforced concrete bridge spanning the Kilimanjaro river, connecting two major farming communities and enabling all-weather access for agricultural transport.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1513828583688-5261f6d5bcf4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1513828583688-5261f6d5bcf4?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    ],
    budget: 12400000,
    startDate: '2025-04-01',
    endDate: '2026-02-28',
    challenge:
      'The river has unpredictable seasonal flooding, limiting the construction window. Deep bedrock required specialist rock anchoring for the abutments. Materials had to be transported over 80km on poorly maintained roads.',
    status: 'in-progress',
    location: 'Ehlanzeni, Mpumalanga',
    client: 'Mpumalanga Department of Public Works',
    scope: [
      'Geotechnical investigation and rock anchoring',
      'Reinforced concrete abutments and piers',
      'Pre-stressed concrete beam installation',
      'Deck slab and waterproofing',
      'Approach roads and guardrails',
    ],
  },
  {
    id: '4',
    title: 'Mabopane Township Development',
    slug: 'mabopane-township-development',
    description:
      'Comprehensive township development project including 350 serviced residential sites, community facilities, internal roads, water reticulation, and sewer network for affordable housing.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
    ],
    budget: 18500000,
    startDate: '2025-06-01',
    endDate: '2026-05-31',
    challenge:
      'The greenfield site lacked any existing services, requiring complete bulk infrastructure installation. Coordinating with multiple municipal departments for water and sewer connections caused delays.',
    status: 'in-progress',
    location: 'Mabopane, Pretoria',
    client: 'Gauteng Department of Human Settlements',
    scope: [
      'Bulk earthworks and site grading',
      'Internal road network construction',
      'Water reticulation and reservoir',
      'Sewer network and pump station',
      'Storm water management system',
    ],
  },
  {
    id: '5',
    title: 'Midrand Industrial Warehouse',
    slug: 'midrand-industrial-warehouse',
    description:
      'A 6,500m² logistics warehouse with 12-metre clear height, 10 loading bays, and 2,000m² of mezzanine office space. Built to achieve a 5-star Green Star rating with solar-ready roof structure.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    budget: 22000000,
    startDate: '2025-08-01',
    endDate: '2026-04-30',
    challenge:
      'The client required the warehouse to remain operational during construction of Phase 2. Coordinating crane lifts for 24-metre steel trusses within an active logistics yard required meticulous planning.',
    status: 'in-progress',
    location: 'Midrand, Johannesburg',
    client: 'LogiCo Holdings',
    scope: [
      'Deep foundations and ground slab',
      'Structural steel frame and cladding',
      'Mezzanine office construction',
      'Dock levellers and loading bays',
      'Fire detection and sprinkler system',
    ],
  },
  {
    id: '6',
    title: 'Atteridgeville Storm Water Drainage',
    slug: 'atteridgeville-storm-water-drainage',
    description:
      'Design and installation of a comprehensive storm water drainage system serving 3,000 residential properties, including concrete lined channels, culverts, and detention ponds to eliminate recurring flood damage.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
    budget: 7800000,
    startDate: '2025-02-01',
    endDate: '2025-07-31',
    challenge:
      'Existing informal settlements had been built in the natural watercourse path. Community relocation and stakeholder engagement had to be handled sensitively while maintaining the project timeline.',
    status: 'completed',
    location: 'Atteridgeville, Pretoria',
    client: 'City of Tshwane',
    scope: [
      'Hydrological survey and modeling',
      'Concrete lined channel construction',
      'Box culvert installation',
      'Detention pond excavation',
      'Erosion protection works',
    ],
  },
  {
    id: '7',
    title: 'Soshanguve Sports Facility',
    slug: 'soshanguve-sports-facility',
    description:
      'Multi-purpose sports complex with a FIFA-standard football pitch, 2,000-seat grandstand, basketball courts, and community changing rooms. Designed to host regional tournaments and community events.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    ],
    budget: 15000000,
    startDate: '2025-05-01',
    endDate: '2026-01-31',
    challenge:
      'The grandstand curved roof design required complex structural steel fabrication. Floodlight towers had to be positioned to meet FIFA illumination standards without obstructing spectator views.',
    status: 'completed',
    location: 'Soshanguve, Pretoria',
    client: 'Tshwane Sports and Recreation',
    scope: [
      'Field drainage and irrigation system',
      'Natural turf pitch installation',
      'Precast grandstand construction',
      'Floodlight tower installation',
      'Change rooms and public ablutions',
    ],
  },
  {
    id: '8',
    title: 'N4 Highway Rehabilitation',
    slug: 'n4-highway-rehabilitation',
    description:
      'Rehabilitation of 8km of dual carriageway highway including pavement reconstruction, bridge deck repairs, improved drainage, and installation of fibre-optic ducting for smart highway systems.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
    budget: 28000000,
    startDate: '2025-09-01',
    endDate: '2026-06-30',
    challenge:
      'Working on a national highway required full compliance with SANRAL safety protocols. Night closures had to be coordinated with traffic authorities, and all work completed within strict time windows.',
    status: 'in-progress',
    location: 'Bronkhorstspruit, Gauteng',
    client: 'SANRAL',
    scope: [
      'Pavement rehabilitation and overlay',
      'Bridge deck repair and waterproofing',
      'Median barrier installation',
      'Fibre-optic ducting installation',
      'Road marking and signage replacement',
    ],
  },
  {
    id: '9',
    title: 'Waterkloof Residential Estate',
    slug: 'waterkloof-residential-estate',
    description:
      'Luxury residential development comprising 20 free-standing homes with a private road network, underground services, security infrastructure, and landscaped common areas.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    budget: 35000000,
    startDate: '2025-10-01',
    endDate: '2026-12-31',
    challenge:
      'Each home has a unique architectural design requiring individual structural solutions. Managing multiple finishing specifications simultaneously across 20 units demanded rigorous quality control.',
    status: 'in-progress',
    location: 'Waterkloof, Pretoria',
    client: 'Prestige Developments SA',
    scope: [
      'Bulk earthworks and services installation',
      'Reinforced concrete foundations and slabs',
      'Face brick and plaster finishes',
      'Roof tiling and gutter installation',
      'Paved driveways and landscaping',
    ],
  },
  {
    id: '10',
    title: 'Hammanskraal Sewer Reticulation',
    slug: 'hammanskraal-sewer-reticulation',
    description:
      'Installation of 12km of sewer reticulation network including a new pump station and rising main, serving approximately 1,500 previously unserviced households in a rapidly growing peri-urban area.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&q=80',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
    budget: 9200000,
    startDate: '2025-07-01',
    endDate: '2026-03-31',
    challenge:
      'Rocky ground conditions required blasting for pipeline trenches in several sections. Crossing the Apies river required a directional drilling solution to avoid disturbing the sensitive riparian zone.',
    status: 'in-progress',
    location: 'Hammanskraal, Pretoria',
    client: 'City of Tshwane',
    scope: [
      'Pipeline trench excavation and blasting',
      'uPVC pipe laying and jointing',
      'Manhole construction',
      'Pump station construction',
      'River crossing by directional drilling',
    ],
  },
  {
    id: '11',
    title: 'Sandton Concrete Structure',
    slug: 'sandton-concrete-structure',
    description:
      'A 12-storey reinforced concrete office tower with a double basement, post-tensioned floor slabs, and a distinctive architectural facade featuring precast concrete fin elements.',
    category: 'Structural',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80',
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    ],
    budget: 45000000,
    startDate: '2025-11-01',
    endDate: '2027-03-31',
    challenge:
      'Building in the Sandton CBD with zero laydown area required just-in-time delivery and off-site prefabrication. The post-tensioned slab design demanded precise strand placement and tensioning sequencing.',
    status: 'in-progress',
    location: 'Sandton, Johannesburg',
    client: 'Sandton Urban Development Corp',
    scope: [
      'Double basement excavation and shoring',
      'Post-tensioned floor slab construction',
      'Precast concrete facade installation',
      'Elevator core and stairwell construction',
      'Waterproofing and basement finishing',
    ],
  },
  {
    id: '12',
    title: 'Swartkops Earthworks Project',
    slug: 'swartkops-earthworks-project',
    description:
      'Large-scale bulk earthworks for a new industrial park including 450,000m³ of cut and fill, site compaction to 95% MOD AASHTO, and construction of surface water drainage channels.',
    category: 'Civil',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
      'https://images.unsplash.com/photo-1541888946425-d81bb78b4e83?w=800&q=80',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    ],
    budget: 16300000,
    startDate: '2025-04-15',
    endDate: '2025-11-30',
    challenge:
      'The wet season arrived early, turning the site into a quagmire and halting earthmoving operations for weeks. Imported fill material had to be sourced from three different borrow pits to meet specifications.',
    status: 'completed',
    location: 'Swartkops, Pretoria',
    client: 'Industrial Parks Development Authority',
    scope: [
      'Vegetation clearing and topsoil stripping',
      'Bulk cut and fill earthworks',
      'Soil compaction testing',
      'Drainage channel excavation',
      'Site access road construction',
    ],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}
