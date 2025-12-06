import Grid from "@/components/home/grid_card";
import IconBox from "@/components/home/icon_box";
import Section from "@/components/home/section_card";
import UnderTitle from "@/components/titles/underTitle";
import SectionBackground from "@/components/sectionBackground";
import {
  FaBootstrap,
  FaDocker,
  FaGit,
  FaJava,
  FaJs,
  FaNode,
  FaPython,
  FaReact,
} from "react-icons/fa6";
import {
  SiDjango,
  SiHaskell,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

const skills = [
  {
    title: "Ferdigheter og Verktøy",
    languages: [
      { label: "Python", icon: <FaPython /> },
      { label: "Java", icon: <FaJava /> },
      { label: "JavaScript", icon: <FaJs /> },
      { label: "TypeScript", icon: <SiTypescript /> },
      { label: "Haskell", icon: <SiHaskell /> },
    ],
  },
  {
    title: "Frontend",
    languages: [
      { label: "Tailwind", icon: <SiTailwindcss /> },
      { label: "Bootstrap", icon: <FaBootstrap /> },
    ],
  },
  {
    title: "Backend",
    languages: [{ label: "Node.js", icon: <FaNode /> }],
  },
  {
    title: "Rammeverk og Biblioteker",
    languages: [
      { label: "Django", icon: <SiDjango /> },
      { label: "React", icon: <FaReact /> },
      { label: "Next.js", icon: <SiNextdotjs /> },
    ],
  },
  {
    title: "Databaser",
    languages: [
      { label: "MySQL", icon: <SiMysql /> },
      { label: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    title: "DevOps og Verktøy",
    languages: [
      { label: "git", icon: <FaGit /> },
      { label: "Docker", icon: <FaDocker /> },
    ],
  },
];

export default async function Home() {
  const client = createClient();
  const page = await client.getSingle("homepage");

  return (
    <>
      <SliceZone slices={page.data.slices} components={components}></SliceZone>

      <Section id="skills-section" title="Ferdigheter og Verktøy">
        {skills.map((category) => (
          <div key={category.title}>
            <UnderTitle>{category.title}</UnderTitle>
            <Grid>
              {category.languages.map((skill) => (
                <IconBox
                  key={skill.label}
                  icon={skill.icon}
                  label={skill.label}
                />
              ))}
            </Grid>
          </div>
        ))}
      </Section>

      <Section id="contact-section" title="Kontakt Meg">
        <p>
          Du kan nå meg på e-post:{" "}
          <a href="mailto: thomas_birk98@hotmail.com">
            thomas_birk98@hotmail.com
          </a>
        </p>
      </Section>
    </>
  );
}
