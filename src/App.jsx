import { useState, useEffect } from 'react'
function App() {
  let backendUrl = "https://randomuser.me/api/?results=10"
  const [users, setUsers] = useState([]);
  useEffect(async() => {
    try {
      let result = await axios.get(backendUrl);
      setUsers(users.data.results);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  },
  []);
  
  

  return (
    <>
    
    <h1>Users :3</h1>

    </>
  )
}

export default App
