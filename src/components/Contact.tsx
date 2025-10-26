import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <Card className="p-8 bg-card border-border backdrop-blur-sm">
            <p className="text-lg text-muted-foreground mb-8">
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            {/* ===== Buttons Section ===== */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              {/* Email Button */}
              <a
                href="mailto:gourmayank54@gmail.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/50 text-lg font-medium transition-all duration-200"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Me
              </a>

              {/* Resume Button */}
             <a
  href="/MayankGourfinalResume(2).pdf"
  download="MayankGour_Resume.pdf"
  className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-primary/50 hover:bg-primary/10 text-lg font-medium transition-all duration-200"
>
  <FileDown className="w-5 h-5 mr-2" />
  Download Resume
</a>
            </div>

            {/* ===== Social Links ===== */}
            <div className="flex justify-center gap-6">
              {/* GitHub */}
              <a
                href="https://github.com/Mayankgour22"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors duration-200"
              >
                <Github className="w-6 h-6" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/mayank-gour-413a1b24a"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors duration-200"
              >
                <Linkedin className="w-6 h-6" />
              </a>

              {/* Email Icon */}
              <a
                href="mailto:gourmayank54@gmail.com"
                className="hover:text-primary transition-colors duration-200"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
