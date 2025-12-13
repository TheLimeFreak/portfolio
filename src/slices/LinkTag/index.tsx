import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";

/**
 * Props for `LinkTag`.
 */
export type LinkTagProps = SliceComponentProps<Content.LinkTagSlice>;

/**
 * Component for "LinkTag" Slices.
 */
const LinkTag: FC<LinkTagProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative"
    >
      <span id={"" + slice.primary.id_string} />
    </section>
  );
};

export default LinkTag;
