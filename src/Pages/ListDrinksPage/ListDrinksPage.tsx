import React from 'react';
import type { Drink } from '../../models/Drink';
import type { AlcoholType } from '../../types';
import styles from './ListDrinksPage.module.scss';

interface ListDrinksPageProps {
  drinks: Drink[];
  loading: boolean;
  error: string | null;
  sortBy: keyof Drink | null;
  sortDir: 'asc' | 'desc';
  handleSort: (col: keyof Drink) => void;
  search: { [key: string]: string };
  handleSearch: (col: keyof Drink, value: string) => void;
  AlcoholTypeNames: AlcoholType[];
  filtered: Drink[];
  selectedType: AlcoholType;
  onTypeChange: (type: AlcoholType) => void;
  onRefetch: () => void;
}

const ListDrinksPage: React.FC<ListDrinksPageProps> = ({
  drinks,
  loading,
  error,
  sortBy,
  sortDir,
  handleSort,
  search,
  handleSearch,
  AlcoholTypeNames,
  filtered,
  selectedType,
  onTypeChange,
  onRefetch,
}) => (
  <section className={styles.root}>
    <div className={styles.toolbar}>
      <div className={styles.tabs}>
        {AlcoholTypeNames.map(type => (
          <button
            key={type}
            onClick={() => onTypeChange(type)}
            style={{
              padding: '6px 18px',
              fontWeight: 'bold',
              borderRadius: '6px 6px 0 0',
              border: selectedType === type ? '2px solid #007bff' : '1px solid #ccc',
              background: selectedType === type ? '#eaf4ff' : '#f8f8f8',
              color: selectedType === type ? '#007bff' : '#333',
              cursor: 'pointer',
              marginBottom: '-2px',
              boxShadow: selectedType === type ? '0 2px 6px rgba(0,0,0,0.08)' : 'none'
            }}
            disabled={loading}
          >
            {type}
          </button>
        ))}
      </div>
      <button className={styles.refetch} onClick={onRefetch} disabled={loading}>
        Refetch
      </button>
    </div>
    {loading && <p className="info-msg">Loading...</p>}
    {error && (
      <p className="error-msg">
        {error} <button onClick={onRefetch}>Retry</button>
      </p>
    )}
    {!loading && !error && Array.isArray(drinks) && drinks.length > 0 && (
      <div className="table-container">
        <table className="drinks-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>
                ID {sortBy === 'id' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>
                Name {sortBy === 'name' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>
                Type {sortBy === 'type' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
              <th onClick={() => handleSort('alcoholContent')} style={{ cursor: 'pointer' }}>
                Alcohol % {sortBy === 'alcoholContent' ? (sortDir === 'asc' ? '▲' : '▼') : ''}
              </th>
            </tr>
            <tr>
              <th>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search.id}
                  onChange={e => handleSearch('id', e.target.value)}
                  className={styles.input}
                />
              </th>
              <th>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search.name}
                  onChange={e => handleSearch('name', e.target.value)}
                  className={styles.input}
                />
              </th>
              <th>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search.type}
                  onChange={e => handleSearch('type', e.target.value)}
                  className={styles.input}
                />
              </th>
              <th>
                <input
                  type="text"
                  placeholder="Search..."
                  value={search.alcoholContent}
                  onChange={e => handleSearch('alcoholContent', e.target.value)}
                  className={styles.input}
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((drink, idx) => (
              <tr key={drink.id ?? idx}>
                <td>{drink.id}</td>
                <td>{drink.name}</td>
                <td>
                  {AlcoholTypeNames[drink.type] ?? 'Unknown'}
                </td>
                <td>{drink.alcoholContent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
    {!loading && !error && Array.isArray(drinks) && drinks.length === 0 && (
      <p className="info-msg">No drinks found.</p>
    )}
  </section>
);

export default ListDrinksPage;
