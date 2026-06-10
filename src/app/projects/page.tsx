import type { Metadata } from 'next'
import { ProjectsContent } from './projects-content'

export const metadata: Metadata = {
  title: 'Project Gallery',
  description:
    'Browse through our portfolio of completed construction projects showcasing our expertise in structural, civil, and infrastructure development.',
}

export default function ProjectsPage() {
  return <ProjectsContent />
}
