import { createClient } from "@/prismicio";
import { PrismicNextLink } from "@prismicio/next";
import Link from "next/link";
import { BsPersonFill } from "react-icons/bs";

export default async function NavBar() {
  const client = createClient();
  const settings = await client.getSingle("settings");
  return (
    <nav aria-label="Main Navigation">
      <div className="flex items-center justify-between px-3 py-3">
        <Link
          href="/"
          className="text-foreground inline-flex items-center justify-center gap-3"
        >
          <BsPersonFill className="h-full" />
          <span className="sr-only md:not-sr-only">{settings.data.name}</span>
        </Link>
        <ul className="flex">
          {settings.data.nav_item.map((item, index) => (
            <li
              className="inline not-last-of-type:after:m-2 not-last-of-type:after:content-['/']"
              key={index}
            >
              <PrismicNextLink field={item.link} />
            </li>
          ))}
          <button className="ml-2 rounded-full border-2 border-amber-300 text-sm text-amber-300">
            <PrismicNextLink field={settings.data.cto_link}>
              <span className="m-2">{settings.data.cto_link.text}</span>
            </PrismicNextLink>
          </button>
        </ul>
      </div>
    </nav>
  );
}
