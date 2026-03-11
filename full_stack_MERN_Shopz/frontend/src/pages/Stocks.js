import React, { useEffect, useState } from 'react';
import axios from '../api/axiosConfig';
import { Link } from 'react-router-dom';

const Stocks = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios.get('/stocks').then(res => setStocks(res.data)).catch(console.error);
  }, []);


  return (
    <div className="container mt-4">
      <h2>Stocks</h2>
      <Link to="/admin/add-stock" className="btn btn-primary mb-3">
        Add Stock
      </Link>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Name</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(s => (
            <tr key={s._id}>
              <td>{s.symbol}</td>
              <td>{s.name}</td>
              <td>{s.currentPrice}</td>
              <td><Link to={`/stocks/${s._id}`} className="btn btn-sm btn-primary">View</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Stocks;