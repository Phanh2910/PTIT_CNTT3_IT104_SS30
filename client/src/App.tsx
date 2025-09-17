// import React, { useEffect, useState } from 'react'
// import { apiGetAlluser } from './apis'
// import axios from 'axios'
// import Loading from '../components/loading'

// interface User {
//   id: number
//   name: string
//   email: string
//   age: number
// }
// export default function App() {
//   const [user, setUser] = useState<User[]>([])
//   const [search, setSearch] = useState('')
//   async function getAllUser() {
//     const res = await axios.get(apiGetAlluser);
//     setUser([...res.data])
//   }
//   useEffect(() => {
//     getAllUser()
//   }, [])
//   const searchByName = async () => {
//     const res = await axios.get(`http://localhost:8080/user?name_like=${search}`)
//     console.log("res", res.data);
//     setUser([...res.data])
//   }
//   const sortByName = async () => {
//     const response = await axios.get("http://localhost:8080/user?_sort=name&_order=asc")
//     setUser([...response.data])
//   }
//   const [loading, setLoading] = useState(false)
//   useEffect(() => {
//     setLoading(true)
//     getAllUser()
//     setLoading(false)
//   }, [])
//   return (
//     <div>
//       <h1>API</h1>
//       <h2>List User</h2>
//       {}
//       <input onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)} type="text" placeholder='Tìm kiếm'/>
//       <button onClick={searchByName}>Search</button>
//       <button onClick={sortByName}>sap xep</button>
//       <ul>
//         {user.map((user: User, index: number) => (
//           <li key={index}>
//             {user.name}
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

import React from 'react'
import { TodoList } from './components/ToDoList'

export default function App() {
  return (
    <div>
      <TodoList />
    </div>
  )
}

