import type { JwtPayload } from './models/JwtPayload';
import type { Drink } from './models/Drink';
import React, { useEffect, useState } from 'react';
import { AppStateProvider, useAppState } from './state/AppStateContext';
import AuthForm from './AuthForm';
import { AddDrinksPage, ListDrinksPage } from './Pages';
import { parseJwt } from './utils/jwt';
import { AlcoholType, AlcoholTypeNames } from './types';
import './App.css';
import { t } from './locales/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/drinks';



function AppInner() {
  const { token, setToken, user, setUser, drinks, setDrinks } = useAppState();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<keyof Drink | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [search, setSearch] = useState<{ [key: string]: string }>({ id: '', name: '', type: '', alcoholContent: '' });
  const [selectedType, setSelectedType] = useState<AlcoholType>('Beer');
  const [menu, setMenu] = useState<'list' | 'add'>('list');

  const fetchDrinksByType = async (type: AlcoholType) => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}?type=${type}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch drinks');
      const data = await res.json();
      const mapped = Array.isArray(data)
        ? data.map((d) => ({
            id: d.Id,
            name: d.Name,
            alcoholContent: d.AlcoholContent,
            type: d.Type,
            ...d
          }))
        : [];
      setDrinks(mapped);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  // Parse token and set user info
  useEffect(() => {
    if (token) {
      const decoded = parseJwt(token);
      setUser(decoded);
    } else {
      setUser(null);
    }
  }, [token]);

  useEffect(() => {
    if (token) fetchDrinksByType(selectedType);
    // eslint-disable-next-line
  }, [token, selectedType]);

  // Filter and sort drinks
  let filtered = drinks.filter((drink) => {
    return (
      (search.id === '' || drink.id.toString().includes(search.id)) &&
      (search.name === '' || drink.name.toLowerCase().includes(search.name.toLowerCase())) &&
      (search.type === '' || AlcoholTypeNames[drink.type]?.toLowerCase().includes(search.type.toLowerCase())) &&
      (search.alcoholContent === '' || drink.alcoholContent.toString().includes(search.alcoholContent))
    );
  });

  if (sortBy) {
    filtered = [...filtered].sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      if (sortBy === 'type') {
        aVal = typeof aVal === 'number' ? AlcoholTypeNames[aVal] : aVal;
        bVal = typeof bVal === 'number' ? AlcoholTypeNames[bVal] : bVal;
      }
      if (aVal === undefined || bVal === undefined) return 0;
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortDir === 'asc' ? (aVal as any) - (bVal as any) : (bVal as any) - (aVal as any);
    });
  }

  const handleSort = (col: keyof Drink) => {
    if (sortBy === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  const handleSearch = (col: keyof Drink, value: string) => {
    setSearch((prev) => ({ ...prev, [col]: value }));
  };

  return (
    <div className="App clean-bg">
      <main className="main-content">
        <h1 className="main-title">{t('drinksList')}</h1>
        {!token ? (
          <AuthForm
            onAuthSuccess={tok => setToken(tok)}
            mode={authMode}
            switchMode={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
          />
        ) : (
          <>
            <button
              className="logout-btn"
              onClick={() => {
                setToken(null);
                setAuthMode('login');
                setDrinks([]);
                setError(null);
                setMenu('list');
              }}
            >
              {t('logout')}
            </button>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 16 }}>
              <button
                style={{ fontWeight: menu === 'list' ? 'bold' : undefined, background: menu === 'list' ? '#eaf4ff' : '#f8f8f8', border: '1px solid #007bff', color: '#007bff', borderRadius: 6, padding: '4px 16px', cursor: 'pointer' }}
                onClick={() => setMenu('list')}
              >
                {t('drinksList')}
              </button>
              {user?.isAdmin ? (
                <button
                  style={{ fontWeight: menu === 'add' ? 'bold' : undefined, background: menu === 'add' ? '#eaf4ff' : '#f8f8f8', border: '1px solid #007bff', color: '#007bff', borderRadius: 6, padding: '4px 16px', cursor: 'pointer' }}
                  onClick={() => setMenu('add')}
                >
                  {t('addDrinks')}
                </button>
              ) : null}
            </div>
            {menu === 'add' && user?.isAdmin === true ? (
              <AddDrinksPage token={token} onSuccess={() => fetchDrinksByType(selectedType)} AlcoholTypeNames={AlcoholTypeNames} />
            ) : null}
            {menu === 'list' && (
              <ListDrinksPage
                drinks={drinks}
                loading={loading}
                error={error}
                sortBy={sortBy}
                sortDir={sortDir}
                handleSort={handleSort}
                search={search}
                handleSearch={handleSearch}
                AlcoholTypeNames={AlcoholTypeNames}
                filtered={filtered}
                selectedType={selectedType}
                onTypeChange={type => setSelectedType(type)}
                onRefetch={() => fetchDrinksByType(selectedType)}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppInner />
    </AppStateProvider>
  );
}
