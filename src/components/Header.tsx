import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="sticky top-4 z-20 mx-auto max-w-2xl">
      <div className="from-background/50 to-primary/20 mx-4 rounded-full bg-linear-to-tl backdrop-blur-xs">
        <NavBar />
      </div>
    </header>
  );
}
