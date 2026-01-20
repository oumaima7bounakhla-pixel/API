import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch users');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="loading">Fetching amazing users...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="user-grid">
      {listOfUser.map(user => (
        <div key={user.id} className="user-card">
          <div className="user-info">
            <div className="username">@{user.username}</div>
            <h2>{user.name}</h2>
            <p>📧 {user.email}</p>
            <p>📍 {user.address.city}, {user.address.street}</p>
            <p>🏢 {user.company.name}</p>
            <p>🌐 {user.website}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
