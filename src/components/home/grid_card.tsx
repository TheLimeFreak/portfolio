export default function Grid({children}: {children: React.ReactNode}){
    return(
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-4 xl:grid-cols-5 place-items-center mb-12">
            { children }
        </div>
    );
}