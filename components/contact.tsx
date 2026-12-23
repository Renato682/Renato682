import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="section-wrap scroll-mt-24 bg-white/70 dark:bg-white/[0.02]"
    >
      <div className="section-inner">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow="Vamos conversar?"
            title="Tem um projeto em mente?"
            description="Escolha o canal de sua preferência e vamos conversar."
            centered
          />
        </Reveal>

        <Reveal>
          <div className="mx-auto max-w-xl overflow-hidden rounded-3xl border border-ink/5 bg-[#efedff] shadow-soft dark:border-white/10 dark:bg-accent/10">
            <aside className="p-7 sm:p-9">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-accent shadow-sm dark:bg-white/10">
                <Mail size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-ink dark:text-white">
                Canais diretos
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/60 dark:text-white/60">
                Prefere escrever direto? Também estou por aqui:
              </p>
              <a
                href="mailto:renatoarouche3@gmail.com"
                className="mt-5 inline-flex items-center gap-2 break-all text-sm font-medium text-accent hover:underline"
              >
                renatoarouche3@gmail.com <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/renato-arouche-405841327/"
                target="_blank"
                rel="noreferrer"
                className="project-link mt-4"
              >
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </aside>
git          </div>
        </Reveal>
      </div>
    </section>
  );
}
