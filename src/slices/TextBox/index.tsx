import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import Title2 from "@/components/titles/title2";
import Bounded from "@/components/Bounded";

/**
 * Props for `TextBox`.
 */
export type TextBoxProps = SliceComponentProps<Content.TextBoxSlice>;

/**
 * Component for "TextBox" Slices.
 */
const TextBox: FC<TextBoxProps> = ({ slice }) => {
  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
    >
      <div className="mb-16 min-h-fit">
        <Title2>{"" + slice.primary.title}</Title2>
        <PrismicRichText field={slice.primary.content} />
      </div>
    </Bounded>
  );
};

export default TextBox;
