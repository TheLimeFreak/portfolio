"use client";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

export default function Scroller({
  children,
}: {
  children: React.ReactElement;
}) {
  const container = useRef(null);

  const { contextSafe } = useGSAP({ scope: container });

  useGSAP(
    () => {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1,
        smoothTouch: 0.1,
        effects: true,
      });

      document.querySelectorAll("a").forEach(function (link) {
        link.addEventListener(
          "click",
          contextSafe((event) => {
            const scrollToHere = link.getAttribute("href");
            if (scrollToHere) {
              console.log(scrollToHere);
              if (scrollToHere[0] === "#") {
                event.preventDefault();
                gsap.to(window, {
                  duration: 2,
                  scrollTo: { y: scrollToHere, autoKill: true },
                });
              }
            }
          }),
        );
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
