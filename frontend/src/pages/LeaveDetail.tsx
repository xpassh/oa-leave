import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { Card } from 'antd'

export default function LeaveDetail(){
  const { id } = useParams()
  const [item, setItem] = useState<any>(null)

  useEffect(()=>{
    api.get(`/leaves/${id}`).then(res => setItem(res.data)).catch(()=>{})
  },[id])

  if(!item) return <div>Loading...</div>

  return (
    <Card title={`Leave #${item.id}`} style={{ maxWidth: 800 }}>
      <p>Requester: {item.requester?.username}</p>
      <p>{item.startDate} - {item.endDate}</p>
      <p>Status: {item.status}</p>
      <p>Reason: {item.reason}</p>
    </Card>
  )
}
