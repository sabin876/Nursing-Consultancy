import { motion } from 'framer-motion';
import { Target, Award, ShieldCheck } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about__inner">
        <motion.div 
          className="about__image"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about__image-container">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=2080" 
              alt="Medical Consultation" 
              className="about__img"
            />
            <div className="about__experience">
              <span className="exp-number">15+</span>
              <span className="exp-text">Years of Nursing <br/>Excellence</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="about__content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="tag">About Our Consultancy</span>
          <h2 className="section-title">Leadership in <span>Global</span> Healthcare Standards</h2>
          <p className="section-subtitle">
            At Nursing Consultancy, we bridge the gap between clinical talent and professional opportunities. Our mission is to streamline healthcare regulatory processes and provide elite staffing for modern hospitals.
          </p>

          <div className="about__pillars">
            <div className="about__pillar">
              <div className="about__pillar-icon"><Target size={24} /></div>
              <div className="about__pillar-info">
                <h4>Strategic Licensing</h4>
                <p>We simplify DHA and international licensing for ambitious medical professionals.</p>
              </div>
            </div>
            
            <div className="about__pillar">
              <div className="about__pillar-icon"><Award size={24} /></div>
              <div className="about__pillar-info">
                <h4>Quality Assurance</h4>
                <p>Every nurse and medical professional we provide meets rigorous clinical benchmarks.</p>
              </div>
            </div>

            <div className="about__pillar">
              <div className="about__pillar-icon"><ShieldCheck size={24} /></div>
              <div className="about__pillar-info">
                <h4>Facility Success</h4>
                <p>Providing the total equipment and support needed to launch successful clinical startups.</p>
              </div>
            </div>
          </div>

          <button className="btn btn--primary">
            Learn More About Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
