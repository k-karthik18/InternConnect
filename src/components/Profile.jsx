import { useState } from 'react'
import Navbar from './Navbar'
import { useAuth } from '../context/AuthContext.jsx'

function Profile() {
  const { user, login } = useAuth()
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    university: user?.university || '',
    degree: user?.degree || '',
    field: user?.field || '',
    skills: Array.isArray(user?.skills) ? user.skills : [],
    avatar: user?.avatar || '', // data URL for preview
    newPassword: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})
  const [skillInput, setSkillInput] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, avatar: 'Please select a valid image file.' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result }))
      setErrors((prev) => ({ ...prev, avatar: null }))
    }
    reader.readAsDataURL(file)
  }

  const removeAvatar = () => {
    setForm((prev) => ({ ...prev, avatar: '' }))
  }

  const addSkill = (value) => {
    const v = value.trim()
    if (!v) return
    if (form.skills.includes(v)) return
    setForm((prev) => ({ ...prev, skills: [...prev.skills, v] }))
    setSkillInput('')
  }

  const removeSkill = (skill) => {
    setForm((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }))
  }

  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addSkill(skillInput)
    } else if (e.key === 'Backspace' && !skillInput) {
      // quick remove last
      setForm((prev) => ({ ...prev, skills: prev.skills.slice(0, -1) }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (form.phone && !/^\+?[0-9\-\s]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number.'
    if (form.newPassword || form.confirmPassword) {
      if (form.newPassword.length < 6) next.newPassword = 'Password should be at least 6 characters.'
      if (form.newPassword !== form.confirmPassword) next.confirmPassword = 'Passwords do not match.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (!validate()) return

    const payload = { ...user, ...form }
    // Do not keep transient fields in stored user
    delete payload.newPassword
    delete payload.confirmPassword

    // For demo only: if newPassword set, store locally
    if (form.newPassword) payload.password = form.newPassword

    login('student', payload)
    alert('Profile updated!')
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden">
      <Navbar />
      <div className="flex items-center justify-center min-h-[80vh] px-4 sm:px-6">
        <div className="w-full max-w-3xl bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-700/50 shadow-2xl">
          <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>
          <form onSubmit={handleSave} className="space-y-8">
            {/* Top: Avatar + Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-[auto,1fr] gap-6 items-start">
              {/* Avatar */}
              <div className="flex flex-col items-center sm:items-start gap-3">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-700 border border-gray-600 flex items-center justify-center">
                    {form.avatar ? (
                      <img src={form.avatar} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-10 h-10 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM4 20a8 8 0 1116 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 border border-gray-600 text-sm">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14m-7-7h14" strokeWidth="2" strokeLinecap="round" /></svg>
                    <span>Upload</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                  </label>
                  {form.avatar && (
                    <button type="button" onClick={removeAvatar} className="text-sm text-red-300 hover:text-red-200">
                      Remove
                    </button>
                  )}
                </div>
                {errors.avatar && <p className="text-xs text-red-400">{errors.avatar}</p>}
              </div>

              {/* Basic fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                  <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                  {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. +1 555 123 4567" className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">University / College</label>
                  <input name="university" value={form.university} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Degree</label>
                  <input name="degree" value={form.degree} onChange={handleChange} placeholder="e.g. B.Tech, BSc, MSc" className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Field of Study</label>
                  <input name="field" value={form.field} onChange={handleChange} placeholder="e.g. Computer Science" className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                </div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Skills</label>
              <div className="flex flex-wrap items-center gap-2 rounded-lg bg-gray-700/40 border border-gray-600 px-3 py-2">
                {form.skills.map((skill) => (
                  <span key={skill} className="inline-flex items-center gap-2 text-sm bg-gray-800 border border-gray-600 px-3 py-1 rounded-full">
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} className="text-gray-400 hover:text-gray-200">
                      ×
                    </button>
                  </span>
                ))}
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  placeholder="Type a skill and press Enter"
                  className="flex-1 min-w-[120px] bg-transparent outline-none text-white py-1 px-1"
                />
              </div>
            </div>

            {/* Password change */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                <input type="password" name="newPassword" value={form.newPassword} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                {errors.newPassword && <p className="text-xs text-red-400 mt-1">{errors.newPassword}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
                <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white" />
                {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword}</p>}
              </div>
              <p className="sm:col-span-2 text-xs text-gray-400">For demo only: password is stored locally until backend integration.</p>
            </div>

            <div className="pt-2">
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3 rounded-lg font-semibold">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Profile
