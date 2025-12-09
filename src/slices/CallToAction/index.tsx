import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Bounded from "@/components/Bounded";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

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
      <div>
        <PrismicNextImage field={slice.primary.cto_image} />
        {slice.primary.title}
        <PrismicRichText field={slice.primary.text} />
        <PrismicNextLink field={slice.primary.cto_link}>
          <button>
            <span>{slice.primary.cto_lable}</span>
          </button>
        </PrismicNextLink>
      </div>
    </Bounded>
  );
};

export default CallToAction;
