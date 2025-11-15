import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import LoanCard from '../components/LoanCard';
import './CustomerDashboard.css';

export default function CustomerDashboard({ user, socket, onLogout }) {
  const [loans, setLoans] = useState([]);
  const [amount, setAmount] = useState('');
  const [loanType, setLoanType] = useState('personal');
  const [income, setIncome] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchLoans();

    socket?.on('loanUpdated', (updatedLoan) => {
      setLoans(prev =>
        prev.map(l => (l._id === updatedLoan._id ? updatedLoan : l))
      );
    });
  }, [socket]);

  const fetchLoans = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/loans', {
        params: { role: 'customer', userId: user.id }
      });

      if (data.success) setLoans(data.loans);
    } catch (err) {
      console.error('Error fetching loans:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post('http://localhost:5000/api/loans', {
        customerId: user.id,
        customerName: user.name,
        amount: parseFloat(amount),
        loanType,
        income: parseFloat(income)
      });

      if (data.success) {
        setLoans([...loans, data.loan]);
        setAmount('');
        setIncome('');
      }
    } catch (err) {
      console.error('Error creating loan:', err);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="customer-dashboard">

      <Navbar user={user} onLogout={handleLogout} />

      <div className="dashboard-container">

        {/* HEADER */}
        <h2 className="title">Customer Dashboard</h2>

        {/* STATS SECTION */}
        <div className="stats-grid">
          <div className="stat-card">
            <p className="label">Total Loans</p>
            <h3 className="value">{loans.length}</h3>
          </div>

          <div className="stat-card green">
            <p className="label">Approved Loans</p>
            <h3 className="value">
              {loans.filter(l => l.status === 'approved').length}
            </h3>
          </div>

          <div className="stat-card yellow">
            <p className="label">Pending Loans</p>
            <h3 className="value">
              {loans.filter(l => l.status === 'pending').length}
            </h3>
          </div>
        </div>

        <div className="content-grid">

          {/* APPLY FORM */}
          <div className="form-card">
            <h3>Apply for Loan</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="number"
                placeholder="Loan Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <select
                value={loanType}
                onChange={(e) => setLoanType(e.target.value)}
              >
                <option value="personal">Personal Loan</option>
                <option value="home">Home Loan</option>
                <option value="auto">Auto Loan</option>
              </select>

              <input
                type="number"
                placeholder="Annual Income"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                required
              />

              <button type="submit" className="submit-btn">
                Submit Application
              </button>

            </form>
          </div>

          {/* LOAN LIST */}
          <div className="loans-section">
            <h3>Your Loans ({loans.length})</h3>

            {loans.length > 0 ? (
              <div className="loans-list">
                {loans.map((loan) => (
                  <LoanCard key={loan._id} loan={loan} />
                ))}
              </div>
            ) : (
              <p className="empty-text">No loans yet. Apply above!</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
