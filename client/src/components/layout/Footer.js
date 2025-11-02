import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>&copy; {currentYear} Expense Tracker. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;