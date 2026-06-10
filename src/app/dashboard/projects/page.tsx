'use client'

import { useState, useEffect } from 'react'
import { Plus, CheckCircle, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/modal'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { formatDate, formatCurrency } from '@/lib/utils'
import { DashboardProject } from '@/lib/types'

export default function DashboardProjectsPage() {
  const [projects, setProjects] = useState<DashboardProject[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState({
    name: '',
    description: '',
    location: '',
    image: '',
    startDate: '',
    budget: '',
    client: '',
  })

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then(setProjects)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        budget: form.budget ? Number(form.budget) : undefined,
        status: 'active',
      }),
    })
    const updated = await res.json()
    setProjects(updated)
    setIsOpen(false)
    setForm({ name: '', description: '', location: '', image: '', startDate: '', budget: '', client: '' })
  }

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'completed' : 'active'
    const res = await fetch('/api/projects', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id,
        status: newStatus,
        ...(newStatus === 'completed' ? { endDate: new Date().toISOString().split('T')[0] } : {}),
      }),
    })
    const updated = await res.json()
    setProjects(updated)
  }

  const activeProjects = projects.filter((p) => p.status === 'active')
  const completedProjects = projects.filter((p) => p.status === 'completed')

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900">Projects</h1>
            <p className="mt-1 text-sm text-neutral-500">
              Manage your construction projects
            </p>
          </div>
          <Button onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            New Project
          </Button>
        </div>
        <div className="mt-4 flex gap-4">
          <div className="rounded-lg bg-neutral-100 px-4 py-2">
            <p className="text-xs text-neutral-500">Active</p>
            <p className="text-xl font-bold text-neutral-900">{activeProjects.length}</p>
          </div>
          <div className="rounded-lg bg-neutral-100 px-4 py-2">
            <p className="text-xs text-neutral-500">Completed</p>
            <p className="text-xl font-bold text-neutral-900">{completedProjects.length}</p>
          </div>
        </div>
      </div>

      {activeProjects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">
            Active Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeProjects.map((project) => (
              <Card key={project.id} hover>
                <div className="aspect-[16/9] overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80'
                    }}
                  />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-neutral-900">{project.name}</h3>
                  <Badge variant="info">Active</Badge>
                </div>
                <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {formatDate(project.startDate)}
                  </span>
                </div>
                {project.budget && (
                  <p className="text-sm font-semibold text-secondary-500 mb-3">
                    {formatCurrency(project.budget)}
                  </p>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={() => handleToggleStatus(project.id, project.status)}
                >
                  <CheckCircle size={14} className="mr-1" />
                  Mark Complete
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {completedProjects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-4">
            Completed Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {completedProjects.map((project) => (
              <Card key={project.id}>
                <div className="aspect-[16/9] overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80'
                    }}
                  />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-neutral-900">{project.name}</h3>
                  <Badge variant="success">Completed</Badge>
                </div>
                <p className="text-sm text-neutral-600 mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {project.location}
                  </span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-full"
                  onClick={() => handleToggleStatus(project.id, project.status)}
                >
                  Reactivate
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {projects.length === 0 && (
        <div className="text-center py-16">
          <FolderKanbanIcon className="mx-auto h-12 w-12 text-neutral-300" />
          <h3 className="mt-4 text-lg font-semibold text-neutral-900">No projects yet</h3>
          <p className="mt-2 text-sm text-neutral-500">Get started by adding your first project.</p>
          <Button className="mt-4" onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-2" />
            Add Project
          </Button>
        </div>
      )}

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Project"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="pName"
            label="Project Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Textarea
            id="pDescription"
            label="Description"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="pLocation"
              label="Location"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
            <Input
              id="pClient"
              label="Client"
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="pStartDate"
              label="Start Date"
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
            <Input
              id="pBudget"
              label="Budget (ZAR)"
              type="number"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: e.target.value })}
            />
          </div>
          <Input
            id="pImage"
            label="Image URL"
            placeholder="https://images.unsplash.com/..."
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add Project</Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

function FolderKanbanIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z"
      />
    </svg>
  )
}
