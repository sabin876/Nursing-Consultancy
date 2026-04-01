import { motion } from 'framer-motion';
import { ShieldCheck, Users, Hospital, Stethoscope, ChevronRight } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: <ShieldCheck size={32} />,
    title: 'DHA Licensing Assistance',
    desc: 'Expert guidance through the Dubai Health Authority licensing process. We handle document verification, dataflow, and exam scheduling.',
    tag: 'Regulatory'
  },
  {
    icon: <Users size={32} />,
    title: 'Hospital Staffing',
    desc: 'Providing highly qualified and certified nursing staff to premium hospitals. We match current clinical needs with top-tier specialized nurses.',
    tag: 'Staffing'
  },
  {
    icon: <Hospital size={32} />,
    title: 'Clinic & Hospital Setup',
    desc: 'Complete turnkey solutions for new healthcare facilities. From planning to provisioning total medical equipment and infrastructure.',
    tag: 'Turnkey'
  },
  {
    icon: <Stethoscope size={32} />,
    title: 'MBBS/MD Consultancy',
    desc: 'Elite consulting for medical practitioners and specialists. Guidance on career advancement, clinical standards, and advanced protocols.',
    tag: 'Professional'
  }
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__header">
          <span className="tag">Our Expertise</span>
          <h2 className="section-title">Comprehensive <span>Consultancy</span> Services</h2>
          <p className="section-subtitle">
            We provide end-to-end healthcare solutions for individuals and organizations seeking excellence in the clinical and regulatory space.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, i) => (
            <motion.div 
              key={i} 
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="service-card__icon">{service.icon}</div>
              <span className="service-card__tag">{service.tag}</span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.desc}</p>
              <a href="#contact" className="service-card__link">
                Learn More <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
