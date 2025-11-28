import { useState, useEffect } from 'react'
import axios from 'axios';
import UserCard from './components/UserCard.jsx';

function App() {
  
  const [users, setUsers] = useState([]);
  let backendUrl = "https://randomuser.me/api/?results=10"

  useEffect(() => {
    const users = async () =>{
      try {
      let result = await axios.get(backendUrl);
      console.log(result.data.results);
      setUsers(result.data.results);
    } catch (error) {
      console.error("Error axiosing users:", error);
    }};
    users();
    
  }, []);
  
  return (
    <>
    
    <h1>Users :3</h1>
    
    {users.map((user, index) => (
      <UserCard 
        key={index}
        name={user.name}
        email={user.email}
        picture={user.picture}
      />
    ))}
        
    </>
  )
}

export default App
