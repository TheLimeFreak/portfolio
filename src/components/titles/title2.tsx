export default function Title2({ children, icon }: { children: string, icon: React.ReactNode }) {
    return (
        <div className="mb-6">
            <div className="flex gap-4 mb-4">
                <div className="absolute items-center p-3 bg-linear-to-br from-blue-600/50 to-gray-600/20 rounded-xl border border-blue-500/20">
                    { icon }
                </div>
                <h2 className="px-12 text-center m-auto font-bold text-3xl lg:text-4xl bg-linear-to-tr from-white to-blue-500 bg-clip-text text-transparent">
                    { children }
                </h2>
            </div>
            <div className="h-px bg-linear-to-r from-transparent via-blue-500/80 to-transparent"></div>
        </div>
    );
}