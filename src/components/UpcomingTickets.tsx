import React from 'react';
import './UpcomingTickets.css';
import upcomingBgUrl from '../assets/upcoming-bg.png';

const UpcomingTickets: React.FC = () => {
  return (
    <section className="upcoming-events-section" id="upcoming-events">
      {/* Background Image from user Google Drive in Colour (No Blur) */}
      <div className="upcoming-bg-container">
        <img
          src={upcomingBgUrl}
          alt="Nizhal Community"
          className="upcoming-bg-img"
        />
        <div className="upcoming-bg-overlay" />
      </div>

      <div className="container">
        <div className="ticket-single-wrap">
          {/* Single Event Ticket - DEAR DECEMBER */}
          <div className="item">
            <div className="item-right">
              <h2 className="num">13</h2>
              <p className="day">Dec</p>
              <span className="up-border"></span>
              <span className="down-border"></span>
            </div>
            
            <div className="item-left">
              <div>
                <p className="event">Nizhal&apos;s 11th Events</p>
                <h2 className="title">DEAR DECEMBER – Nizhal’s 11th Event</h2>
                <p className="desc">
                  Dear 2026, we have a LOT to talk about! A little reflection, a little nostalgia, fun journaling prompts, honest conversations, and stories worth sharing. Let’s turn the pages, revisit the memories, and give 2026 the goodbye it deserves.
                </p>
                
                <div className="sce">
                  <span className="icon">
                    <i className="fa fa-calendar"></i>
                  </span>
                  <p>Sunday, 13 Dec 2026 <br /> 04:30 PM onwards</p>
                </div>
                <div className="loc">
                  <span className="icon">
                    <i className="fa fa-map-marker"></i>
                  </span>
                  <p>Edward Elliot&apos;s Beach</p>
                </div>
              </div>
              <div className="btn-wrap">
                <a
                  href="https://www.nizhalcommunity.in/register/dear-december/"
                  target="_blank"
                  rel="noreferrer"
                  className="booked"
                >
                  Book
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTickets;
