'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function RoomsPage() {
  const [rooms, setRooms] = useState([])

  useEffect(() => {
    const fetchRooms = async () => {
      const { data, error } = await supabase.from('rooms').select('*')
      if (!error) setRooms(data)
    }
    fetchRooms()
  }, [])

  return (
    <main style={{ padding: 40 }}>
      <h2>Available Rooms</h2>

      {rooms.map((room) => (
        <div key={room.id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
          <h3>{room.title}</h3>
          <p>Location: {room.location}</p>
          <p>Rent: ₹{room.rent}</p>
          <p>Type: {room.property_type}</p>
          <p>Tenant: {room.tenant_type}</p>
          <p>Contact: {room.contact_number}</p>
        </div>
      ))}
    </main>
  )
}
