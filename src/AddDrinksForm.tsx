import React, { useState } from 'react';

interface AddDrinkFormProps {
  token: string;
  onSuccess?: () => void;
}

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/drinks';

const defaultDrink = { name: '', type: 'Beer', alcoholContent: '' };

const AlcoholTypeNames = [
  'Beer',
  'Wine',
  'Vodka',
  'Gin',
  'Whiskey',
  'Rum',
  'Tequila',
  'Brandy',
  'Other',
];

export default function AddDrinksForm({ token, onSuccess }: AddDrinkFormProps) {
  const [drinks, setDrinks] = useState([{ ...defaultDrink }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (idx: number, field: string, value: string) => {
    setDrinks(drinks => drinks.map((d, i) => i === idx ? { ...d, [field]: value } : d));
  };

  const addRow = () => setDrinks([...drinks, { ...defaultDrink }]);
  const removeRow = (idx: number) => setDrinks(drinks => drinks.length > 1 ? drinks.filter((_, i) => i !== idx) : drinks);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      const payload = drinks.map(d => ({
        name: d.name,
        type: d.type,
        alcoholContent: parseFloat(d.alcoholContent)
      }));
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload.length === 1 ? payload[0] : payload)
      });
      if (!res.ok) throw new Error('Failed to add drinks');
      setSuccess(true);
      setDrinks([{ ...defaultDrink }]);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-drinks-form" onSubmit={handleSubmit} style={{ background: '#fff', borderRadius: 12, padding: 24, margin: '24px auto', maxWidth: 500, boxShadow: '0 2px 12px #b3b3e633' }}>
      <h2>Add Drinks</h2>
      {drinks.map((drink, idx) => (
        <div key={idx} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
          <input required placeholder="Name" value={drink.name} onChange={e => handleChange(idx, 'name', e.target.value)} style={{ flex: 2, padding: 6 }} />
          <select value={drink.type} onChange={e => handleChange(idx, 'type', e.target.value)} style={{ flex: 1, padding: 6 }}>
            {AlcoholTypeNames.map(type => <option key={type} value={type}>{type}</option>)}
          </select>
          <input required type="number" min="0" max="100" step="0.1" placeholder="Alcohol %" value={drink.alcoholContent} onChange={e => handleChange(idx, 'alcoholContent', e.target.value)} style={{ flex: 1, padding: 6 }} />
          <button type="button" onClick={() => removeRow(idx)} disabled={drinks.length === 1} style={{ fontWeight: 'bold', color: '#d32f2f', background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>×</button>
        </div>
      ))}
      <button type="button" onClick={addRow} style={{ marginBottom: 12, fontWeight: 'bold', background: '#eaf4ff', border: '1px solid #007bff', color: '#007bff', borderRadius: 6, padding: '4px 16px', cursor: 'pointer' }}>+ Add Row</button>
      <br />
      <button type="submit" disabled={loading} style={{ fontWeight: 'bold', background: 'linear-gradient(90deg, #3949ab 0%, #1976d2 100%)', color: '#fff', border: 'none', borderRadius: 7, padding: '10px 24px', fontSize: '1.08rem', cursor: 'pointer' }}>Submit</button>
      {error && <div style={{ color: '#d32f2f', marginTop: 8 }}>{error}</div>}
      {success && <div style={{ color: '#388e3c', marginTop: 8 }}>Drinks added successfully!</div>}
    </form>
  );
}
