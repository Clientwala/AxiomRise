import styles from "./Industries.module.css";
import { Store, Cross, Factory, Truck, ShieldCheck } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: <Store size={48} />,
      title: "Retail",
      tagline: "POS systems, inventory & customer tech"
    },
    {
      icon: <Cross size={48} />,
      title: "Healthcare",
      tagline: "Secure patient data & clinic IT infrastructure"
    },
    {
      icon: <Factory size={48} />,
      title: "Manufacturing",
      tagline: "OT/IT integration & operational systems"
    },
    {
      icon: <Truck size={48} />,
      title: "Logistics",
      tagline: "Fleet tracking, WMS & supply chain tech"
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
        
        {/* Grid */}
        <div className={styles.grid}>
          {industries.map((industry, index) => (
            <div 
              key={index} 
              className={`${styles.card} animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={styles.overlay}></div>
              
              {/* Subtle Pattern Background using simple CSS gradient */}
              <div className={styles.patternBg}></div>
              
              <div className={styles.content}>
                <div className={styles.iconWrapper}>
                  {industry.icon}
                </div>
                <h3>{industry.title}</h3>
                <p className={styles.tagline}>{industry.tagline}</p>
                <div className={styles.goldLine}></div>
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
