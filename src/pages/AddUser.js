import React, { useState } from "react";
import API from "../api/axios";

function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/users", { name, email })
      .then(res => {
        alert("User created ✅");
        setName("");
        setEmail("");
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />
        <br/><br/>

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />
        <br/><br/>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;