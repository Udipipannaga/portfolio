import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Palette,
  Rocket,
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
} from "lucide-react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string | null;
  demo?: string | null;
};

const INSTAGRAM_HANDLE = "adithya_krishna_23";
const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
const WHATSAPP_URL = "https://wa.me/917036625247";
const CONTACT_PHONE_DISPLAY = "+91 7036625247";
const CONTACT_PHONE_URL = "tel:+917036625247";

const SOCIAL_LINKS = {
  github: "https://github.com/Udipipannaga",
  linkedin: "https://www.linkedin.com/in/udipi-pannaga-sai-krishna-adithya-3a6ab624a/",
  instagram: INSTAGRAM_URL,
  whatsapp: WHATSAPP_URL,
} as const;

interface PortfolioContentProps {
  onBack: () => void;
}

export function PortfolioContent({ onBack }: PortfolioContentProps) {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const projects: Project[] = [
    {
      title: "ISRO VSSC Project",
      description: "Worked on a confidential project at Indian Space Research Organisation, Vikram Sarabhai Space Centre. Details are under non-disclosure agreement.",
      tags: ["Confidential", "ISRO", "Space Technology"],
      github: null,
      demo: null,
    },
    {
      title: "Astrammaie.com",
      description: "A fully functional website showcasing innovative web development and design capabilities with modern technologies and user experience.",
      tags: ["Web Development", "Full Stack", "UI/UX"],
      github: null,
      demo: "https://astrammaie.com",
    },
    {
      title: "Crypto Jacking Malware Detection System",
      description: "College project focused on detecting and preventing cryptojacking attacks using machine learning algorithms and real-time monitoring techniques.",
      tags: ["Machine Learning", "Cybersecurity", "Python", "Detection System"],
      github: "https://github.com/Udipipannaga",
      demo: null,
    },
  ];

  const skills = [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Next.js"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
    },
    {
      category: "Tools",
      items: ["Git", "Docker", "Figma", "AWS", "CI/CD"],
    },
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/50 backdrop-blur-md border-b border-white/10 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white hover:text-white/80"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Solar System
            </Button>

            <div className="hidden md:flex items-center gap-6">
              {["home", "about", "projects", "skills", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-white/80 hover:text-white transition-colors capitalize ${
                    activeSection === section ? "text-white" : ""
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <Github className="h-5 w-5 text-white" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin className="h-5 w-5 text-white" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram profile"
                >
                  <Instagram className="h-5 w-5 text-white" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp chat">
                  <MessageCircle className="h-5 w-5 text-white" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16">
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-600 flex items-center justify-center text-6xl">
              ☀️
            </div>
            <p className="text-white/60">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl text-white">Udipi Pannaga Sai Krishna Adithya</h1>
            <h2 className="text-2xl md:text-4xl text-white/80">
              Web Designer & Software Engineer
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Crafting digital experiences that are out of this world.
              From space research at ISRO to cybersecurity and innovative web solutions.
            </p>
            <div className="flex items-center justify-center gap-4 pt-6">
              <Button onClick={() => scrollToSection("contact")} size="lg">
                Get In Touch
              </Button>
              <Button
                onClick={() => scrollToSection("projects")}
                variant="outline"
                size="lg"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                View Projects
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl text-white text-center mb-12">About Me</h2>
            <p className="text-white/70 text-center max-w-2xl mx-auto mb-12">
              A passionate developer with experience in space technology, cybersecurity, and web development.
              I've had the privilege of working on confidential projects at ISRO VSSC and creating innovative
              solutions in malware detection and web applications.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Code2,
                  title: "Clean Code",
                  description: "Writing maintainable and efficient code is my priority.",
                },
                {
                  icon: Palette,
                  title: "Creative Design",
                  description: "Bringing ideas to life with innovative solutions.",
                },
                {
                  icon: Rocket,
                  title: "Fast Delivery",
                  description: "Meeting deadlines without compromising quality.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={index} className="bg-white/5 border-white/10">
                    <CardContent className="pt-6 text-center">
                      <div className="inline-flex p-3 rounded-full bg-yellow-500/20 mb-4">
                        <Icon className="h-6 w-6 text-yellow-400" />
                      </div>
                      <h3 className="text-xl text-white mb-2">{item.title}</h3>
                      <p className="text-white/60">{item.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl text-white text-center mb-4">Featured Projects</h2>
            <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
              A showcase of my recent work and creative explorations.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <Card key={index} className="bg-white/5 border-white/10 overflow-hidden flex flex-col">
                  <div className="aspect-video bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                    <Code2 className="h-16 w-16 text-white/50" />
                  </div>
                  <CardHeader>
                    <h3 className="text-xl text-white">{project.title}</h3>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-white/60 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="bg-white/10 text-white">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="gap-2 flex-wrap">
                    {project.github ? (
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1 bg-white/5 border-white/10 text-white hover:bg-white/10"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    ) : null}
                    {project.demo ? (
                      <Button size="sm" asChild className="flex-1">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    ) : null}
                    {!project.github && !project.demo ? (
                      <span className="text-sm text-white/60">Details available upon request.</span>
                    ) : null}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl text-white text-center mb-4">Skills & Technologies</h2>
            <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {skills.map((category, index) => (
                <Card key={index} className="bg-white/5 border-white/10">
                  <CardContent className="pt-6">
                    <h3 className="text-xl text-white mb-4">{category.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="border-white/20 text-white">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl text-white text-center mb-4">Get In Touch</h2>
            <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
              Have a project in mind? Reach out through any of the channels below and let's create something amazing.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white/5 border-white/10">
                <CardHeader>
                  <h3 className="text-xl text-white">Connect Instantly</h3>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button
                      asChild
                      className="w-full"
                    >
                      <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        WhatsApp
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                      asChild
                    >
                      <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                        <Instagram className="h-4 w-4 mr-2" />
                        Instagram
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                      asChild
                    >
                      <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="h-4 w-4 mr-2" />
                        LinkedIn
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                      asChild
                    >
                      <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="pt-6">
                    <h3 className="text-xl text-white mb-4">Contact Information</h3>
                    <div className="space-y-4">
                      <a href="mailto:udipi.adithya@gmail.com" className="flex items-start gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="p-2 rounded-full bg-yellow-500/20">
                          <Mail className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">Email</p>
                          <p className="text-white">udipi.adithya@gmail.com</p>
                        </div>
                      </a>
                      <a href={CONTACT_PHONE_URL} className="flex items-start gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="p-2 rounded-full bg-yellow-500/20">
                          <Phone className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">Phone</p>
                          <p className="text-white">{CONTACT_PHONE_DISPLAY}</p>
                        </div>
                      </a>
                      <div className="flex items-start gap-4 p-2">
                        <div className="p-2 rounded-full bg-yellow-500/20">
                          <MapPin className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">Location</p>
                          <p className="text-white">Bangalore, India</p>
                        </div>
                      </div>
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="p-2 rounded-full bg-yellow-500/20">
                          <MessageCircle className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">WhatsApp</p>
                          <p className="text-white">{CONTACT_PHONE_DISPLAY}</p>
                        </div>
                      </a>
                      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className="p-2 rounded-full bg-yellow-500/20">
                          <Instagram className="h-5 w-5 text-yellow-400" />
                        </div>
                        <div>
                          <p className="text-white/60 text-sm">Instagram</p>
                          <p className="text-white">@{INSTAGRAM_HANDLE}</p>
                        </div>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 bg-black/30">
        <div className="container mx-auto px-4 text-center text-white/60">
          <p>© {new Date().getFullYear()} Udipi Pannaga Sai Krishna Adithya. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}