import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./OfficerDashboard.css";
import Navbar from "../components/Navbar";
import LoanCard from "../components/LoanCard";

export default function OfficerDashboard({ user, socket, onLogout }) {
  const [loans, setLoans] = useState([]);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchLoans();
    socket?.on("loanCreated", (newLoan) => {
      setLoans((prev) => [newLoan, ...prev]);
    });

    socket?.on("loanUpdated", (updatedLoan) => {
      setLoans((prev) =>
        prev.map((l) => (l._id === updatedLoan._id ? updatedLoan : l))
      );
    });
  }, [socket]);

  const fetchLoans = async () => {
    try {
      const { data } = await axios.get("http://localhost:5000/api/loans", {
        params: { role: "officer" },
      });
      if (data.success) setLoans(data.loans);
    } catch (err) {
      console.error("Error fetching loans:", err);
    }
  };

  const handleApprove = async (loanId) => {
    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/loans/${loanId}`,
        { status: "approved", notes }
      );
      if (data.success) {
        setLoans((prev) => prev.map((l) => (l._id === loanId ? data.loan : l)));
        setSelectedLoan(null);
        setNotes("");
      }
    } catch (err) {
      console.error("Error approving loan:", err);
    }
  };

  const handleReject = async (loanId) => {
    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/loans/${loanId}`,
        { status: "rejected", notes }
      );
      if (data.success) {
        setLoans((prev) => prev.map((l) => (l._id === loanId ? data.loan : l)));
        setSelectedLoan(null);
        setNotes("");
      }
    } catch (err) {
      console.error("Error rejecting loan:", err);
    }
  };

  const pendingLoans = loans.filter((l) => l.status === "pending");

  return (
    <div className="officer-dashboard">
      <Navbar user={user} onLogout={onLogout} />

      <main className="dashboard-main">
        <h1 className="main-title">Officer Dashboard</h1>

        {/* ---------- STATS CARDS (same UI as TypeScript version) ---------- */}
        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Total Applications</p>
            <p className="stat-value">{loans.length}</p>
          </div>

          <div className="stat-card">
            <p className="stat-label">Pending Review</p>
            <p className="stat-value pending">
              {loans.filter((l) => l.status === "pending").length}
            </p>
          </div>

          <div className="stat-card">
            <p className="stat-label">Approved</p>
            <p className="stat-value approved">
              {loans.filter((l) => l.status === "approved").length}
            </p>
          </div>

          <div className="stat-card">
            <p className="stat-label">Rejected</p>
            <p className="stat-value rejected">
              {loans.filter((l) => l.status === "rejected").length}
            </p>
          </div>
        </div>

        {/* ---------------- Pending Loan Review List ---------------- */}
        <div className="review-layout">
          <div className="loans-panel">
            <h2 className="panel-title">
              Pending Loan Reviews ({pendingLoans.length})
            </h2>

            {pendingLoans.length > 0 ? (
              <div className="loan-list">
                {pendingLoans.map((loan) => (
                  <LoanCard
                    key={loan._id}
                    loan={loan}
                    isClickable={true}
                    onClick={() => setSelectedLoan(loan)}
                    isSelected={selectedLoan?._id === loan._id}
                  />
                ))}
              </div>
            ) : (
              <p className="empty-text">No pending loans.</p>
            )}
          </div>

          {/* ---------------- Active Review Panel ---------------- */}
          {selectedLoan && (
            <div className="review-panel">
              <h2 className="panel-title">Review Loan Application</h2>

              <div className="review-info">
                <p><strong>Customer:</strong> {selectedLoan.customerName}</p>
                <p><strong>Amount:</strong> ${selectedLoan.amount}</p>
                <p><strong>Type:</strong> {selectedLoan.loanType}</p>
                <p><strong>Income:</strong> ${selectedLoan.income}</p>
                <p>
                  <strong>Debt-to-Income Ratio:</strong>{" "}
                  {((selectedLoan.amount / selectedLoan.income) * 100).toFixed(2)}%
                </p>
              </div>

              <textarea
                className="notes-box"
                placeholder="Add notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />

              <div className="action-buttons">
                <button
                  className="approve-btn"
                  onClick={() => handleApprove(selectedLoan._id)}
                >
                  Approve
                </button>
                <button
                  className="reject-btn"
                  onClick={() => handleReject(selectedLoan._id)}
                >
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
