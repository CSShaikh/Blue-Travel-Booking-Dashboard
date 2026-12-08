import React from 'react';
import styles from './TransactionTable.module.css';
const currency = (amount) => `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Number(amount) || 0)}`;
const dateLabel = (date) => date;
export default function TransactionTable({ bookings, status, onStatusChange, dateOrder, onDateOrderChange }) {
  return <div className={styles.wrapper}>
    <div className={styles.controls}>
      <label className={styles.filterLabel}>Status
        <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
          <option>All</option><option>Confirmed</option><option>Pending</option><option>Cancelled</option>
        </select>
      </label>
      <label className={styles.filterLabel}>Date
        <select value={dateOrder} onChange={(event) => onDateOrderChange(event.target.value)}>
          <option value="desc">Newest first</option><option value="asc">Oldest first</option>
        </select>
      </label>
      <span className={styles.resultCount} aria-live="polite">{bookings.length} {bookings.length === 1 ? 'record' : 'records'}</span>
    </div>
    {bookings.length === 0 ? <div className={styles.empty} role="status"><strong>No bookings found</strong><span>There are no records matching this status. Choose another filter to see bookings.</span></div> :
      <div className={styles.tableScroll} role="region" aria-label="Booking transactions" tabIndex="0">
        <table>
          <thead><tr><th scope="col">Booking ID</th><th scope="col">Date</th><th scope="col">Destination</th><th scope="col">Guests</th><th scope="col">Amount (INR)</th><th scope="col">Status</th></tr></thead>
          <tbody>{bookings.map((booking) => <tr key={booking.id}>
            <td className={styles.bookingId}>{booking.id}</td><td>{dateLabel(booking.date)}</td><td>{booking.destination}</td><td>{booking.travellers}</td><td>{currency(booking.amount)}</td>
            <td><span className={`${styles.status} ${styles[booking.status.toLowerCase()]}`}>{booking.status}</span></td>
          </tr>)}</tbody>
        </table>
      </div>}
  </div>;
}
