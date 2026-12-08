import React from 'react';
import styles from './Sidebar.module.css';
export default function Sidebar({ menuOpen, onNavigate }) {
  return <aside className={`${styles.sidebar} ${menuOpen ? styles.open : ''}`} aria-label="Main navigation">
    <a className={styles.brand} href="#overview" onClick={onNavigate}><img src={`${import.meta.env.BASE_URL}brand/logo.svg`} alt="" /><span>BLUE TRAVEL</span></a>
    <nav>
      <a className={styles.active} href="#overview" onClick={onNavigate}>Overview</a>
      <a href="#bookings" onClick={onNavigate}>Bookings</a>
    </nav>
    <div className={styles.sidebarFoot}>TRAVEL OPERATIONS</div>
  </aside>;
}
