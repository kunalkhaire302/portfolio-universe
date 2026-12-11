import React from 'react';
import { chapters } from '../../data/chapters';

export default function SectionContainer({ id, children, className = '' }) {
  const index = chapters.findIndex(([key]) => key === id);
  return (
    <section id={id} className={'section-container ' + className}>
      <div className="section-container__inner">
        <p className="kicker">
          <i />
          Chapter 0{index + 1}
          <b>/</b>
          {chapters[index][1]}
        </p>
        {children}
      </div>
    </section>
  );
}
