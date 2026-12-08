import React from 'react';
import styles from './SummaryCards.module.css';
const formatINR = (amount) => new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount);
const cards = [
  { key: 'confirmedSales', label: 'Confirmed sales', format: (value) => `INR ${formatINR(value)}` },
  { key: 'totalBookings', label: 'Total bookings', format: (value) => value },
  { key: 'confirmedCount', label: 'Confirmed', format: (value) => value },
  { key: 'pendingCount', label: 'Pending', format: (value) => value },
];
export default function SummaryCards({ metrics }) {
  return <div className={styles.grid}>{cards.map((card) => <article className={styles.card} key={card.key}>
    <p>{card.label}</p><strong>{card.format(metrics[card.key])}</strong>
  </article>)}</div>;
}
