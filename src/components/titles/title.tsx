export default function Title2({ children }: { children: string }) {
    return (
        <div className="mb-6">
            <h1 className="mb-4 text-center font-bold text-5xl lg:text-6xl bg-linear-to-tr from-white to-blue-500  bg-clip-text text-transparent">
                { children }
            </h1>
            <div className="h-px bg-linear-to-r from-transparent via-blue-500/80 to-transparent"></div>
        </div>
    );
}