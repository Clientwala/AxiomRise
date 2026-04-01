"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import styles from "./Industries.module.css";
import { Store, Cross, Factory, Truck, ShieldCheck } from "lucide-react";

export default function Industries() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardsRef.current) return;
    const rect = cardsRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  const industries = [
    {
      icon: <Cross size={40} />,
      title: "Healthcare",
      tagline: "Secure patient data & clinic IT infrastructure",
      image: "/asset/healthcare animation.jpg",
      spanClass: styles.span2
    },
    {
      icon: <Store size={40} />,
      title: "Retail",
      tagline: "POS systems, inventory & customer tech",
      image: "/asset/tech store animation.png",
      spanClass: styles.span1
    },
    {
      icon: <Factory size={40} />,
      title: "Manufacturing",
      tagline: "OT/IT integration & operational systems",
      image: "/asset/manufacturing animation.jpg",
      spanClass: styles.span1
    },
    {
      icon: <Truck size={40} />,
      title: "Logistics",
      tagline: "Fleet tracking, WMS & supply chain tech",
      image: "/asset/logistic animation.jpg",
      spanClass: styles.span2
    }
  ];

  return (
    <section id="industries" className={styles.industriesSection}>
      <div className="container">
        
        {/* Header */}
        <div className={`${styles.header} animate-fade-in-up`}>
          <span className={styles.labelSmall}>OUR FOCUS AREAS</span>
          <h2>Industries We Serve</h2>
          <p className="body-text">
            Delivering IT expertise across key sectors driving Singapore and ASEAN&apos;s economy.
          </p>
        </div>
        
        {/* Adaptive Bento Grid with Spotlight tracking */}
        <div 
          className={styles.bentoGrid} 
          ref={cardsRef} 
          onMouseMove={handleMouseMove}
          style={{ '--mouse-x': `${mousePos.x}px`, '--mouse-y': `${mousePos.y}px` } as React.CSSProperties}
        >
          {/* Spotlight element trailing mouse */}
          <div className={styles.spotlight}></div>

          {industries.map((industry, index) => (
            <div 
              key={index} 
              className={`${styles.bentoCard} ${industry.spanClass} animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              
              <div className={styles.cardContent}>
                <div className={styles.iconWrapper}>
                  {industry.icon}
                </div>
                <div className={styles.textStack}>
                  <h3>{industry.title}</h3>
                  <p className={styles.tagline}>{industry.tagline}</p>
                </div>
              </div>

              {/* Reveal Image Mask */}
              <div className={styles.revealImageWrapper}>
                <div className={styles.imageOverlay}></div>
                <Image 
                  src={industry.image} 
                  alt={`${industry.title} IT Solutions`}
                  fill
                  style={{ objectFit: 'cover' }}
                  className={styles.revealImage}
                />
              </div>

            </div>
          ))}
        </div>
        
        {/* Bottom Banner */}
        <div className={`${styles.banner} animate-fade-in-up`} style={{ animationDelay: "500ms" }}>
          <div className={styles.bannerContent}>
            <div className={styles.bannerIcon}>
              <ShieldCheck size={40} />
            </div>
            <div className={styles.bannerText}>
              <h2 className={styles.bannerTitle}>Allows Your Team to Focus on Core Priorities and Strategic Growth</h2>
              <p className={styles.bannerDesc}>Let AxiomRise handle the complexity of IT — so you can focus on building your business.</p>
            </div>
            <div className={styles.bannerAction}>
              <a href="#contact" className={styles.bannerBtn}>Start the Conversation &rarr;</a>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
