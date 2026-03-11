import React, { useState } from 'react';
import axios from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const AddStock = () => {
  const [symbol, setSymbol] = useState('');
  const [name, setName] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const newStock = {
        symbol: symbol.trim().toUpperCase(),
        name: name.trim(),
        currentPrice: parseFloat(currentPrice)
      };
      await axios.post('/stocks', newStock);
      setMessage('Stock added successfully!');
      // redirect back to admin panel after a short delay
      setTimeout(() => navigate('/admin'), 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add stock');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add New Stock</h2>
      {message && <div className="alert alert-info">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Symbol</label>
          <input
            type="text"
            className="form-control"
            value={symbol}
            onChange={e => setSymbol(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Current Price</label>
          <input
            type="number"
            step="0.01"
            className="form-control"
            value={currentPrice}
            onChange={e => setCurrentPrice(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Add Stock</button>
      </form>
    </div>
  );
};

export default AddStock;