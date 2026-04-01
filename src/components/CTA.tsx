import styles from "./CTA.module.css";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className={styles.ctaSection}>
      <div className={`container ${styles.ctaContainer}`}>
        <div className={`${styles.splitLayout} animate-fade-in-up`}>
          
          {/* Left Side: Content */}
          <div className={styles.contentSide}>
            <span className={styles.label}>READY TO TRANSFORM?</span>
            <h2 className={styles.heading}>
              Elevate Your IT Operations with Our <span className={styles.goldText}>Expert Strategy</span>
            </h2>
            <p className={styles.description}>
              Stop worrying about system downtimes, security vulnerabilities, or staffing limits. We bring enterprise-grade IT solutions down to the SME level, so you can focus entirely on scaling your core business.
            </p>
            <a href="#contact" className={styles.actionBtn}>
              Schedule a Free Consultation <ArrowRight size={18} className={styles.btnIcon} />
            </a>
          </div>
          
          {/* Right Side: Animated Visual */}
          <div className={styles.visualSide}>
            <div className={styles.imageWrapper}>
              {/* Overlay that fades out on hover */}
              <div className={styles.colorTint}></div>
              
              <Image 
                src="/asset/25860641_7092338.jpg"
                alt="Professional IT Consulting"
                width={700}
                height={500}
                className={styles.premiumImgae}
              />
              
              {/* Decorative Border effect */}
              <div className={styles.borderEffect}></div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
