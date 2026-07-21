"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code2, Layers, Sparkles, Zap, FileText, Mail, Github, Linkedin, BrainCircuit, Globe, Cloud, Wrench, Terminal, Database, Server, Cpu, Briefcase, GraduationCap, ExternalLink, ChevronDown, ChevronUp, Send } from "lucide-react";
import { projects } from "@/data/projects";
import Section from "@/components/Section";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Tag from "@/components/Tag";

const roles = ["AI/ML Engineer", "MERN Stack Developer", "NLP & LLM Builder"];

const experiences = [
  {
    title: "AI-Focused Software Engineering Intern",
    company: "Arbisoft",
    date: "2026",
    icon: Briefcase,
    bullets: [
      "Selected for a competitive 2-month AI-Focused Internship combining full-stack engineering with agentic AI development",
      "Built an end-to-end full-stack Notes application using Next.js 16, React 19, TypeScript, and Django REST API with JWT authentication",
      "Developed advanced agentic AI features: research agent with web-search, custom MCP server, and supervisor/worker multi-agent orchestration",
      "Designed and built a self-proposed, end-to-end AI application as the program's capstone project"
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Django REST Framework", "JWT", "MCP", "multi-agent systems"]
  },
  {
    title: "Web Developer (Internship)",
    company: "MSN Academy",
    date: "",
    icon: Briefcase,
    bullets: [
      "Frontend developer on the team building the official MSN Academy website",
      "Built responsive UI using React.js and Tailwind CSS"
    ],
    tags: ["React.js", "Tailwind CSS"]
  },
  {
    title: "Teaching Assistant",
    company: "FAST NUCES",
    date: "",
    icon: GraduationCap,
    bullets: [
      "Courses: Programming Fundamentals, Digital Logic Design (DLD)",
      "Guided 200+ students through course material",
      "Conducted doubt-clearing sessions",
      "Checked quizzes and assignments to ensure fair evaluation and academic support"
    ],
    tags: []
  }
];

const skillCategories = [
  {
    title: "AI / ML / NLP",
    icon: BrainCircuit,
    skills: [
      "PyTorch", "TensorFlow", "Hugging Face Transformers", "OpenAI APIs", "Gemini API",
      "LLM/RAG systems", "Computer Vision (CNNs, Transfer Learning, Grad-CAM)",
      "NLP (BERT, T5, BART, Seq2Seq, SentencePiece)", "Vector Databases (ChromaDB)",
      "Sentence Embeddings", "Agentic AI (research agents, tool-call hooks/observability, custom MCP servers, multi-agent orchestration with supervisor + worker agents, request tracing)"
    ]
  },
  {
    title: "Web Development (MERN + more)",
    icon: Globe,
    skills: [
      "React.js", "Next.js (incl. Next.js 16 / React 19)", "TypeScript", "Node.js", "Express.js",
      "Django", "Django REST Framework", "Tailwind CSS", "Redux Toolkit", "MongoDB",
      "Mongoose", "REST APIs", "JWT Auth (incl. role-based access control)", "Socket.io"
    ]
  }
];

const getSkillIcon = (skill) => {
  const s = skill.toLowerCase();
  if (s.includes("python") || s.includes("django") || s.includes("script")) return <Terminal size={14} />;
  if (s.includes("database") || s.includes("mongodb") || s.includes("sqlite") || s.includes("chromadb")) return <Database size={14} />;
  if (s.includes("api") || s.includes("node") || s.includes("express") || s.includes("nestjs")) return <Server size={14} />;
  if (s.includes("react") || s.includes("next") || s.includes("tailwind") || s.includes("css")) return <Code2 size={14} />;
  if (s.includes("aws") || s.includes("cloud") || s.includes("vercel") || s.includes("docker") || s.includes("render") || s.includes("railway")) return <Cloud size={14} />;
  if (s.includes("ai") || s.includes("llm") || s.includes("ml") || s.includes("nlp") || s.includes("pytorch") || s.includes("tensorflow") || s.includes("hugging") || s.includes("vision")) return <Cpu size={14} />;
  return null;
};

const ProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="flex flex-col overflow-hidden p-0 group">
      <div className="p-6 sm:p-8 flex flex-col flex-1">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-sm font-medium text-accent mt-1">{project.subtitle}</p>
            )}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a 
              href={project.githubUrl} 
              target={project.githubUrl === "#" ? undefined : "_blank"} 
              rel={project.githubUrl === "#" ? undefined : "noopener noreferrer"} 
              className="p-2 rounded-full border border-border text-muted hover:text-foreground hover:border-accent/30 hover:bg-accent/10 transition-colors"
            >
              <Github size={18} />
            </a>
            <a 
              href={project.liveUrl} 
              target={project.liveUrl === "#" ? undefined : "_blank"} 
              rel={project.liveUrl === "#" ? undefined : "noopener noreferrer"} 
              className="p-2 rounded-full border border-border text-muted hover:text-foreground hover:border-accent/30 hover:bg-accent/10 transition-colors"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <Tag key={tag} variant="outline" className="text-[11px] py-1 px-2.5 hover:-translate-y-0.5 hover:bg-accent/10 hover:text-accent hover:border-accent/30 transition-all cursor-default">
              {tag}
            </Tag>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-border">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            {isExpanded ? (
              <>Hide Highlights <ChevronUp size={16} /></>
            ) : (
              <>View Highlights <ChevronDown size={16} /></>
            )}
          </button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <ul className="mt-4 space-y-2 text-sm text-muted leading-relaxed list-disc list-outside ml-4 marker:text-accent/50">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
};

