import { FC } from "react";
import { Content, KeyTextField } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Bounded from "@/components/Bounded";
import Title2 from "@/components/titles/title2";
import IconCard from "@/components/IconCard";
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
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skills = [
  { label: "Python", icon: <FaPython /> },
  { label: "Java", icon: <FaJava /> },
  { label: "JavaScript", icon: <FaJs /> },
  { label: "TypeScript", icon: <SiTypescript /> },
  { label: "Haskell", icon: <SiHaskell /> },
  { label: "Tailwind", icon: <SiTailwindcss /> },
  { label: "Bootstrap", icon: <FaBootstrap /> },
  { label: "Node.js", icon: <FaNode /> },
  { label: "Django REST", icon: <SiDjango /> },
  { label: "React", icon: <FaReact /> },
  { label: "Next.js", icon: <SiNextdotjs /> },
  { label: "MongoDB", icon: <SiMongodb /> },
  { label: "MySQL", icon: <SiMysql /> },
  { label: "PostgreSQL", icon: <SiPostgresql /> },
  { label: "git", icon: <FaGit /> },
  { label: "Docker", icon: <FaDocker /> },
];

/**
 * Props for `GridList`.
 */
export type GridListProps = SliceComponentProps<Content.GridListSlice>;

/**
 * Component for "GridList" Slices.
 */
const GridList: FC<GridListProps> = ({ slice }) => {
  const findIcon = (label: string) => {
    return skills.find((icon) => icon.label === label)?.icon;
  };

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <Title2>{"" + slice.primary.title}</Title2>
      <div className="mb-12 grid grid-cols-2 place-items-center gap-16 sm:grid-cols-4 xl:grid-cols-5">
        {slice.primary.items.map((item, index) => (
          <div key={index} id={`card-${index}`}>
            <div className="h-36 w-36">
              <div className="to-primary/20 flex h-full w-full flex-col items-center justify-center rounded-4xl bg-linear-to-br from-transparent p-3 backdrop-blur-xs">
                <div className="mb-4 text-6xl">{findIcon("" + item.label)}</div>
                <span>{item.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Bounded>
  );
};

export default GridList;
