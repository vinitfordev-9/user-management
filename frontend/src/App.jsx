import { useState, useEffect } from "react";
import "./index.css";
function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");

  async function getUsers() {
    try {
      const response = await fetch("http://localhost:3000/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getUsers();
  }, []);
  async function submitUser(event) {
    event.preventDefault();
    try {
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          age,
          city,
        }),
      });
      await getUsers();
      setName("");
      setAge("");
      setCity("");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <h1>User Management</h1>
      <h2>Creating a User</h2>
      <div className="createuser">
        <form onSubmit={submitUser}>
          <input
            type="text"
            placeholder="Enter you Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter your Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" className="btn-submit">
            Register User
          </button>
        </form>
      </div>

      <h2>Users List</h2>

      {users.map((user) => (
        <div key={user._id}>
          <h2>Name:{user.name}</h2>
          <p>Age:{user.age}</p>
          <p>City:{user.city}</p>
        </div>
      ))}
    </>
  );
}

export default App;
