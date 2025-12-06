import clsx from "clsx";
import { FaGear } from "react-icons/fa6";
const noIcon = <FaGear />;

interface IconBoxProps {
  label: string;
  className?: string;
  icon?: React.ReactNode;
}

export default function IconBox({
  label,
  className,
  icon = noIcon,
}: IconBoxProps) {
  return (
    <div
      className={clsx(
        "to-primary/20 flex w-full flex-col items-center rounded-4xl bg-linear-to-br from-transparent p-3 backdrop-blur-xs",
        className,
      )}
    >
      <div className="mb-4 w-auto text-7xl">{icon}</div>
      <span>{label}</span>
    </div>
  );
}
