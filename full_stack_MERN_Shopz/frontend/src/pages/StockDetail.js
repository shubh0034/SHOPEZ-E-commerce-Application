import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../api/axiosConfig';
import { Chart } from 'chart.js/auto';

const StockDetail = () => {
  const { id } = useParams();
  const [stock, setStock] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`/stocks/${id}`)
      .then(res => setStock(res.data))
      .catch(console.error);
  }, [id]);

  const handleTrade = async type => {
    try {
      const endpoint = type === 'BUY' ? '/transactions/buy' : '/transactions/sell';
      await axios.post(endpoint, { stockId: id, quantity });
      setMessage(`Successfully ${type === 'BUY' ? 'bought' : 'sold'} ${quantity} share(s)`);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Trade failed');
    }
  };

  if (!stock) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h2>{stock.name} ({stock.symbol})</h2>
      <p>Current Price: {stock.currentPrice}</p>
      {message && <div className="alert alert-info">{message}</div>}
      <div className="mb-3">
        <label className="form-label">Quantity</label>
        <input type="number" className="form-control" value={quantity} min="1" onChange={e => setQuantity(Number(e.target.value))} />
      </div>
      <button className="btn btn-success me-2" onClick={() => handleTrade('BUY')}>Buy</button>
      <button className="btn btn-danger" onClick={() => handleTrade('SELL')}>Sell</button>
    </div>
  );
};

export default StockDetail;