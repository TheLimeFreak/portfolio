export default function Title2({ children }: { children: string }) {
  return (
    <div className="mb-6">
      <h2 className="from-foreground to-primary m-auto mb-4 bg-linear-to-tr bg-clip-text px-12 text-center text-3xl font-bold text-transparent lg:text-4xl">
        {children}
      </h2>
      <div className="via-secondary/80 h-0.5 bg-linear-to-r from-transparent to-transparent"></div>
    </div>
  );
}
