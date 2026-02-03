import React from 'react';
import { FiCalendar, FiClock, FiMapPin, FiChevronRight, FiChevronLeft, FiShare2, FiHeart } from 'react-icons/fi';
import { FaUber, FaMusic } from 'react-icons/fa';
import { IoMdMicrophone } from "react-icons/io";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { HiOutlineTicket } from "react-icons/hi";
import { BiSupport } from "react-icons/bi";

// Placeholder image - replace with your actual image path
const concertImage = "/concert.jpg"; 

const EventPage = () => {
  return (
    <div className="event-page main-wrapper">
      <div className="event-container">
        
        {/* Hero Section */}
        <div className="hero-section">
          <img src={concertImage} alt="NYE Techno Party" className="hero-image" />
          
          {/* Top Overlay Nav */}
          <div className="hero-overlay-top">
            <button className="icon-btn" aria-label="Go back"><FiChevronLeft /></button>
            <div className="hero-actions">
              <button className="icon-btn" aria-label="Share event"><FiShare2 /></button>
              <button className="icon-btn" aria-label="Add to favorites"><FiHeart /></button>
            </div>
          </div>

          {/* Middle Nav Arrows */}
           <button className="nav-arrow left" aria-label="Previous image"><FiChevronLeft /></button>
           <button className="nav-arrow right" aria-label="Next image"><FiChevronRight /></button>

          {/* Bottom Tags */}
          <div className="hero-tags">
            <span className="tag sponsored">PATROCINADO</span>
            <span className="tag popular">POPULAR</span>
          </div>
        </div>

        <div className="content-body">
          {/* Title and Info Header */}
          <div className="section header-section">
            <h1>NYE Techno Party 2025</h1>
            <div className="genre-tags">
              <span>Techno</span>
              <span>Electronic</span>
              <span>House</span>
              <span>Minimal</span>
            </div>
            <div className="attendee-badge">
              <span className="red-dot"></span> 15,000+ asistentes
            </div>
          </div>

          {/* Date and Time Boxes */}
          <div className="date-time-grid">
            <div className="info-box">
              <div className="icon-wrapper red-icon"><FiCalendar /></div>
              <div className="box-text">
                <label>Fecha</label>
                <span>Mie, 01 Ene</span>
              </div>
            </div>
            <div className="info-box">
              <div className="icon-wrapper red-icon"><FiClock /></div>
              <div className="box-text">
                <label>Hora</label>
                <span>11:59 PM - 6:00 AM</span>
              </div>
            </div>
          </div>

          {/* Lineup Section */}
          <div className="section lineup-section">
            <h2>Lineup</h2>
            <div className="lineup-grid">
              <div className="artist-card">
                <div className="artist-icon"><IoMdMicrophone /></div>
                <span>DJ Snake</span>
              </div>
              <div className="artist-card">
                <div className="artist-icon"><FaMusic /></div>
                <span>Alesso</span>
              </div>
              <div className="artist-card">
                <div className="artist-icon"><FaMusic /></div>
                <span>Tchami</span>
              </div>
              <div className="artist-card">
                <div className="artist-icon"><FaMusic /></div>
                <span>Malaa</span>
              </div>
            </div>
          </div>

          {/* Location Section */}
          <div className="section location-section">
            <div className="location-header">
              <div className="icon-wrapper red-icon"><FiMapPin /></div>
               <div>
                <h2>Grand Plaza</h2>
                <p>Centro</p>
               </div>
            </div>
            <div className="location-actions">
              <button className="btn-navegar"><FiMapPin /> Navegar</button>
              <button className="btn-uber"><FaUber /> Uber</button>
            </div>
          </div>

          {/* Organizer Section */}
          <div className="section organizer-section">
            <div className="organizer-info">
              <div className="organizer-logo"><BiSupport /></div>
              <div>
                <label>Organizado por</label>
                <span>AKX Events</span>
              </div>
            </div>
            <FiChevronRight className="chevron-icon" />
          </div>

          {/* Description Section */}
          <div className="section description-section">
            <h2>Descripción</h2>
            <p>Prepárate para vivir una experiencia única en NYE Techno Party 2025. Los mejores DJs y un ambiente incomparable te esperan.</p>
          </div>

          {/* CTA Buttons */}
          <div className="cta-section">
            <button className="btn-buy-tickets">Comprar Tickets</button>
            <div className="cta-split-btns">
              <button className="btn-assist">Asistir</button>
              <button className="btn-save">Guardar</button>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="section reviews-section">
            <div className="reviews-header">
              <h2>Reviews</h2>
              <div className="rating-summary">
                <AiFillStar className="star-yellow"/> 4.7 <span>(2k)</span>
              </div>
            </div>

            <div className="review-card">
              <div className="review-user">
                 <div className="user-avatar red-avatar">MG</div>
                 <div className="user-details">
                   <span className="user-name">Mario González</span>
                   <div className="user-rating">
                     <AiFillStar /><AiFillStar /><AiFillStar /><AiFillStar /><AiFillStar />
                   </div>
                 </div>
                 <span className="review-date">01 Ene</span>
              </div>
              <p className="review-text">¡Increíble experiencia! El ambiente estuvo genial y la música espectacular. Definitivamente volveré.</p>
            </div>

             <div className="review-card">
              <div className="review-user">
                 <div className="user-avatar blue-avatar">CR</div>
                 <div className="user-details">
                   <span className="user-name">Carlos Ruiz</span>
                   <div className="user-rating">
                     <AiFillStar /><AiFillStar /><AiFillStar /><AiFillStar /><AiOutlineStar />
                   </div>
                 </div>
                 <span className="review-date">02 Ene</span>
              </div>
              <p className="review-text">Muy buen evento, la organización fue excelente. Solo el sonido pudo haber estado mejor.</p>
            </div>
             <button className="btn-see-all-reviews">Ver todas las reviews</button>
          </div>

          {/* Bottom Price Bar */}
          <div className="bottom-price-bar">
            <div>
              <label>Precio de entrada</label>
              <div className="price">$573</div>
              <span className="venta-online">Venta online</span>
            </div>
            <div className="ticket-icon-large">
              <HiOutlineTicket />
            </div>
          </div>

        </div> {/* End content-body */}
      </div>
    </div>
  );
};

export default EventPage;
