import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { tables } from '../data/menuData';
import './TableSelection.css';

const TableSelection = () => {
  const navigate = useNavigate();
  const { setSelectedTable, orders } = useApp();
  const [selectedTableNum, setSelectedTableNum] = useState(null);

  const getTableStatus = (tableNum) => {
    const hasActiveOrder = orders.some(
      order => order.tableNumber === tableNum && order.status === 'placed'
    );
    return hasActiveOrder ? 'occupied' : 'available';
  };

  const handleTableSelect = (tableNum) => {
    setSelectedTableNum(tableNum);
  };

  const handleContinue = () => {
    if (selectedTableNum) {
      setSelectedTable(selectedTableNum);
      navigate('/menu');
    }
  };

  return (
    <div className="table-selection-container">
      <div className="page-header">
        <button className="back-button" onClick={() => navigate('/dashboard')}>
          ← Back
        </button>
        <h1>Select Table</h1>
      </div>

      <div className="table-grid">
        {tables.map((table) => {
          const status = getTableStatus(table.number);
          const isSelected = selectedTableNum === table.number;
          
          return (
            <div
              key={table.number}
              className={`table-card ${status} ${isSelected ? 'selected' : ''}`}
              onClick={() => status === 'available' && handleTableSelect(table.number)}
            >
              <div className="table-icon">🪑</div>
              <div className="table-number">Table {table.number}</div>
              <div className={`table-status-badge ${status}`}>
                {status === 'available' ? '✓ Available' : '✗ Occupied'}
              </div>
            </div>
          );
        })}
      </div>

      {selectedTableNum && (
        <div className="selection-footer">
          <div className="selected-info">
            Selected: Table {selectedTableNum}
          </div>
          <button className="continue-button" onClick={handleContinue}>
            Continue to Menu →
          </button>
        </div>
      )}
    </div>
  );
};

export default TableSelection;
