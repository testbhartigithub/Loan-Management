import './LoanCard.css';

export default function LoanCard({ loan, isClickable, onClick, isSelected }) {
  return (
    <div 
      className={`loan-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      style={{ cursor: isClickable ? 'pointer' : 'default' }}
    >
      <div className="card-header">
        <h4>{loan.customerName}</h4>
        <span className={`status-badge ${loan.status}`}>{loan.status}</span>
      </div>

      <div className="card-body">
        <p><strong>Amount:</strong> ${loan.amount.toLocaleString()}</p>
        <p><strong>Type:</strong> {loan.loanType}</p>
        <p><strong>Income:</strong> ${loan.income.toLocaleString()}</p>

        
        {loan.notes && (
          <p>
            <strong>Reason:</strong> {loan.notes}
          </p>
        )}
      </div>
    </div>
  );
}
