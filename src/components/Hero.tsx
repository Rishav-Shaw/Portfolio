import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import rishavProfile from '@/assets/rishav-profile.jpg';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Hi, I'm{' '}
              <span 
                className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
                style={{ 
                  filter: 'drop-shadow(0 0 20px hsl(var(--primary) / 0.5)) drop-shadow(0 0 40px hsl(var(--accent) / 0.3))',
                  animation: 'glow 2s ease-in-out infinite alternate'
                }}
              >
                Rishav Shaw
              </span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-medium text-muted-foreground">
              Graphic Designer
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Passionate beginner with fresh perspectives and unlimited dedication. 
              I bring creativity, attention to detail, and the hunger to create stunning visual experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/portfolio" className="btn-hero inline-flex items-center gap-2">
              View Portfolio
              <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn-ghost inline-flex items-center gap-2">
              Get In Touch
              <Download size={20} />
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">100%</div>
              <div className="text-sm text-muted-foreground">Dedication</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center lg:justify-end animate-slide-up">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-3xl opacity-30 animate-pulse"></div>
            <img 
              src={rishavProfile} 
              alt="Rishav Shaw - Graphic Designer"
              className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-primary/20 shadow-2xl hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-accent to-secondary rounded-full flex items-center justify-center animate-bounce">
              <span className="text-2xl">🎨</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;