import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState({ holdings: [], balance: 0 });

  useEffect(() => {
    axios.get('/portfolio').then(res => setPortfolio(res.data)).catch(console.error);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Your Portfolio</h2>
      <p>Balance: {portfolio.balance}</p>
      <table className="table">
        <thead>
          <tr>
            <th>Stock</th>
            <th>Quantity</th>
            <th>Avg Price</th>
          </tr>
        </thead>
        <tbody>
          {portfolio.holdings.map(h => (
            <tr key={h.stock._id}>
              <td>{h.stock.symbol}</td>
              <td>{h.quantity}</td>
              <td>{h.avgPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Portfolio;