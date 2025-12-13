import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Bounded from "@/components/Bounded";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import Title2 from "@/components/titles/title2";

/**
 * Props for `CallToAction`.
 */
export type CallToActionProps = SliceComponentProps<Content.CallToActionSlice>;

/**
 * Component for "CallToAction" Slices.
 */
const CallToAction: FC<CallToActionProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <PrismicNextImage field={slice.primary.cto_image} />
      <Title2>{"" + slice.primary.title}</Title2>
      <PrismicRichText field={slice.primary.text} />
      <PrismicNextLink field={slice.primary.cto_link}>
        <button className="w-25 rounded-2xl border-[1] p-1 hover:animate-pulse hover:border-amber-300 hover:text-amber-300">
          <span>{slice.primary.cto_link.text}</span>
        </button>
      </PrismicNextLink>
    </Bounded>
  );
};

export default CallToAction;
