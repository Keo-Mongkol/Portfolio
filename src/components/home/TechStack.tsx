"use client";

import { motion } from "framer-motion";
import LogoLoop from './LogoLoop';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiFigma,
  SiVercel,
  SiPython,
  SiKotlin,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiDotnet,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa6';
import { TbBrandCSharp } from 'react-icons/tb';

export const techLogos = [
  { node: <TbBrandCSharp />, title: "C#", href: "https://learn.microsoft.com/dotnet/csharp/", hoverColor: "#9b4993" },
  { node: <SiDotnet />, title: "WinForms", href: "https://learn.microsoft.com/dotnet/desktop/winforms/", hoverColor: "#512bd4" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", hoverColor: "#f7df1e" },
  { node: <SiHtml5 />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML", hoverColor: "#e34f26" },
  { node: <SiCss />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS", hoverColor: "#1572b6" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org", hoverColor: "#3776ab" },
  { node: <SiVercel />, title: "Vercel", href: "https://vercel.com", hoverColor: "#6c6c6c" },
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <FaJava />, title: "Java", href: "https://www.java.com", hoverColor: "#ea2d2e" },
  { node: <SiKotlin />, title: "Kotlin", href: "https://kotlinlang.org", hoverColor: "#7f52ff" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", hoverColor: "#909090" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#f05032" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com", hoverColor: "#f24e1e" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#5fa04e" },
  { node: <FaAws />, title: "AWS", href: "https://aws.amazon.com", hoverColor: "#ff9900" },
];

export const imageLogos = [
  { src: "/logos/company1.png", alt: "Company 1", href: "https://company1.com" },
  { src: "/logos/company2.png", alt: "Company 2", href: "https://company2.com" },
  { src: "/logos/company3.png", alt: "Company 3", href: "https://company3.com" },
];

export function TechStack() {
  return (
    <section className="py-16 overflow-hidden border-y border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground"
        >
          Technologies I work with
        </motion.p>
      </div>

      <div className="relative overflow-hidden py-2">
        <LogoLoop
          logos={techLogos}
          speed={100}
          direction="left"
          logoHeight={48}
          gap={56}
          hoverSpeed={0}
          scaleOnHover
          ariaLabel="Technologies I work with"
        />
      </div>
    </section>
  );
}

export { LogoLoop };
export default TechStack;
