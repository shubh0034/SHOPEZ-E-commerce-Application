import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios.get('/stocks')
      .then(res => setStocks(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Admin Panel</h2>
      <p>Manage stocks, users, and transactions.</p>
      <Link to="/admin/add-stock" className="btn btn-primary mb-3">
        Add Stock
      </Link>
      <ul>
        {stocks.map(s => <li key={s._id}>{s.symbol} - {s.name}</li>)}
      </ul>
    </div>
  );
};

export default AdminDashboard;