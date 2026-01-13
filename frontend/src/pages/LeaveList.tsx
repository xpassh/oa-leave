import React, { useEffect, useState } from 'react'
import { List, Card } from 'antd'
import api from '../api'
import { Link } from 'react-router-dom'

export default function LeaveList(){
  const [data, setData] = useState<any[]>([])

  useEffect(()=>{
    api.get('/leaves').then(res => setData(res.data)).catch(()=>{})
  },[])

  return (
    <List grid={{ gutter: 16, column: 1 }} dataSource={data} renderItem={(item:any)=>(
      <List.Item>
        <Card title={`#${item.id} - ${item.status}`}>
          <p>Requester: {item.requester?.username}</p>
          <p>{item.startDate} -> {item.endDate}</p>
          <Link to={`/leaves/${item.id}`}>Details</Link>
        </Card>
      </List.Item>
    )} />
  )
}
