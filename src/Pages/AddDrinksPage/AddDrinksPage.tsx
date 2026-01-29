
import React, { useState } from 'react';
import type { AlcoholType } from '../../types';
import styles from './AddDrinksPage.module.scss';
import type { DrinkInput } from '../../models/DrinkInput';

interface AddDrinkFormProps {
  token: string;
  onSuccess?: () => void;
  AlcoholTypeNames: AlcoholType[];
}

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/drinks';
const defaultDrink: DrinkInput = { name: '', type: 'Beer', alcoholContent: '' };

export default function AddDrinksPage({ token, onSuccess, AlcoholTypeNames }: AddDrinkFormProps) {
  const [drinks, setDrinks] = useState<DrinkInput[]>([{ ...defaultDrink }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (idx: number, field: string, value: string) => {
    setDrinks(drinks => drinks.map((d, i) => (i === idx ? { ...d, [field]: value } : d)));
  };

  // Render extra fields based on type
  const renderTypeFields = (drink: DrinkInput, idx: number) => {
    switch (drink.type) {
      case 'Beer':
        return <>
          <input
            placeholder="IBU (optional)"
            value={drink.ibu || ''}
            onChange={e => handleChange(idx, 'ibu', e.target.value)}
            className={styles.input}
          />
          <input
            placeholder="Brewery (optional)"
            value={drink.brewery || ''}
            onChange={e => handleChange(idx, 'brewery', e.target.value)}
            className={styles.input}
          />
        </>;
      case 'Wine':
        return <>
          <input
            placeholder="Grape (optional)"
            value={drink.grape || ''}
            onChange={e => handleChange(idx, 'grape', e.target.value)}
            className={styles.input}
          />
          <input
            placeholder="Region (optional)"
            value={drink.region || ''}
            onChange={e => handleChange(idx, 'region', e.target.value)}
            className={styles.input}
          />
          <input
            placeholder="Year (optional)"
            value={drink.year || ''}
            onChange={e => handleChange(idx, 'year', e.target.value)}
            className={styles.input}
          />
        </>;
      case 'Vodka':
        return <>
          <input
            placeholder="Origin (optional)"
            value={drink.origin || ''}
            onChange={e => handleChange(idx, 'origin', e.target.value)}
            className={styles.input}
          />
          <input
            placeholder="Distillation Count (optional)"
            value={drink.distillationCount || ''}
            onChange={e => handleChange(idx, 'distillationCount', e.target.value)}
            className={styles.input}
          />
        </>;
      default:
        return null;
    }
  };

  const addRow = () => setDrinks([...drinks, { ...defaultDrink }]);
  const removeRow = (idx: number) => setDrinks(drinks => (drinks.length > 1 ? drinks.filter((_, i) => i !== idx) : drinks));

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
    <form className={styles.root} onSubmit={handleSubmit}>
      <h2>Add Drinks</h2>
      {drinks.map((drink, idx) => (
        <div key={idx} className={styles.row}>
          <input
            required
            placeholder="Name"
            value={drink.name}
            onChange={e => handleChange(idx, 'name', e.target.value)}
            className={styles.input}
          />
          <select value={drink.type} onChange={e => handleChange(idx, 'type', e.target.value)} className={styles.select}>
            {AlcoholTypeNames.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <input
            required
            type="number"
            min="0"
            max="100"
            step="0.1"
            placeholder="Alcohol %"
            value={drink.alcoholContent}
            onChange={e => handleChange(idx, 'alcoholContent', e.target.value)}
            className={styles.input}
          />
          {renderTypeFields(drink, idx)}
          <button
            type="button"
            onClick={() => removeRow(idx)}
            disabled={drinks.length === 1}
            className={styles.removeBtn}
          >
            ×
          </button>
        </div>
      ))}
      <div className={styles.actions}>
        <button type="button" onClick={addRow} className={styles.addRowBtn}>
          + Add Row
        </button>
        <button type="submit" disabled={loading} className={styles.submitBtn}>
          Submit
        </button>
      </div>
      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>Drinks added successfully!</div>}
    </form>
  );
}
