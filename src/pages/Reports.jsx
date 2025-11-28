import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Papa from 'papaparse';

export default function Reports() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    axios.get('/api/expenses').then(res => setExpenses(res.data));
  }, []);

  const data = expenses.reduce((acc, e) => {
    const found = acc.find(x => x.category === e.category);
    if (found) found.amount += e.amount;
    else acc.push({ category: e.category, amount: e.amount });
    return acc;
  }, []);

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text('Expense Report', 14, 15);
    autoTable(doc, { head: [['Title', 'Amount', 'Category', 'Date']], body: expenses.map(e => [e.title, e.amount, e.category, e.date]) });
    doc.save('expense-report.pdf');
  };

  const exportCSV = () => {
    const csv = Papa.unparse(expenses);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'expenses.csv'; a.click();
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1e' }}>
      <Navbar setUser={() => {}} />
      <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ color: '#667eea', textAlign: 'center' }}>Reports & Analytics</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', margin: '30px 0' }}>
          <button onClick={exportPDF} style={{ padding: '12px 25px', background: '#e74c3c', border: 'none', borderRadius: '10px', color: 'white' }}>Export PDF</button>
          <button onClick={exportCSV} style={{ padding: '12px 25px', background: '#27ae60', border: 'none', borderRadius: '10px', color: 'white' }}>Export CSV</button>
        </div>
        <div style={{ height: '400px', background: '#1e1e2e', borderRadius: '15px', padding: '20px' }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <XAxis dataKey="category" stroke="#667eea" />
              <YAxis stroke="#667eea" />
              <Tooltip contentStyle={{ background: '#16213e', border: 'none' }} />
              <Bar dataKey="amount" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}