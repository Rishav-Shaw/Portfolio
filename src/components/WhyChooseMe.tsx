import { Heart, Lightbulb, Target, Zap } from 'lucide-react';

const WhyChooseMe = () => {
  const reasons = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Fresh Creative Perspective",
      description: "As a beginner, I bring unique, innovative ideas without being constrained by traditional approaches."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Unlimited Dedication",
      description: "Every project receives my full attention and passion, ensuring exceptional results regardless of size."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Detail-Oriented Approach",
      description: "I meticulously craft every element, ensuring pixel-perfect designs that exceed expectations."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Rapid Learning & Adaptation",
      description: "My eagerness to grow means I quickly adapt to new trends and client requirements."
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Why Should You Choose{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Me?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Though I'm a beginner, my passion and dedication set me apart. Here's what makes our collaboration special.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="card-glass text-center group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;