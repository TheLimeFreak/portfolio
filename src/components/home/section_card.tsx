import Title2 from "../titles/title2";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  title?: string;
}

export default function Section({ children, id, title = "" }: SectionProps) {
  return (
    <div id={id} className="mb-16 min-h-fit">
      <div className="mx-auto max-w-4xl p-6 lg:p-8">
        <Title2>{title}</Title2>
        {children}
      </div>
    </div>
  );
}
