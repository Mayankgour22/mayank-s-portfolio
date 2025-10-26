import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { Mail, Phone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      
      <footer className="py-12 border-t border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold gradient-text mb-4">Mayank Gour</h3>
              <p className="text-muted-foreground">
                MERN Stack Developer crafting beautiful web experiences
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a>
                <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</a>
                <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="flex flex-col gap-2 text-muted-foreground">
                <a href="mailto:your.email@example.com" className="hover:text-primary transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  gourmayank54@gmail.com
                </a>
                <a href="tel:+1234567890" className="hover:text-primary transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +91 9165357106
                </a>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-border text-muted-foreground">
            <p>© 2025 Mayank. Built with React.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
