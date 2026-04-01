import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, FileCheck, Stethoscope } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero" id="home">
      <div className="container hero__inner">
        <motion.div 
          className="hero__content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="tag">Expert Healthcare Guidance</span>
          <h1 className="hero__title">
            Premier <span className="text-secondary">Nursing Consultancy</span> & Healthcare Solutions
          </h1>
          <p className="hero__subtitle">
            Empowering professionals with DHA Licensing assistance, high-quality hospital staffing, and comprehensive facility setup services. Reliable expertise for MBBS, MD, and Nursing standards.
          </p>
          
          <div className="hero__actions">
            <button className="btn btn--primary">
              Book Consultation <ArrowRight size={18} />
            </button>
            <button className="btn btn--outline">
              Review Services
            </button>
          </div>

          <div className="hero__features">
            <div className="hero__feature">
              <CheckCircle size={18} /> <span>DHA Licensed Experts</span>
            </div>
            <div className="hero__feature">
              <CheckCircle size={18} /> <span>Hospital Staffing Solutions</span>
            </div>
            <div className="hero__feature">
              <CheckCircle size={18} /> <span>Complete Equipment Support</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="hero__card hero__card--licensing">
            <div className="hero__card-icon"><FileCheck size={24} /></div>
            <div className="hero__card-info">
              <h4>DHA Licensing</h4>
              <p>Streamlined approval process for all health professionals.</p>
            </div>
          </div>
          
          <div className="hero__card hero__card--md">
            <div className="hero__card-icon"><Stethoscope size={24} /></div>
            <div className="hero__card-info">
              <h4>MD/MBBS Consultancy</h4>
              <p>Elite consulting for medical practitioners and specialists.</p>
            </div>
          </div>

          <div className="hero__main-image">
            <div className="hero__image-bg"></div>
            {/* Placeholder for professional consultancy image */}
            <div className="hero__image-overlay">
              <span>Trusted by 50+ Hospitals</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
