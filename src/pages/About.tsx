import Navigation from '@/components/Navigation';
import { Award, Heart, Users, Zap } from 'lucide-react';

const About = () => {
  const journey = [
    {
      title: "The Beginning",
      description: "Recently discovered my passion for graphic design and decided to pursue it with full dedication."
    },
    {
      title: "Learning Phase",
      description: "Immersed myself in design principles, mastering Adobe Creative Suite and modern design tools."
    },
    {
      title: "First Projects",
      description: "Started creating logos, posters, and thumbnails, constantly improving with each project."
    },
    {
      title: "Present Day",
      description: "Ready to bring fresh ideas and unlimited enthusiasm to every design challenge."
    }
  ];

  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Passion-Driven",
      description: "Every design is crafted with genuine love for the art"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast Learner",
      description: "Quickly adapting to new trends and technologies"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Client-Focused",
      description: "Your vision is my priority in every project"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Quality First",
      description: "Committed to delivering exceptional results"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Me
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            I'm Rishav Shaw, a passionate graphic designer who recently discovered the incredible world of visual creativity. 
            Though I'm a beginner, my dedication and fresh perspective bring unique value to every project.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold mb-8 text-foreground">My Design Journey</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Design found me when I was exploring creative outlets. The moment I created my first logo, 
                I knew this was my calling. Every project since has been a learning experience, 
                pushing me to grow and improve continuously.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                What I lack in years of experience, I make up for with unlimited enthusiasm, 
                attention to detail, and a commitment to bringing fresh perspectives to every design challenge. 
                Whether it's a simple logo or a complex brand identity, I give every project my absolute best.
              </p>
            </div>

            <div className="space-y-6 animate-fade-in">
              {journey.map((step, index) => (
                <div key={index} className="card-glass">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-background-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-6 text-foreground">My Core Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These principles guide every design decision and client interaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="card-glow text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;