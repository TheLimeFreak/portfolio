import NavBar from "./NavBar";

export default function Header() {
  return (
    <header className="sticky top-4 z-20 mx-auto max-w-2xl">
      <div className="mx-4 bg-linear-to-tl from-background/50 to-primary/20 backdrop-blur-xs rounded-2xl">
        <NavBar />
      </div>
    </header>
  )
}
