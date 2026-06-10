import { NextRequest, NextResponse } from 'next/server'
import { initialDashboardProjects } from '@/data/dashboardProjects'
import { generateId } from '@/lib/utils'

let projects = [...initialDashboardProjects]

export async function GET() {
  return NextResponse.json(projects)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const newProject = {
    id: generateId(),
    ...body,
  }
  projects.unshift(newProject)
  return NextResponse.json(projects)
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  projects = projects.map((p) =>
    p.id === body.id ? { ...p, ...body } : p
  )
  return NextResponse.json(projects)
}
