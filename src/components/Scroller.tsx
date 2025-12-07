"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export default function Scroller({
  children,
}: {
  children: React.ReactElement;
}) {
  const container = useRef(null);

  useGSAP(
    () => {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1,
        smoothTouch: 0.1,
        effects: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cn-taglinediv",
          start: "clamp(top center)",
          end: "+=100",
          scrub: true,
        },
      });

      tl.to(".cn-taglinediv", {
        //x: "100vw",
        opacity: 0,
      });

      tl.to(
        ".cn-blackfade",
        {
          opacity: 1,
        },
        0,
      );
    },
    { scope: container },
  );

  return (
    <div id="smooth-wrapper" ref={container}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
