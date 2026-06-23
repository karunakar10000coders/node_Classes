import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

const Crud = () => {
  //base url
  const API_URL = "http://localhost:3000/";
  //states
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [isEdit, setIsEdit] = useState(null);
  const [users, setUsers] = useState([]);
  const [viewUser, setViewUser] = useState(null);
  //submit function
  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = { username, password };
    if (!isEdit) {
      const response = await axios.post(API_URL, data);
    } else {
      const response = await axios.put(`${API_URL}${isEdit}`, data);
      setIsEdit(null);
    }
    setUserName("");
    setPassword("");
    getUsers();
  };

  const handleView = async (id) => {
    const response = await axios.get(`${API_URL}${id}`);
    console.log(response);
    setViewUser(response?.data);
  };

  const handleUpdate = async (user) => {
    setIsEdit(user.id);
    setUserName(user.username);
    setPassword(user.password);
  };

  const handleDelete = async (id) => {
    const response = await axios.delete(`${API_URL}${id}`);
  };

  const getUsers = async () => {
    const response = await axios.get(API_URL);
    setUsers(response?.data);
  };

  useEffect(() => {
    getUsers();
  }, [users]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignContent: "center",
        flexDirection: "column",
        margin: "30px",
        padding: "30px",
      }}
    >
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="enter name..."
          onChange={(e) => setUserName(e.target.value)}
          name="username"
          value={username}
        />
        <br />
        <input
          type="password"
          placeholder="enter password..."
          onChange={(e) => setPassword(e.target.value)}
          name="password"
          value={password}
        />
        <br />
        <button type="submit">{isEdit ? "Edit" : "Add"}</button>
      </form>
      <table border="1" cellPadding="12">
        <thead>
          <th>S.No</th>
          <th>Name</th>
          <th>Password</th>
          <th>Actions</th>
        </thead>
        <tbody>
          {users.length > 0 ? (
            <>
              {users.map((user, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{user.username}</td>
                  <td>{user.password}</td>
                  <td>
                    <div>
                      <button onClick={(e) => handleView(user.id)}>View</button>
                      <button onClick={(e) => handleUpdate(user)}>Edit</button>
                      <button onClick={(e) => handleDelete(user.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </>
          ) : (
            <>
              <td colSpan="4">No Data Available</td>
            </>
          )}
        </tbody>
      </table>

      <div>
        {viewUser ? (
          <>
            <h1>{viewUser.username}</h1>
            <h1>{viewUser.password}</h1>
          </>
        ) : (
          <>
            <h1>No user to show</h1>
          </>
        )}
      </div>
    </div>
  );
};

export default Crud;
