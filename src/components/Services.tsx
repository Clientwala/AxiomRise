import styles from "./Services.module.css";
import { Users, Headset, Server, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Services() {
  const services = [
    {
      icon: <Users size={28} className={styles.iconGold} />,
      pill: "Flexible Engagement",
      title: "IT Resource Augmentation",
      description: "Scale your team on demand with skilled IT professionals on Time & Material basis — hourly, daily, or monthly contracts tailored to your project needs.",
      link: "#contact"
    },
    {
      icon: <Headset size={28} className={styles.iconGold} />,
      pill: "Responsive & Reliable",
      title: "IT Support Services",
      description: "End-to-end helpdesk and on-site IT support designed for SMEs. We keep your operations running smoothly so your team stays focused on what matters.",
      link: "#contact"
    },
    {
      icon: <Server size={28} className={styles.iconGold} />,
      pill: "Proactive Management",
      title: "IT Managed Services",
      description: "Full management of your IT environment — from infrastructure monitoring to security and compliance — delivered as a predictable monthly service.",
      link: "#contact"
    }
  ];

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="container">
        
        {/* Header */}
        <div className={`${styles.header} animate-fade-in-up`}>
          <span className="label-small text-gold">WHAT WE OFFER</span>
          <h2>Outsourcing Solutions <br/> Tailored For You</h2>
          <p className="body-text">
            We offer a complete suite of outsourcing services tailored to your business needs — specializing in IT resource augmentation, IT support, and IT managed services for SMEs and mid-sized companies across Asia-Pacific.
          </p>
        </div>
        
        {/* Cards Grid */}
        <div className={styles.cardsGrid}>
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`${styles.card} animate-fade-in-up`} 
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={styles.iconArea}>
                {service.icon}
              </div>
              <div className={styles.tagPill}>{service.pill}</div>
              <h3>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <a href={service.link} className={styles.cardLink}>Learn More &rarr;</a>
            </div>
          ))}
        </div>
      </div>
      
      {/* Our Approach Layout */}
      <div className={`${styles.approachSection} animate-fade-in-up`} style={{ animationDelay: "450ms" }}>
        <div className={`container ${styles.approachContainer}`}>
          <div className={styles.approachContent}>
            <span className={styles.approachLabel}>OUR APPROACH</span>
            <h3 className={styles.approachTitle}>We Start With Flexibility, Then Grow With You</h3>
            
            <div className={styles.stepsList}>
              <div className={styles.stepItem}>
                <div className={styles.stepNum}>1</div>
                <div className={styles.stepText}>Flexible IT Resource Augmentation</div>
              </div>
              
              <div className={styles.stepItem}>
                <div className={styles.stepNum}>2</div>
                <div className={styles.stepText}>Managed Operations</div>
              </div>
              
              <div className={styles.stepItem}>
                <div className={styles.stepNum}>3</div>
                <div className={styles.stepText}>Cross-sell Opportunities</div>
              </div>
            </div>
          </div>
          
          <div className={styles.approachVisual}>
            <Image 
              src="/asset/26764738_2109.i121.024.S.m005.c13.isometric devops illustration.jpg" 
              alt="Isometric Devops Illustration" 
              width={600} 
              height={500} 
              className={styles.isometricImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
