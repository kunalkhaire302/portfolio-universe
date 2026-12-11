import React from 'react';
export default function Footer() {
  return (
    <footer className="folio-footer">
      <div className="frame">
        <span>© {new Date().getFullYear()} Kunal Khaire</span>
        <a href="/#home">Back to introduction ↑</a>
      </div>
    </footer>
  );
}
