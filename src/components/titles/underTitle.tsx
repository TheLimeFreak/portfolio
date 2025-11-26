export default function UnderTitle({ children }: { children: string }) {
    return (
        <div className="mb-6">
            <p className="text-center font-bold text-2xl lg:text-3xl bg-linear-to-tr from-white to-blue-500  bg-clip-text text-transparent">
                { children }
            </p>
        </div>
    );
}