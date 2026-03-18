import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // Fetch users
  useEffect(() => {
    fetch("http://localhost:8080/users")
        .then(res => res.json())
        .then(data => setUsers(data));
  }, []);

  // Add user
  const addUser = () => {
    fetch("http://localhost:8080/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    })
        .then(res => res.json())
        .then(newUser => {
          setUsers([...users, newUser]);
          setName("");
        });
  };

  return (
      <div style={{ padding: "20px" }}>
        <h2>Users</h2>

        <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
        />
        <button onClick={addUser}>Add User</button>

        <ul>
          {users.map(user => (
              <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      </div>
  );
}

export default App;