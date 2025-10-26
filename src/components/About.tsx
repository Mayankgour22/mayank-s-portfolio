import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            About <span className="gradient-text">Me</span>
          </h2>
          
          <Card className="p-8 bg-card border-border backdrop-blur-sm animate-slide-up">
            <div className="space-y-6 text-lg text-muted-foreground">
             <p>
  I’m a creative developer driven by the challenge of building digital products that are both visually appealing 
  and technically sound. I bridge design and functionality to create intuitive user experiences on the web.
</p>

<p>
  From front-end aesthetics to back-end logic, I strive to write code that’s clean, scalable, 
  and built for long-term growth — using the power of the MERN stack.
</p>

<p>
  Beyond development, I love exploring new tech trends, sharing knowledge, and experimenting with 
  ideas that push the boundaries of what’s possible online.
</p>

            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
