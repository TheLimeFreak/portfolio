"use client";

import { FC, useRef } from "react";
import { Content, KeyTextField } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import gsap from "gsap";
import Bounded from "@/components/Bounded";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

/**
 * Component for "Hero" Slices.
 */
const Hero: FC<HeroProps> = ({ slice }) => {
  const container = useRef(null);
  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.fromTo(
        ".cn-name-animation",
        {
          x: -100,
          opacity: 0,
          rotate: -10,
        },
        {
          x: 0,
          opacity: 1,
          rotate: 0,
          ease: "elastic.out(1, 0.3)",
          duration: 1,
          transformOrigin: "left top",
          stagger: {
            each: 0.1,
            from: "random",
          },
        },
      );

      tl.fromTo(
        ".cn-tagline",
        {
          y: 20,
          opacity: 0,
          scale: 1.2,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "elastic.out(1, 0.3)",
          duration: 1,
        },
        1,
      );
    },
    { scope: container },
  );

  const renderLetters = (name: KeyTextField, key: string) => {
    if (!name) return;
    return name.split("").map((letter, index) => (
      <span
        key={index}
        className={`cn-name-animation cn-name-animation-${key} inline-block opacity-0`}
      >
        {letter}
      </span>
    ));
  };

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      ref={container}
    >
      <div className="grid min-h-screen grid-cols-1 items-center">
        <div className="col-start-1 md:row-start-1">
          <h1
            className="mb-8 text-[clamp(3rem,20vmin,20rem)] leading-none font-extrabold tracking-tighter"
            aria-label={
              slice.primary.first_name + " " + slice.primary.last_name
            }
          >
            <span data-speed="clamp(2)" className="text-foreground block">
              {renderLetters(slice.primary.first_name, "cn-firstname")}
            </span>
            <span
              data-speed="clamp(1.5)"
              className="-mt-[.2em] block text-slate-700"
            >
              {renderLetters(slice.primary.last_name, "cn-lastname")}
            </span>
          </h1>
          <div className="cn-taglinediv" data-speed="clamp(0.5)">
            <span className="cn-tagline from-primary via-secondary to-primary block bg-linear-to-tr bg-clip-text text-2xl font-bold tracking-[.2em] text-transparent uppercase opacity-0 md:text-4xl">
              {slice.primary.tag_line}
            </span>
          </div>
        </div>
      </div>
    </Bounded>
  );
};

export default Hero;
