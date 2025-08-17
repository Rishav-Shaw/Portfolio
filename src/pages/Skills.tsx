import Navigation from '@/components/Navigation';
import { Brush, Camera, Layers, Palette, PenTool, Sparkles } from 'lucide-react';

const Skills = () => {
  const technicalSkills = [
    { name: 'Adobe Photoshop', level: 85, icon: <Brush className="w-6 h-6" /> },
    { name: 'Adobe Illustrator', level: 80, icon: <PenTool className="w-6 h-6" /> },
    { name: 'Logo Design', level: 90, icon: <Sparkles className="w-6 h-6" /> },
    { name: 'Poster Design', level: 85, icon: <Layers className="w-6 h-6" /> },
    { name: 'Thumbnail Creation', level: 88, icon: <Camera className="w-6 h-6" /> },
    { name: 'Brand Identity', level: 75, icon: <Palette className="w-6 h-6" /> },
  ];

  const creativeSkills = [
    'Color Theory & Harmony',
    'Typography & Font Pairing',
    'Composition & Layout',
    'Brand Strategy',
    'Visual Storytelling',
    'User Experience Design',
    'Creative Problem Solving',
    'Trend Analysis'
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
              Skills
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            A growing toolkit of technical expertise and creative abilities, 
            constantly expanding through practice and passion for design excellence.
          </p>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            Technical Expertise
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {technicalSkills.map((skill, index) => (
              <div
                key={index}
                className="card-glass animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-primary">
                    {skill.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{skill.name}</h3>
                      <span className="text-primary font-medium">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ '--skill-width': `${skill.level}%` } as React.CSSProperties}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Skills */}
      <section className="py-20 px-4 bg-background-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 animate-fade-in">
            Creative Abilities
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {creativeSkills.map((skill, index) => (
              <div
                key={index}
                className="card-glow text-center group animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-primary-foreground font-bold">
                    {skill.charAt(0)}
                  </span>
                </div>
                <h3 className="text-foreground font-medium">
                  {skill}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-8">
            Continuous{' '}
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              Learning
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            As a passionate beginner, I'm constantly expanding my skillset. Every project is an opportunity 
            to learn something new and push the boundaries of my creativity.
          </p>
          <div className="inline-flex items-center gap-2 text-primary">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="font-medium">Currently exploring motion graphics and 3D design</span>
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;