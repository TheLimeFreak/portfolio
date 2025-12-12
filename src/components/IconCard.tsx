interface iconCardProps {
  id: string;
  content_front: React.ReactElement;
  content_back: React.ReactElement;
}

const IconCard = ({ id, content_front, content_back }: iconCardProps) => {
  return (
    <div className="card" id={id}>
      <div className="card-wrapper to-primary/20 flex flex-col items-center rounded-4xl border-amber-300 bg-linear-to-br from-transparent p-3 backdrop-blur-xs hover:border hover:text-amber-300">
        <div className="card-inner">
          <div className="card-front">{content_front}</div>
          <div className="card-back">{content_back}</div>
        </div>
      </div>
    </div>
  );
};

export default IconCard;
