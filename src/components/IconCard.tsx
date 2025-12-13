interface iconCardProps {
  id: string;
  content_front: React.ReactElement;
  content_back: React.ReactElement;
}

const IconCard = ({ id, content_front }: iconCardProps) => {
  return (
    <div className="relative h-36 w-36" id={id}>
      <div className="to-primary/20 flex flex-col rounded-4xl border-amber-300 bg-linear-to-br from-transparent p-3 backdrop-blur-xs hover:border hover:text-amber-300">
        <div className="">{content_front}</div>
      </div>
    </div>
  );
};

export default IconCard;
