import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [data, setData] = useState(null);

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', { username, password });
      if (response.data.success) {
        setIsLoggedIn(true);
        fetchData();
      }
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  const fetchData = async () => {
    const response = await axios.get('http://localhost:5000/api/admin/data');
    setData(response.data);
  };

  const exportData = async () => {
    const response = await axios.get('http://localhost:5000/api/admin/export');
    const blob = new Blob([response.data.csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'User_Data.csv';
    a.click();
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto p-6 max-w-md">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
          <input 
            type="text" 
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />
          <input 
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          />
          <button 
            onClick={handleLogin}
            className="w-full bg-primary text-white p-3 rounded-lg hover:bg-blue-900 transition"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
      
      {data && (
        <>
          <button 
            onClick={exportData}
            className="mb-6 bg-success text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
          >
            Download CSV Report
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4">Predicted Field Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={Object.entries(data.analytics.fields).map(([name, value]) => ({name, value}))} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                    {Object.keys(data.analytics.fields).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4">User Experience Level</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={Object.entries(data.analytics.levels).map(([name, value]) => ({name, value}))} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                    {Object.keys(data.analytics.levels).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg overflow-x-auto">
            <h3 className="text-xl font-bold mb-4">User Data</h3>
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 text-left">ID</th>
                  <th className="p-2 text-left">Name</th>
                  <th className="p-2 text-left">Email</th>
                  <th className="p-2 text-left">Score</th>
                  <th className="p-2 text-left">Field</th>
                  <th className="p-2 text-left">Level</th>
                </tr>
              </thead>
              <tbody>
                {data.users.map((user) => (
                  <tr key={user.ID} className="border-b hover:bg-gray-50">
                    <td className="p-2">{user.ID}</td>
                    <td className="p-2">{user.Name}</td>
                    <td className="p-2">{user.Email_ID}</td>
                    <td className="p-2">{user.resume_score}</td>
                    <td className="p-2">{user.Predicted_Field}</td>
                    <td className="p-2">{user.User_level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminPage;
