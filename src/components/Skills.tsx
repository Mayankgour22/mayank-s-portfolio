import { Card } from "@/components/ui/card";
import { Code2, Palette, Database, Zap, Globe, Boxes } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "React, TypeScript, javascript, Tailwind CSS, HTML",
  },
  {
    icon: Database,
    title: "Backend Development",
    description: "Node.js, Express,MongoDB",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Figma, Adobe XD, Responsive Design",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimization, SEO, Web Vitals",
  },
  {
    icon: Globe,
    title: "Web Technologies",
    description: "REST APIs, JWT Authentication, WebSockets , Razorpay , stripe ",
  },
  {
    icon: Boxes,
    title: "DevOps",
    description: "Experience with CI/CD, Docker, GitHub Actions, PM2, and cloud deployment on AWS, Render, and Vercel"
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          My <span className="gradient-text">Skills</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border card-hover cursor-pointer group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <skill.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{skill.title}</h3>
                <p className="text-muted-foreground">{skill.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
