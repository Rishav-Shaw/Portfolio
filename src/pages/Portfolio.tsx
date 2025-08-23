import Navigation from '@/components/Navigation';
import { ExternalLink, Eye, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<{image: string, title: string} | null>(null);
  const navigate = useNavigate();

  const categories = ['All', 'Logos', 'Posters', 'Thumbnails', 'Brand Identity'];

  const projects = [
    {
      id: 1,
      title: 'Tech Startup Logo',
      category: 'Logos',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop',
      description: 'Modern logo design for a tech startup',
      tags: ['Logo', 'Branding', 'Tech']
    },
    {
      id: 2,
      title: 'Music Festival Poster',
      category: 'Posters',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
      description: 'Eye-catching poster for summer music festival',
      tags: ['Poster', 'Event', 'Music']
    },
    {
      id: 3,
      title: 'YouTube Thumbnail Pack',
      category: 'Thumbnails',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      description: 'Engaging thumbnails for tech YouTube channel',
      tags: ['Thumbnail', 'YouTube', 'Tech']
    },
    {
      id: 4,
      title: 'Restaurant Brand Identity',
      category: 'Brand Identity',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
      description: 'Complete brand package for local restaurant',
      tags: ['Branding', 'Restaurant', 'Identity']
    },
    {
      id: 5,
      title: 'Coffee Shop Logo',
      category: 'Logos',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop',
      description: 'Warm and inviting logo for coffee shop',
      tags: ['Logo', 'Coffee', 'Hospitality']
    },
    {
      id: 6,
      title: 'Gaming Thumbnails',
      category: 'Thumbnails',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
      description: 'High-energy thumbnails for gaming content',
      tags: ['Thumbnail', 'Gaming', 'YouTube']
    }
  ];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            My{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Portfolio
            </span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            A showcase of my creative work and design evolution. Each project represents 
            passion, dedication, and a commitment to visual excellence.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg'
                    : 'bg-card border border-border/30 text-muted-foreground hover:text-foreground hover:border-primary/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="card-glass group cursor-pointer animate-slide-up hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setSelectedImage({image: project.image, title: project.title})}
                        className="p-3 bg-primary/20 backdrop-blur-sm rounded-full text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <Eye size={20} />
                      </button>
                      <button className="p-3 bg-primary/20 backdrop-blur-sm rounded-full text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-background-secondary/30">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-6">
            Like What You{' '}
            <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
              See?
            </span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's collaborate on your next project and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="btn-hero"
              onClick={() => navigate('/contact')}
            >
              Start a Project
            </button>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] animate-scale-in">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 z-10 p-2 bg-background border border-border rounded-full text-foreground hover:bg-card transition-colors"
            >
              <X size={20} />
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;