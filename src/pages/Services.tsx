import Navigation from '@/components/Navigation';
import { ArrowRight, Image, Layers, Palette, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Logo Design',
      description: 'Unique, memorable logos that capture your brand essence and make a lasting impression.',
      features: ['Brand Research', 'Multiple Concepts', 'Vector Files', 'Style Guide'],
      price: 'Starting at $50',
      gradient: 'from-primary to-accent'
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: 'Poster Design',
      description: 'Eye-catching posters for events, promotions, or any visual communication needs.',
      features: ['Custom Layouts', 'High Resolution', 'Print Ready', 'Multiple Sizes'],
      price: 'Starting at $30',
      gradient: 'from-accent to-secondary'
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Thumbnail Making',
      description: 'Compelling thumbnails that boost click-through rates and engage your audience.',
      features: ['YouTube Optimized', 'A/B Testing', 'Quick Turnaround', 'Clickable Designs'],
      price: 'Starting at $15',
      gradient: 'from-secondary to-primary'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Brand Identity',
      description: 'Complete brand packages including logos, color schemes, and style guidelines.',
      features: ['Logo Suite', 'Color Palette', 'Typography', 'Brand Guidelines'],
      price: 'Starting at $150',
      gradient: 'from-primary via-accent to-secondary'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            My{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Professional design services tailored to bring your vision to life. 
            From concepts to final delivery, I ensure quality at every step.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card-glow group animate-slide-up hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  {/* Service Icon & Title */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${service.gradient} text-white`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground text-lg">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-foreground mb-3">What's Included:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-muted-foreground text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div className={`text-2xl font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                      {service.price}
                    </div>
                    <Link
                      to="/contact"
                      className="btn-glow inline-flex items-center gap-2 group-hover:scale-105 transition-transform duration-300"
                    >
                      Get Started
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-background-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">
              My Design{' '}
              <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                Process
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A streamlined approach that ensures exceptional results every time.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your needs and vision' },
              { step: '02', title: 'Concept', desc: 'Creating initial design concepts' },
              { step: '03', title: 'Refinement', desc: 'Perfecting based on feedback' },
              { step: '04', title: 'Delivery', desc: 'Final files and documentation' }
            ].map((process, index) => (
              <div
                key={index}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-lg">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{process.title}</h3>
                <p className="text-muted-foreground">{process.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Project?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's bring your vision to life with creative design solutions that make an impact.
          </p>
          <Link to="/contact" className="btn-hero inline-flex items-center gap-2">
            Get In Touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;