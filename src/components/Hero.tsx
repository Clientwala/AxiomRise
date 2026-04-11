import styles from "./Hero.module.css";
import { Building2, Globe2, Users2 } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className={styles.bgMotion}></div>
      <div className={styles.overlayGradient}></div>
      <div className={`container ${styles.heroContainer}`}>
        
        {/* Animated content wrapper */}
        <div className={styles.contentWrapper}>
          <h1 className={`${styles.heroHeading} animate-fade-in-up`} style={{ animationDelay: "100ms" }}>
            Empowering SMEs with <br />
            <span className={`${styles.goldText} ${styles.shimmerText}`}>Premier IT Solutions in Singapore</span>
          </h1>
          
          <p className={`${styles.heroSubtext} animate-fade-in-up`} style={{ animationDelay: "300ms" }}>
            Modernize and secure your infrastructure with practical, human-centered IT services and consulting designed exclusively for growing businesses.
          </p>
          
          <div className={`${styles.buttonGroup} animate-fade-in-up`} style={{ animationDelay: "400ms" }}>
            <a href="#services" className={styles.primaryBtn}>Explore Our Services</a>
            <a href="#contact" className={styles.secondaryBtn}>Talk to an Expert</a>
          </div>
          
          {/* Glassmorphic Trust Badges Dock */}
          <div className={`${styles.badgesDock} animate-fade-in-up`} style={{ animationDelay: "600ms" }}>
            <div className={styles.glassBadge}>
              <span className={styles.flagEmoji}>🇸🇬</span>
              <span>Singapore HQ</span>
            </div>
            
            <div className={styles.glassBadge}>
              <Globe2 size={16} className={styles.badgeIconGolden} />
              <span>ASEAN Network</span>
            </div>
            
            <div className={styles.glassBadge}>
              <Building2 size={16} className={styles.badgeIconGolden} />
              <span>SME Focused</span>
            </div>
          </div>
        </div>
      </div>
      
      
    </section>
  );
}
