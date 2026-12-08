import React from 'react';
import styles from './Header.module.css';
export default function Header({ onMenuClick }) {
  return <header className={styles.header}>
    <button className={styles.menuButton} onClick={onMenuClick} aria-label="Toggle navigation" aria-controls="main-navigation">☰</button>
    <div className={styles.breadcrumb}>Operations <span>/</span> Overview</div>
    <div className={styles.admin}><span className={styles.avatar}>A</span><span>Admin</span></div>
  </header>;
}
