import Header from "@/components/home/header";
import Grid from "@/components/home/grid_card";
import HeaderCard from "@/components/home/header_card";
import IconBox from "@/components/home/icon_box";
import Section from "@/components/home/section_card";
import UnderTitle from "@/components/titles/underTitle";
import { BsEnvelopeFill, BsPersonFill, BsTools } from "react-icons/bs";
import { FaBootstrap, FaDocker, FaGit, FaJava, FaJs, FaNode, FaPython, FaReact } from "react-icons/fa6";
import { SiDjango, SiHaskell, SiMysql, SiNextdotjs, SiPostgresql, SiTailwindcss, SiTypescript } from "react-icons/si";

export default function Home() {
    return (
        <>
            <Header />
            <main className="top-0  text-foreground">
                <section id="header-section" className="h-lvh content-center">
                    <HeaderCard />
                </section>

                <Section id="about-section" title="Om Meg" icon={<BsPersonFill/>}>
                    <p>
                        Hei!<br/>
                        Mitt navn er Thomas Birk og jeg er en fullstack utvikler basert i Oslo.
                        Jeg har erfaring med både frontend og backend utvikling, samt DevOps og automatisering.
                        Jeg brenner for å skape effektive og brukervennlige løsninger som møter kundenes behov.
                    </p>
                </Section>

                <Section id="skills-section" title="Ferdigheter og Verktøy" icon={<BsTools/>}>
                    <UnderTitle>Languages:</UnderTitle>
                    <Grid>
                        <IconBox icon={<FaPython/>} name="Python" />
                        <IconBox icon={<FaJava/>} name="Java" />
                        <IconBox icon={<FaJs/>} name="JavaScript" />
                        <IconBox icon={<SiTypescript/>} name="TypeScript" />
                        <IconBox icon={<SiHaskell/>} name="Haskell" />
                    </Grid>
                    
                    <UnderTitle>Frontend:</UnderTitle>
                    <Grid>
                        <IconBox icon={<SiTailwindcss/>} name="Tailwind" />
                        <IconBox icon={<FaBootstrap/>} name="Bootstrap" />
                    </Grid>

                    <UnderTitle>Backend:</UnderTitle>
                    <Grid>
                        <IconBox icon={<FaNode/>} name="Node.js" />
                    </Grid>

                    <UnderTitle>Frameworks & Libraries:</UnderTitle>
                    <Grid>
                        <IconBox icon={<SiDjango/>} name="Django" />
                        <IconBox icon={<FaReact/>} name="React" />
                        <IconBox icon={<SiNextdotjs/>} name="Next.js" />
                    </Grid>

                    <UnderTitle>Databases:</UnderTitle>
                    <Grid>
                        <IconBox icon={<SiMysql/>} name="MySQL" />
                        <IconBox icon={<SiPostgresql/>} name="PostgreSQL" />
                    </Grid>

                    <UnderTitle>DevOps & Tools:</UnderTitle>
                    <Grid>
                        <IconBox icon={<FaGit/>} name="Git" />
                        <IconBox icon={<FaDocker/>} name="Docker" />
                    </Grid>
                </Section>

                <Section id="contact-section" title="Kontakt Meg" icon={<BsEnvelopeFill/>}>
                    <p>
                        Du kan nå meg på e-post: <a href="mailto: thomas_birk98@hotmail.com" className="text-blue-500 underline">thomas_birk98@hotmail.com</a>
                    </p>
                </Section>
            </main>
        </>
    );
}