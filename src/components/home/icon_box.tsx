import { FaGear } from "react-icons/fa6";

const noIcon = <FaGear/>;

interface IconBoxProps {
    icon?: React.ReactNode
    name: string
}

export default function IconBox({ icon=noIcon, name }: IconBoxProps) {
    return (
        <div className="flex flex-col items-center w-36 p-3 border rounded-xl border-blue-500/50 bg-linear-to-br from-gray-900/80 to-blue-500/20">
            <div className="text-7xl mb-4 w-auto">
                { icon }
            </div>
            <span>{ name }</span>
        </div>
    );
}