import React from 'react'
import { Form, DatePicker, Input, Button, message } from 'antd'
import api from '../api'

export default function LeaveForm(){
  const [form] = Form.useForm()

  const onFinish = async (vals:any) => {
    try{
      const payload = {
        startDate: vals.range[0].format('YYYY-MM-DD'),
        endDate: vals.range[1].format('YYYY-MM-DD'),
        reason: vals.reason
      }
      await api.post('/leaves', payload)
      message.success('Leave requested')
    }catch(err){
      message.error('Failed')
    }
  }

  return (
    <Form form={form} onFinish={onFinish} style={{ maxWidth: 600 }}>
      <Form.Item name="range" rules={[{ required: true }]}>
        <DatePicker.RangePicker />
      </Form.Item>
      <Form.Item name="reason">
        <Input.TextArea rows={4} placeholder="Reason" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit">Request Leave</Button>
      </Form.Item>
    </Form>
  )
}
