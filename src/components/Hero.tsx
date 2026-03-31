import styles from "./Hero.module.css";
import { ChevronDown, Building2, Globe2, Users2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.overlayPattern}></div>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Animated content wrapper */}
        <div className={styles.contentWrapper}>
          <div className={`${styles.pillBadge} animate-fade-in-up`} style={{ animationDelay: "100ms" }}>
            <span className={styles.pillIcon}>✦</span> Singapore&apos;s Trusted IT Partner
          </div>
          
          <h1 className={`${styles.heroHeading} animate-fade-in-up`} style={{ animationDelay: "200ms" }}>
            Empowering SMEs with <br />
            <span className={styles.goldText}>Intelligent IT Solutions</span>
          </h1>
          
          <p className={`${styles.heroSubtext} animate-fade-in-up`} style={{ animationDelay: "300ms" }}>
            We help SMEs and IT companies in Singapore and ASEAN modernize and secure their IT environment through practical, human-centered technology services.
          </p>
          
          <div className={`${styles.buttonGroup} animate-fade-in-up`} style={{ animationDelay: "400ms" }}>
            <a href="#services" className={styles.primaryBtn}>Explore Our Services</a>
            <a href="#contact" className={styles.secondaryBtn}>Talk to an Expert</a>
          </div>
          
          <div className={`${styles.dividerContainer} animate-fade-in-up`} style={{ animationDelay: "500ms" }}>
            <hr className={styles.goldDivider} />
          </div>
          
          <div className={`${styles.trustIndicators} animate-fade-in-up`} style={{ animationDelay: "600ms" }}>
            <div className={styles.trustItem}>
              <Building2 size={16} />
              <span>Singapore Incorporated</span>
            </div>
            <span className={styles.dotSeparator}>·</span>
            <div className={styles.trustItem}>
              <Globe2 size={16} />
              <span>Serving ASEAN Region</span>
            </div>
            <span className={styles.dotSeparator}>·</span>
            <div className={styles.trustItem}>
              <Users2 size={16} />
              <span>SME-Focused Partner</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.scrollIndicator}>
        <a href="#about" aria-label="Scroll down">
          <ChevronDown size={32} className={styles.bouncingChevron} />
        </a>
      </div>
    </section>
  );
}
