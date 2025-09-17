import { Avatar, Card } from 'antd'
import React from 'react'
type Prop = {
    loading: boolean
}
export const Loader = ({loading} : Prop) => {
  return (
    <div>
          <Card loading={loading}  style={{ width: 500 }}>
        <Card.Meta
          avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />}
          title="Card title"
          description={
            <>
              <p>This is the description</p>
              <p>This is the description</p>
              <p>This is the description</p>
            </>
          }
        />
      </Card>
       <Card loading={loading}  style={{ width: 500 }}>
        <Card.Meta
          avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />}
          title="Card title"
          description={
            <>
              <p>This is the description</p>
              <p>This is the description</p>
              <p>This is the description</p>
            </>
          }
        />
      </Card>
       <Card loading={loading}  style={{ width: 500}}>
        <Card.Meta
          avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=2" />}
          title="Card title"
          description={
            <>
              <p>This is the description</p>
              <p>This is the description</p>
              <p>This is the description</p>
            </>
          }
        />
      </Card>
        </div>
  )
}