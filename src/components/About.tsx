import styles from "./About.module.css";
import { Target, Compass } from "lucide-react";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>
        
        {/* Responsive Grid */}
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={`${styles.leftColumn} animate-fade-in-up`}>
            <div className={styles.labelSmall}>WHO WE ARE</div>
            <h2 className={styles.heading}>Built to Serve Singapore&apos;s <br/> Growing Businesses</h2>
            
            <p className={styles.introText}>
              AxiomRise Pte. Ltd. is a Singapore incorporated IT services firm serving local SMEs and selected regional clients across ASEAN. We combine deep technical expertise with a human-centered approach to deliver meaningful IT outcomes.
            </p>
            
            <div className={styles.cardsWrapper}>
              {/* Vision Card */}
              <div className={`${styles.aboutCard} ${styles.visionCard}`}>
                <div className={styles.cardHeader}>
                  <Target className={styles.visionIcon} size={18} />
                  <span className={styles.cardLabelVision}>OUR VISION</span>
                </div>
                <p className={styles.cardTextVision}>
                  To become a trusted IT partner for SMEs in Singapore and a recognized regional provider within 5 years.
                </p>
              </div>

              {/* Mission Card */}
              <div className={`${styles.aboutCard} ${styles.missionCard}`}>
                <div className={styles.cardHeader}>
                  <Compass className={styles.missionIcon} size={18} />
                  <span className={styles.cardLabelMission}>OUR MISSION</span>
                </div>
                <p className={styles.cardTextMission}>
                  To help SMEs and IT companies in Singapore modernize and secure their IT environment through practical, human-centered technology services.
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Column */}
          <div className={`${styles.rightColumn} animate-fade-in-up`} style={{ animationDelay: "200ms" }}>
            <div className={styles.visualWrapper}>
              {/* Clean SVG Abstract Graphic builtin */}
              <svg viewBox="0 0 400 400" className={styles.abstractGraphic} fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Background soft circle */}
                <circle cx="200" cy="200" r="180" fill="#F0F4FA" />
                
                {/* Connecting nodes pattern */}
                <path d="M120 180L200 120L280 180V260L200 320L120 260V180Z" stroke="#E5E7EB" strokeWidth="2" />
                <path d="M120 180L200 220L280 180" stroke="#0A1F44" strokeWidth="4" strokeLinejoin="round" />
                <path d="M200 220V320" stroke="#0A1F44" strokeWidth="4" strokeLinejoin="round" />
                
                {/* Nodes */}
                <circle cx="120" cy="180" r="12" fill="#0A1F44" />
                <circle cx="280" cy="180" r="12" fill="#0A1F44" />
                <circle cx="200" cy="120" r="16" fill="#C9962C" />
                <circle cx="200" cy="220" r="14" fill="#0A1F44" />
                <circle cx="200" cy="320" r="12" fill="#C9962C" />
                <circle cx="120" cy="260" r="8" fill="#E8B84B" />
                <circle cx="280" cy="260" r="8" fill="#E8B84B" />
                
                {/* Decorative dots passing through */}
                <circle cx="160" cy="150" r="4" fill="#E8B84B" />
                <circle cx="240" cy="150" r="4" fill="#0A1F44" />
                <circle cx="160" cy="200" r="6" fill="#0A1F44" />
              </svg>
            </div>
            
            <div className={styles.visualDivider}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
