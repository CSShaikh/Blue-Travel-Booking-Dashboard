import React, { useCallback, useEffect, useMemo, useState } from 'react';
import styles from './App.module.css';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import TransactionTable from './components/TransactionTable.jsx';

const API_URL = `${import.meta.env.BASE_URL}api/bookings.json`;

export default function App() {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('All');
  const [dateOrder, setDateOrder] = useState('desc');
  const [loadState, setLoadState] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const loadBookings = useCallback(async () => {
    setLoadState('loading');
    setErrorMessage('');
    try {
      const response = await fetch(API_URL, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('The booking service returned an invalid response.');
      setBookings(data);
      setLoadState('success');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to load bookings.');
      setLoadState('error');
    }
  }, []);

  useEffect(() => { loadBookings(); }, [loadBookings]);

  const metrics = useMemo(() => {
    const confirmed = bookings.filter((booking) => booking.status === 'Confirmed');
    return {
      confirmedSales: confirmed.reduce((sum, booking) => sum + Number(booking.amount || 0), 0),
      totalBookings: bookings.length,
      confirmedCount: confirmed.length,
      pendingCount: bookings.filter((booking) => booking.status === 'Pending').length,
    };
  }, [bookings]);

  const visibleBookings = useMemo(() => bookings
    .filter((booking) => status === 'All' || booking.status === status)
    .slice()
    .sort((a, b) => {
      const dateComparison = String(a.date).localeCompare(String(b.date));
      if (dateComparison !== 0) return dateOrder === 'asc' ? dateComparison : -dateComparison;
      return String(a.id).localeCompare(String(b.id));
    }), [bookings, status, dateOrder]);

  return (
    <div className={styles.appShell}>
      <Sidebar menuOpen={menuOpen} onNavigate={() => setMenuOpen(false)} />
      {menuOpen && <button className={styles.scrim} aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} />}
      <div className={styles.mainColumn}>
        <Header onMenuClick={() => setMenuOpen((open) => !open)} />
        <main className={styles.content}>
          <section id="overview" aria-labelledby="page-title" className={styles.overviewSection}>
            <div className={styles.pageHeading}>
              <h1 id="page-title">Booking overview</h1>
              <p>November 2026 <span aria-hidden="true">•</span> All booking records</p>
            </div>
            <SummaryCards metrics={metrics} />
          </section>
          <section id="bookings" className={styles.transactionsSection} aria-labelledby="transactions-title">
            <div className={styles.sectionHeading}>
              <div><h2 id="transactions-title">Transactions</h2><p>All bookings <span aria-hidden="true">•</span> {bookings.length} records</p></div>
            </div>
            {loadState === 'loading' ? (
              <div className={styles.statePanel} role="status"><span className={styles.spinner} />Loading bookings…</div>
            ) : loadState === 'error' ? (
              <div className={styles.statePanel} role="alert"><strong>We couldn’t load the bookings.</strong><span>{errorMessage}</span><button className={styles.retryButton} onClick={loadBookings}>Try again</button></div>
            ) : (
              <TransactionTable bookings={visibleBookings} status={status} onStatusChange={setStatus} dateOrder={dateOrder} onDateOrderChange={setDateOrder} />
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
