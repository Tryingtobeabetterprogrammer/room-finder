'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AddRoom() {
  const [form, setForm] = useState({
    title: '',
    location: '',
    rent: '',
    property_type: '',
    tenant_type: '',
    contact_number: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      alert('Please login first')
      return
    }

    const { error } = await supabase.from('rooms').insert({
      owner_id: user.id,
      ...form,
      rent: Number(form.rent),
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Room added successfully ✅')
    }
  }

  return (
    <main style={{ padding: 40 }}>
      <h2>Add Room</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} /><br /><br />
        <input name="location" placeholder="Location" onChange={handleChange} /><br /><br />
        <input name="rent" placeholder="Rent" type="number" onChange={handleChange} /><br /><br />
        <input name="property_type" placeholder="Property Type" onChange={handleChange} /><br /><br />
        <input name="tenant_type" placeholder="Tenant Preference" onChange={handleChange} /><br /><br />
        <input name="contact_number" placeholder="Contact Number" onChange={handleChange} /><br /><br />

        <button type="submit">Add Room</button>
      </form>
    </main>
  )
}
