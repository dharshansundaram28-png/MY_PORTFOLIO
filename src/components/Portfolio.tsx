import { useEffect, useState, type FormEvent } from "react";
import {
  Download, Mail, Github, Linkedin, ArrowRight, ExternalLink,
  Code2, Database, Cloud, Server, Layers, Wrench, GraduationCap,
  Rocket, Sparkles, Send, MapPin, Menu, X, CheckCircle2,
} from "lucide-react";
import profileImg from "@/assets/dharshan-profile.png";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function useTypewriter(words: string[], speed = 90, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        const next = w.slice(0, text.length + 1);
        setText(next);
        if (next === w) setTimeout(() => setDel(true), pause);
      } else {
        const next = w.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDel(false); setI(i + 1); }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);
  return text;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Portfolio() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden">
      <Toaster theme="dark" />
      <Nav active={active} open={open} setOpen={setOpen} />
      <Hero />
      <About />
      <Education />
      <Experience />
      <Skills />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav({ active, open, setOpen }: { active: string; open: boolean; setOpen: (v: boolean) => void }) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo("home")} className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-primary shadow-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </span>
          <span className="text-gradient">Dharshan.S</span>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className={`px-4 py-2 text-sm rounded-full transition-all ${
                active === n.id ? "text-foreground bg-white/10" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
          className="hidden md:inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium shadow-glow hover:scale-105 transition-transform"
        >
          Let's Talk <ArrowRight className="w-4 h-4" />
        </a>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-border/40 animate-fade-up">
          <div className="px-6 py-4 flex flex-col gap-2">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => { scrollTo(n.id); setOpen(false); }}
                className="text-left px-4 py-3 rounded-lg hover:bg-white/5 text-sm"
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const typed = useTypewriter([
    "Full Stack Web Developer",
    "Cloud Computing Enthusiast",
    "React & Node.js Builder",
    "Problem Solver",
  ]);
  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28">
      <FloatingBlobs />
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center relative">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs text-muted-foreground mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-glow-pulse" /> Open to internships & entry-level roles
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
            Hello, I'm <span className="text-gradient">Dharshan S</span>
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl text-muted-foreground font-medium">
              <span className="cursor-blink">{typed}</span>
            </span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-xl leading-relaxed">
            I build modern, responsive, and scalable web applications. Passionate about
            learning new technologies and turning ideas into practical digital solutions
            through continuous learning and hands-on projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-glow hover:scale-105 transition-transform">
              <Download className="w-4 h-4" /> Download Resume
            </a>
            <button onClick={() => scrollTo("projects")} className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
              View Projects <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium border border-border hover:border-primary/50 transition-colors">
              Contact Me
            </button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { n: "3+", l: "Projects" },
              { n: "10+", l: "Tech Stack" },
              { n: "2027", l: "Graduating" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-2xl font-bold text-gradient">{s.n}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end animate-fade-up">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-primary rounded-full blur-3xl opacity-40 animate-glow-pulse" />
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-primary p-1 shadow-glow">
              <div className="w-full h-full rounded-full overflow-hidden bg-background grid place-items-end">
                <img src={profileImg} alt="Dharshan S" width={768} height={896} className="w-full h-full object-cover object-top" />
              </div>
            </div>
            <div className="absolute -top-4 -right-4 glass px-4 py-3 rounded-2xl animate-float">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-xs text-muted-foreground">Stack</div>
                  <div className="text-sm font-semibold">MERN + Cloud</div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-2 -left-4 glass px-4 py-3 rounded-2xl animate-float" style={{ animationDelay: "1.5s" }}>
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-accent" />
                <div>
                  <div className="text-xs text-muted-foreground">Status</div>
                  <div className="text-sm font-semibold">Fresher · Eager</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingBlobs() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
    </div>
  );
}

function SectionHead({ tag, title, sub }: { tag: string; title: string; sub?: string }) {
  return (
    <div className="text-center mb-14">
      <span className="text-xs tracking-[0.3em] uppercase text-primary font-semibold">{tag}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">
        {title.split(" ").map((w, i, a) =>
          i === a.length - 1 ? <span key={i} className="text-gradient"> {w}</span> : <span key={i}>{i ? " " : ""}{w}</span>
        )}
      </h2>
      {sub && <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{sub}</p>}
    </div>
  );
}

function About() {
  const qualities = ["Problem Solving", "Continuous Learning", "Team Collaboration", "Adaptability", "Passion for Tech", "Practical Solutions"];
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="About Me" title="Building solutions, not just code" sub="A motivated B.E. student turning curiosity into shipped projects." />
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="glass p-8 rounded-3xl">
            <p className="text-muted-foreground leading-relaxed">
              I'm a Bachelor of Engineering student at <span className="text-foreground font-medium">Shree Venkateshwara Hi-Tech Engineering College</span>,
              graduating in <span className="text-foreground font-medium">2027</span>. My objective is to become a skilled software engineer specializing in
              Full Stack Development while continuously expanding my knowledge in cloud technologies.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I love bridging design and engineering — building interfaces that feel great and backends that scale.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" /> India · Available remotely
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {qualities.map((q) => (
              <div key={q} className="glass rounded-2xl p-5 flex items-center gap-3 hover:border-primary/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-medium">{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Education" title="Academic Journey" />
        <div className="max-w-2xl mx-auto glass rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
          <div className="flex items-start gap-4 relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-primary grid place-items-center shadow-glow shrink-0">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl font-bold">Bachelor of Engineering (B.E.)</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                  Currently Pursuing
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">Shree Venkateshwara Hi-Tech Engineering College</p>
              <p className="mt-1 text-sm text-primary">Expected Graduation · 2027</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const items = [
    { t: "Hands-on Projects", d: "Built full-stack apps end-to-end across the MERN stack." },
    { t: "Self-Learning", d: "Continuously exploring new frameworks, patterns, and tools." },
    { t: "Cloud Foundations", d: "Learning AWS basics to deploy and scale modern apps." },
    { t: "Portfolio Development", d: "Crafting projects that solve real, practical problems." },
  ];
  return (
    <section id="experience" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Experience" title="Fresher with momentum" sub="Eager to contribute to real-world projects while continuously improving technical and professional skills." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((i) => (
            <div key={i.t} className="glass rounded-2xl p-6 hover:-translate-y-1 transition-transform">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center shadow-glow mb-4">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-semibold">{i.t}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{i.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const groups = [
    { icon: Code2, title: "Languages", items: ["Python", "Java", "C (Basics)", "C++ (Basics)"] },
    { icon: Layers, title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"] },
    { icon: Server, title: "Backend", items: ["Flask", "Node.js", "Express.js"] },
    { icon: Database, title: "Databases", items: ["MySQL", "MongoDB"] },
    { icon: Cloud, title: "Cloud", items: ["AWS (Basics)"] },
    { icon: Wrench, title: "Tools & Platforms", items: ["Git", "GitHub", "VS Code", "Eclipse", "Netlify"] },
  ];
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Technical Skills" title="Tools I work with" sub="A growing toolkit spanning frontend, backend, databases, and cloud." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div key={g.title} className="glass rounded-2xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all group">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary grid place-items-center shadow-glow group-hover:scale-110 transition-transform">
                  <g.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-lg">{g.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const items = [
    "Responsive Website Development",
    "Frontend Development",
    "Backend Development",
    "REST API Development",
    "Database Integration",
    "Modern Web Application Development",
  ];
  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Services" title="Full Stack Web Development" sub="What I can help you build, end to end." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((s, idx) => (
            <div key={s} className="glass rounded-3xl p-7 relative overflow-hidden group hover:-translate-y-1 transition-transform">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-5xl font-bold text-gradient opacity-30">0{idx + 1}</div>
              <h3 className="mt-3 text-lg font-semibold">{s}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Clean code, scalable architecture, and a focus on great user experience.
              </p>
              <ArrowRight className="mt-5 w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const items = [
    {
      title: "Uber Customer Management System",
      desc: "A web app to manage users with authentication, profiles, and CRUD operations behind a clean, friendly interface.",
      tech: ["HTML", "CSS", "JavaScript", "Flask", "MySQL"],
      gradient: "from-violet-500/30 to-indigo-500/30",
      link: "https://github.com/dharshansundaram28-png/Uber_Customer_Management",
    },
    {
      title: "Task Management System",
      desc: "A productivity app to create, organize, and monitor tasks for smoother workflow management.",
      tech: ["React", "Express.js", "MongoDB", "JavaScript"],
      gradient: "from-sky-500/30 to-cyan-500/30",
      link: "https://github.com/dharshansundaram28-png/TASK-MANAGEMENT-SYSTEM",
    },
    {
      title: "E-Commerce Website",
      desc: "Modern shopping platform with product listings, responsive layouts, and a smooth cart experience.",
      tech: ["React", "Node.js", "Express.js", "MongoDB"],
      gradient: "from-fuchsia-500/30 to-purple-500/30",
      link: "https://github.com/dharshansundaram28-png/E-Commerce-Website",
    },
  ];
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Projects" title="Selected Work" sub="A few projects that showcase how I think and build." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((p) => (
            <article key={p.title} className="glass rounded-3xl overflow-hidden group hover:-translate-y-2 transition-all flex flex-col h-full">
              <div className={`relative h-44 bg-gradient-to-br ${p.gradient} grid place-items-center overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_50%)]" />
                <Code2 className="w-16 h-16 text-white/80 group-hover:scale-110 transition-transform" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-5 inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all self-start"
                >
                  <Github className="w-4 h-4" /> View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSubmitting(true);
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        "service_qnu8d1y",
        "template_l0yg2m7",
        {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          subject: String(fd.get("subject") ?? ""),
          message: String(fd.get("message") ?? ""),
        },
        { publicKey: "Gj8Mloiq7LUocXN7u" },
      );
      toast.success("Message sent! I'll get back to you soon.");
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to send. Please try again or email me directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead tag="Contact" title="Let's build something together" sub="Open to internships, freelance work, and entry-level roles." />
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
          <div className="space-y-4">
            <a href="mailto:dharshansundaram28@gmail.com" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-colors block">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">Email</div>
                <div className="font-medium truncate">dharshansundaram28@gmail.com</div>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/dharshan-s-6415512b9" target="_blank" rel="noopener noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-colors block">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow shrink-0">
                <Linkedin className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">LinkedIn</div>
                <div className="font-medium truncate">Dharshan S</div>
              </div>
            </a>
            <a href="https://github.com/dharshansundaram28-png" target="_blank" rel="noreferrer" className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/50 transition-colors block">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center shadow-glow shrink-0">
                <Github className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">GitHub</div>
                <div className="font-medium truncate">dharshansundaram28-png</div>
              </div>
            </a>
            <a href="#" className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-glow hover:scale-105 transition-transform">
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </div>
          <form onSubmit={onSubmit} className="glass rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field name="name" label="Name" placeholder="Your name" />
              <Field name="email" type="email" label="Email" placeholder="you@example.com" />
            </div>
            <Field name="subject" label="Subject" placeholder="What's this about?" />
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Message</label>
              <textarea required name="message" rows={5} placeholder="Tell me about your project or opportunity..."
                className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary/60 transition-colors resize-none" />
            </div>
            <button disabled={submitting} className="w-full inline-flex items-center justify-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-full font-medium shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-60">
              {submitting ? "Sending..." : (<><Send className="w-4 h-4" /> Send Message</>)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, placeholder, type = "text" }: { name: string; label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-sm text-muted-foreground mb-2 block">{label}</label>
      <input required name={name} type={type} placeholder={placeholder}
        className="w-full bg-white/5 border border-border rounded-xl px-4 py-3 focus:outline-none focus:border-primary/60 transition-colors" />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 py-10 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_auto_auto] gap-6 items-center">
        <div className="flex items-center gap-2 font-display font-bold">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-primary">
            <Sparkles className="w-4 h-4 text-white" />
          </span>
          <span className="text-gradient">Dharshan.S</span>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-sm text-muted-foreground">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="hover:text-foreground transition-colors">{n.label}</button>
          ))}
        </nav>
        <div className="flex items-center gap-3 justify-end">
          <a href="https://www.linkedin.com/in/dharshan-s-6415512b9" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full glass grid place-items-center hover:bg-white/10"><Linkedin className="w-4 h-4" /></a>
          <a href="https://github.com/dharshansundaram28-png" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full glass grid place-items-center hover:bg-white/10"><Github className="w-4 h-4" /></a>
        </div>
      </div>
      <div className="mt-6 text-center text-xs text-muted-foreground">Dharshan S © 2026. All Rights Reserved.</div>
    </footer>
  );
}
