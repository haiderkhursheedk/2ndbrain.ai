"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, CheckCircle2, Circle, Lightbulb, FileText, Archive } from "lucide-react"
import { createClient } from "@/lib/supabase"
import { useAuth } from "@/hooks/use-auth"

interface Task {
  id: string
  title: string
  completed: boolean
  priority: "low" | "medium" | "high"
  due_date?: string
  created_at: string
}

interface Note {
  id: string
  title: string
  content: string
  type: "idea" | "document" | "pitch"
  created_at: string
}

export default function BrainSection() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [newTask, setNewTask] = useState("")
  const [newNote, setNewNote] = useState({ title: "", content: "", type: "idea" as const })
  const { user } = useAuth()
  const supabase = createClient()

  useEffect(() => {
    if (user) {
      loadTasks()
      loadNotes()
    }
  }, [user])

  const loadTasks = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false })

    if (data) setTasks(data)
  }

  const loadNotes = async () => {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", user?.id)
      .order("created_at", { ascending: false })

    if (data) setNotes(data)
  }

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTask.trim()) return

    const { data, error } = await supabase
      .from("tasks")
      .insert([
        {
          title: newTask,
          user_id: user?.id,
          completed: false,
          priority: "medium",
        },
      ])
      .select()

    if (data) {
      setTasks([data[0], ...tasks])
      setNewTask("")
    }
  }

  const toggleTask = async (taskId: string, completed: boolean) => {
    const { error } = await supabase.from("tasks").update({ completed }).eq("id", taskId)

    if (!error) {
      setTasks(tasks.map((task) => (task.id === taskId ? { ...task, completed } : task)))
    }
  }

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newNote.title.trim()) return

    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          ...newNote,
          user_id: user?.id,
        },
      ])
      .select()

    if (data) {
      setNotes([data[0], ...notes])
      setNewNote({ title: "", content: "", type: "idea" })
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "idea":
        return Lightbulb
      case "document":
        return FileText
      case "pitch":
        return Archive
      default:
        return FileText
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Brain</h2>
          <p className="text-gray-600">Manage tasks, capture ideas, and organize your startup knowledge</p>
        </div>
      </div>

      <Tabs defaultValue="tasks" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="sprint">Sprint</TabsTrigger>
        </TabsList>

        <TabsContent value="tasks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Task Manager</span>
                <Badge variant="outline">{tasks.filter((t) => !t.completed).length} active</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={addTask} className="flex space-x-2 mb-4">
                <input
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Add a new task..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                </Button>
              </form>

              <div className="space-y-2">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg border ${
                      task.completed ? "bg-gray-50 opacity-60" : "bg-white"
                    }`}
                  >
                    <button onClick={() => toggleTask(task.id, !task.completed)} className="flex-shrink-0">
                      {task.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400 hover:text-blue-600" />
                      )}
                    </button>
                    <div className="flex-1">
                      <p className={`${task.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                        {task.title}
                      </p>
                    </div>
                    <Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge>
                  </div>
                ))}

                {tasks.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No tasks yet. Add one above to get started!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notes & Ideas</CardTitle>
              <CardDescription>Capture your thoughts, ideas, and important documents</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={addNote} className="space-y-4 mb-6">
                <div className="flex space-x-2">
                  <input
                    value={newNote.title}
                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    placeholder="Note title..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={newNote.type}
                    onChange={(e) => setNewNote({ ...newNote, type: e.target.value as any })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="idea">Idea</option>
                    <option value="document">Document</option>
                    <option value="pitch">Pitch</option>
                  </select>
                </div>
                <textarea
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  placeholder="Write your note content here..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button type="submit" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Note
                </Button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {notes.map((note) => {
                  const IconComponent = getTypeIcon(note.type)
                  return (
                    <Card key={note.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-sm font-medium flex items-center space-x-2">
                            <IconComponent className="h-4 w-4" />
                            <span>{note.title}</span>
                          </CardTitle>
                          <Badge variant="outline" className="text-xs">
                            {note.type}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-gray-600 line-clamp-3">{note.content}</p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(note.created_at).toLocaleDateString()}</p>
                      </CardContent>
                    </Card>
                  )
                })}

                {notes.length === 0 && (
                  <div className="col-span-2 text-center py-8 text-gray-500">
                    <Lightbulb className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No notes yet. Start capturing your ideas!</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sprint" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Sprint</CardTitle>
              <CardDescription>Focus on what matters most this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-medium text-blue-900 mb-2">This Week's Goal</h3>
                  <p className="text-blue-700 text-sm">Complete MVP development and gather initial user feedback</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">To Do</h4>
                    <div className="space-y-2">
                      {tasks
                        .filter((t) => !t.completed)
                        .slice(0, 3)
                        .map((task) => (
                          <div key={task.id} className="bg-gray-50 p-2 rounded text-sm">
                            {task.title}
                          </div>
                        ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">In Progress</h4>
                    <div className="bg-yellow-50 p-2 rounded text-sm">User interface design</div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Done</h4>
                    <div className="space-y-2">
                      {tasks
                        .filter((t) => t.completed)
                        .slice(0, 2)
                        .map((task) => (
                          <div key={task.id} className="bg-green-50 p-2 rounded text-sm">
                            {task.title}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
