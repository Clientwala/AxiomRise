import styles from "./About.module.css";
import { Target, Compass } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={`container ${styles.aboutContainer}`}>

        {/* Responsive Grid */}
        <div className={styles.grid}>
          {/* Left Column */}
          <div className={`${styles.leftColumn} animate-fade-in-up`}>
            <div className={styles.labelSmall}>WHO WE ARE</div>
            <h2 className={styles.heading}>Built to Serve Singapore&apos;s <br /> Growing Businesses</h2>

            <p className={styles.introText}>
              Axiom Rise Pte. Ltd. is a Singapore incorporated IT services firm serving local SMEs and selected regional clients across ASEAN. We combine deep technical expertise with a human-centered approach to deliver meaningful IT outcomes.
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
              <div className={styles.photoContainer}>
                <Image 
                  src="/asset/premium_photo-1661877737564-3dfd7282efcb.avif" 
                  alt="Axiom Rise Professionals" 
                  width={600} 
                  height={500} 
                  className={styles.aboutImage}
                />
              </div>
            </div>

            <div className={styles.visualDivider}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
