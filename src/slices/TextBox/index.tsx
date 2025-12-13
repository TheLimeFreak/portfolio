import { FC } from "react";
import { BooleanField, Content, KeyTextField } from "@prismicio/client";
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
  const title = (title: KeyTextField, enabled: BooleanField) => {
    if (!title || !enabled) return;
    return <Title2>{title}</Title2>;
  };

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      id={slice.id}
    >
      <div className="mb-16 min-h-fit">
        {title(slice.primary.title, slice.primary.title_enabled)}
        <div className="inline-grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <PrismicRichText field={slice.primary.content} />
        </div>
      </div>
    </Bounded>
  );
};

export default TextBox;
