"use client";
import { useState } from 'react';
import styles from './BookingWidget.module.css';

const CITIES = ['Mumbai', 'Delhi', 'Goa', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Jaipur', 'Kochi', 'Leh'];
const DESTINATIONS = ['Goa', 'Kerala', 'Rajasthan', 'Ladakh', 'Manali', 'Andaman', 'Varanasi', 'Rishikesh', 'Agra', 'Rann of Kutch'];

export default function BookingWidget() {
  const [activeTab, setActiveTab] = useState('Package');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to, date, type: activeTab, guests }),
      });
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.widget}>
        {/* Tabs */}
        <div className={styles.tabs}>
          {['Package', 'Flight', 'Hotel'].map(tab => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'Package' ? '🎒' : tab === 'Flight' ? '✈️' : '🏨'} {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearch} className={styles.form}>
          {/* From */}
          <div className={styles.field}>
            <label className={styles.label}>🛫 Departure City</label>
            <input
              list="fromList"
              className={styles.input}
              placeholder="Mumbai, Delhi…"
              value={from}
              onChange={e => setFrom(e.target.value)}
            />
            <datalist id="fromList">
              {CITIES.map(c => <option key={c} value={c} />)}
            </datalist>
          </div>

          <div className={styles.swapBtn} onClick={() => { const t = from; setFrom(to); setTo(t); }}>
            ⇌
          </div>

          {/* To */}
          <div className={styles.field}>
            <label className={styles.label}>📍 Destination</label>
            <input
              list="toList"
              className={styles.input}
              placeholder="Goa, Kerala, Rajasthan…"
              value={to}
              onChange={e => setTo(e.target.value)}
              required
            />
            <datalist id="toList">
              {DESTINATIONS.map(d => <option key={d} value={d} />)}
            </datalist>
          </div>

          {/* Date */}
          <div className={styles.field}>
            <label className={styles.label}>📅 Travel Date</label>
            <input
              type="date"
              className={styles.input}
              value={date}
              onChange={e => setDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Guests */}
          <div className={styles.field}>
            <label className={styles.label}>👥 Guests</label>
            <div className={styles.guestControl}>
              <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))}>−</button>
              <span>{guests} {guests === 1 ? 'Person' : 'Persons'}</span>
              <button type="button" onClick={() => setGuests(Math.min(20, guests + 1))}>+</button>
            </div>
          </div>

          {/* Search Button */}
          <button type="submit" className={styles.searchBtn} disabled={loading}>
            {loading ? (
              <span className={styles.spinner}></span>
            ) : (
              <>🔍 Search</>
            )}
          </button>
        </form>

        {/* Results preview */}
        {results && (
          <div className={styles.resultsBar}>
            {results.success && results.count > 0 ? (
              <span>✅ Found <strong>{results.count}</strong> packages matching "<strong>{to}</strong>"</span>
            ) : (
              <span>🔎 No exact matches — browse all packages below</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
