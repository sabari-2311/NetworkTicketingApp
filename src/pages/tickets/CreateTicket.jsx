import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"

const categoriesList = [
  { categoryId: 1, categoryName: "Connectivity" },
  { categoryId: 2, categoryName: "Speed Issue" },
  { categoryId: 3, categoryName: "Wi-Fi Coverage" },
  { categoryId: 4, categoryName: "Hardware Problem" },
  { categoryId: 5, categoryName: "Login / Authentication Issue" },
  { categoryId: 6, categoryName: "Billing / Subscription" },
  { categoryId: 7, categoryName: "Security Incident" },
  { categoryId: 8, categoryName: "Outage / Maintenance" },
  { categoryId: 9, categoryName: "Installation / Setup" },
  { categoryId: 10, categoryName: "Other Technical Issue" }
]

export default function CreateTicket() {
  const [form, setForm] = useState({
    issueDescription: "",
    severity: "LOW",
    priority: "LOW",
    issueCategoryId: ""
  })
  const navigate = useNavigate()

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.issueCategoryId) {
      alert("Please select an issue category")
      return
    }
    try {
      await api.post("/tickets", form)
      alert("Ticket created successfully, redirecting to dashboard")
      navigate("/dashboard")
    } catch (err) {
      alert("Failed to create ticket")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 animate-gradient-x">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Create New Ticket</h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-indigo-200 transition-all duration-300 transform hover:scale-[1.01]">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 min-h-[120px] bg-gray-50"
                  name="issueDescription"
                  value={form.issueDescription}
                  onChange={handleChange}
                  placeholder="Describe your issue in detail..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Severity
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    name="severity"
                    value={form.severity}
                    onChange={handleChange}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Priority
                  </label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                  </select>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>
                <select
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                  name="issueCategoryId"
                  value={form.issueCategoryId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  {categoriesList.map((cat) => (
                    <option key={cat.categoryId} value={cat.categoryId}>
                      {cat.categoryName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 focus:ring-2 focus:ring-gray-300 transform transition-all duration-300 hover:-translate-y-1"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform transition-all duration-300 hover:-translate-y-1 hover:from-indigo-700 hover:to-purple-700 animate-pulse-slow"
                >
                  Create Ticket
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