const CompactProjectCard = ({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className="flex flex-col p-5 sm:p-6 group h-full">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
        <div>
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-foreground group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          {project.subtitle && (
            <p className="text-xs font-medium text-accent mt-0.5">{project.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a 
            href={project.githubUrl} 
            target={project.githubUrl === "#" ? undefined : "_blank"} 
            rel={project.githubUrl === "#" ? undefined : "noopener noreferrer"} 
            className="p-1.5 rounded-full border border-border text-muted hover:text-foreground hover:border-accent/30 hover:bg-accent/10 transition-colors"
          >
            <Github size={16} />
          </a>
          <a 
            href={project.liveUrl} 
            target={project.liveUrl === "#" ? undefined : "_blank"} 
            rel={project.liveUrl === "#" ? undefined : "noopener noreferrer"} 
            className="p-1.5 rounded-full border border-border text-muted hover:text-foreground hover:border-accent/30 hover:bg-accent/10 transition-colors"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
      
      <p className="text-sm text-muted leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
        {project.tags.map((tag) => (
          <Tag key={tag} variant="outline" className="text-[10px] py-0.5 px-2">
            {tag}
          </Tag>
        ))}
      </div>

      <div className="pt-3 border-t border-border mt-auto">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent/80 transition-colors"
        >
          {isExpanded ? (
            <>Hide Highlights <ChevronUp size={14} /></>
          ) : (
            <>View Highlights <ChevronDown size={14} /></>
          )}
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <ul className="mt-3 space-y-1.5 text-xs text-muted leading-relaxed list-disc list-outside ml-4 marker:text-accent/50">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
};

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeProjectFilter, setActiveProjectFilter] = useState("All");

  const projectCategories = ["All", ...new Set(projects.flatMap(p => p.categories || []))];
  
  const filteredProjects = projects.filter(p => 
    activeProjectFilter === "All" || (p.categories && p.categories.includes(activeProjectFilter))
  );
  
  const featuredProjects = filteredProjects.filter(p => p.featured);
  const otherProjects = filteredProjects.filter(p => !p.featured);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Background grid/glow effects */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="glow-dot -top-20 -left-20" />
        <div className="glow-dot -bottom-20 -right-20" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-6 mt-16 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm text-accent">
              <Sparkles size={14} />
              <span>Available for work</span>
            </div>

            <h1 className="font-heading text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient">Barira Aurangzaib</span>
            </h1>

            <div className="mt-4 h-12 overflow-hidden text-2xl font-medium text-foreground md:text-3xl font-heading">
              <AnimatePresence mode="wait">
                <motion.div
                  key={roleIndex}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -40, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-accent"
                >
                  {roles[roleIndex]}
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              Computer Science graduate passionate about building practical AI/ML systems and scalable full-stack web applications.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<ArrowRight size={18} />}
              >
                View Projects
              </Button>

              <Button variant="ghost" size="lg" href="#contact">
                Contact Me
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center gap-4 text-muted">
              <a href="https://github.com/bariraazaib" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors p-2 hover:bg-surface-elevated rounded-xl">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/barira-aurangzaib/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors p-2 hover:bg-surface-elevated rounded-xl">
                <Linkedin size={24} />
              </a>
              <a href="mailto:bariraaurangzaib@gmail.com" className="hover:text-foreground transition-colors p-2 hover:bg-surface-elevated rounded-xl">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="h-10 w-6 rounded-full border-2 border-muted/30 flex items-start justify-center p-1.5">
            <motion.div
              className="h-2 w-1.5 rounded-full bg-accent"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ─── About Section ─── */}
      <Section
        id="about"
        title="About Me"
      >
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-4 text-base leading-relaxed text-muted md:text-lg"
          >
            <p>
              Computer Science graduate from <strong className="font-medium" style={{color: '#fa9285'}}>FAST National University of Computer and Emerging Sciences</strong> (2022–2026) with a strong interest in AI/ML and MERN-stack development, focused on building practical and scalable solutions.
            </p>
            <p>
              Hands-on experience developing multiple LLM-based applications, GPT-powered tools, and machine learning systems using <strong className="font-medium" style={{color: '#fa9285'}}>PyTorch, TensorFlow, and OpenAI APIs</strong>.
            </p>
            <p>
              Also experienced building and deploying responsive web applications using <strong className="font-medium" style={{color: '#fa9285'}}>React, Next.js, Node.js</strong>, and cloud platforms like AWS and Vercel. Work includes automation scripts, NLP-based tools, and intelligent systems such as flashcard generators and AI-assisted compilers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Profile Photo */}
            <div className="relative h-72 w-full max-w-sm overflow-hidden rounded-2xl bg-surface-elevated/50 backdrop-blur-md border border-border md:h-80 shadow-2xl shadow-black/20 group">
              <img 
                src="/profile.jpeg" 
                alt="Barira Aurangzaib" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ─── Skills Section ─── */}
      <Section
        id="skills"
        title="Skills & Technologies"
        subtitle="Tools and frameworks I use to build scalable solutions."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <Card key={category.title} className="flex flex-col h-full">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <category.icon size={20} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <Tag 
                    key={skill} 
                    variant="default" 
                    className="hover:-translate-y-0.5 hover:bg-accent/20 transition-all duration-300 shadow-sm cursor-default"
                  >
                    {getSkillIcon(skill)}
                    {skill}
                  </Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* ─── Experience Section ─── */}
      <Section
        id="experience"
        title="Experience"
        subtitle="Where I've worked and what I've built."
      >
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="relative w-full"
            >
              {/* Timeline Icon */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-4 flex items-center justify-center w-10 h-10 rounded-full border border-accent/20 bg-surface-elevated text-accent shadow-sm z-10">
                <exp.icon size={18} />
              </div>

              {/* Content Card */}
              <div className={`ml-14 md:ml-0 w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] ${index % 2 === 1 ? 'md:ml-auto' : ''}`}>
                <Card>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        {exp.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">{exp.company}</p>
                    </div>
                    {exp.date && (
                      <span className="text-xs font-medium text-muted/80 whitespace-nowrap bg-surface-elevated border border-border px-2 py-1 rounded-md">
                        {exp.date}
                      </span>
                    )}
                  </div>
                  
                  <ul className="space-y-2 text-sm text-muted leading-relaxed list-disc list-outside ml-4 marker:text-accent/50">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>

                  {exp.tags && exp.tags.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.tags.map(tag => (
                        <Tag key={tag} variant="outline" className="text-[11px] py-0.5 px-2 hover:-translate-y-0.5 transition-all">
                          {tag}
                        </Tag>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─── Projects Section ─── */}
      <Section
        id="projects"
        title="Projects"
        subtitle="A selection of my recent work."
      >
        {/* Filter System */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {projectCategories.map(category => (
            <button
              key={category}
              onClick={() => setActiveProjectFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeProjectFilter === category
                  ? "bg-accent text-accent-foreground shadow-md shadow-accent/20"
                  : "bg-surface-elevated text-muted hover:text-foreground hover:bg-surface-elevated/80 border border-border"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="space-y-12">
          {/* Featured Projects (Large Cards) */}
          {featuredProjects.length > 0 && (
            <div className="grid gap-8">
              {featuredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          )}

          {/* Other Projects (Compact Cards) */}
          {otherProjects.length > 0 && (
            <div>
              {featuredProjects.length > 0 && (
                <h3 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center gap-2 border-t border-border pt-8">
                  <Layers size={20} className="text-accent" />
                  More Projects
                </h3>
              )}
              <div className="grid gap-6 md:grid-cols-2">
                {otherProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="h-full"
                  >
                    <CompactProjectCard project={project} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted">No projects found for this category.</p>
            </div>
          )}
        </div>
      </Section>

      {/* ─── Education Section ─── */}
      <Section
        id="education"
        title="Education"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 text-accent shrink-0 border border-accent/20">
                <GraduationCap size={28} />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-1">
                  <h3 className="text-xl font-heading font-semibold text-foreground">
                    BS Computer Science
                  </h3>
                  <span className="text-xs font-medium text-muted/80 whitespace-nowrap bg-surface-elevated border border-border px-2.5 py-1 rounded-md">
                    2022 – 2026
                  </span>
                </div>
                <p className="text-base" style={{color: '#fa9285'}}>
                  FAST National University of Computer and Emerging Sciences (FAST-NUCES)
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </Section>

      {/* ─── Contact Section ─── */}
      <Section
        id="contact"
        title="Get in Touch"
        subtitle="Have a project in mind? Let's build something together."
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-heading font-semibold text-foreground mb-4">
                Let's Connect
              </h3>
              <p className="text-muted leading-relaxed max-w-md">
                I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
            </div>

            <div className="space-y-4">
              <a href="mailto:bariraaurangzaib@gmail.com" className="flex items-center gap-4 text-muted hover:text-accent transition-colors w-fit group">
                <div className="p-3 rounded-full bg-surface-elevated border border-border group-hover:border-accent/30 group-hover:bg-accent/10 transition-colors">
                  <Mail size={20} />
                </div>
                <span className="font-medium">bariraaurangzaib@gmail.com</span>
              </a>
              <a href="https://github.com/bariraazaib" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors w-fit group">
                <div className="p-3 rounded-full bg-surface-elevated border border-border group-hover:border-accent/30 group-hover:bg-accent/10 transition-colors">
                  <Github size={20} />
                </div>
                <span className="font-medium">github.com/bariraazaib</span>
              </a>
              <a href="https://www.linkedin.com/in/barira-aurangzaib/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors w-fit group">
                <div className="p-3 rounded-full bg-surface-elevated border border-border group-hover:border-accent/30 group-hover:bg-accent/10 transition-colors">
                  <Linkedin size={20} />
                </div>
                <span className="font-medium">linkedin.com/in/barira-aurangzaib</span>
              </a>
            </div>


          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-6 sm:p-8">
              <form action="https://formspree.io/f/mlgqldok" method="POST" className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-y min-h-[120px]"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full justify-center">
                  <Send size={18} className="mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
