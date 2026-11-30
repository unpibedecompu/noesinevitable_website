import type { Metadata } from "next";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";
import AboutPageLayout, { about, Pending } from "@/components/AboutPageLayout";
import siteCopy from "@/data/site-copy.json";

const TITLE = `Quiénes somos · ${siteCopy.pageTitle}`;
const DESCRIPTION =
  "Quiénes estamos detrás de No Es Inevitable, cómo nos financiamos y cómo contactarnos.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

type Member = {
  name: string;
  role: string;
  /** Ruta en `public/` (ej. `/team/lucas-vitali.jpg`). Sin foto se muestran las iniciales. */
  photo?: string;
  /** 1–2 oraciones; `\n` fuerza un salto de línea. Sin bio se muestra un recuadro "Pendiente". */
  bio?: string;
  links: { network: "linkedin" | "instagram"; href: string }[];
};

const TEAM: Member[] = [
  {
    name: "Lucas Vitali",
    role: "Fundador",
    photo: "/team/lucas-vitali.jpg",
    bio: "Profesor auxiliar en\nla Ingeniería en Inteligencia Artificial de\nla Universidad de San Andrés.",
    links: [
      { network: "linkedin", href: "https://www.linkedin.com/in/lucas-vitali-a4b503199/" },
      { network: "instagram", href: "https://www.instagram.com/unpibedecompu/" },
    ],
  },
];

const NETWORKS = {
  linkedin: { label: "LinkedIn", Icon: FaLinkedin },
  instagram: { label: "Instagram", Icon: FaInstagram },
};

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function MemberCard({ m }: { m: Member }) {
  return (
    <li className="flex flex-col items-center rounded-2xl border border-ink/10 bg-white p-5 text-center">
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={m.photo}
          alt={`Foto de ${m.name}`}
          className="h-28 w-28 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-28 w-28 items-center justify-center rounded-full bg-accent/30 text-2xl font-bold text-accent-dark"
        >
          {initials(m.name)}
        </div>
      )}
      <div className="mt-4 flex flex-col items-center">
        <p className="font-semibold text-ink">{m.name}</p>
        <p className="text-sm text-ink/60">{m.role}</p>
        {m.bio ? (
          <p className="mt-2 whitespace-pre-line text-sm text-ink/70">{m.bio}</p>
        ) : (
          <Pending>bio de 1–2 líneas y foto.</Pending>
        )}
        <div className="mt-3 flex justify-center gap-1">
          {m.links.map(({ network, href }) => {
            const { label, Icon } = NETWORKS[network];
            return (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} de ${m.name}`}
                className="rounded-full p-1.5 text-ink/60 transition hover:bg-ink/5 hover:text-accent-dark"
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export default function AboutUsPage() {
  return (
    <AboutPageLayout title="Quiénes somos" href="/quienes-somos/" analyticsLocation="footer_about">
      <p className={about.p}>
        {siteCopy.pageTitle} es una iniciativa ciudadana, independiente y
        apartidaria, que busca que los países hispanohablantes realicen acciones para reducir
        los riesgos existenciales de la IA.
      </p>

      <h2 className={about.h2}>Equipo</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {TEAM.map((m) => (
          <MemberCard key={m.name} m={m} />
        ))}
      </ul>

      <h2 className={about.h2}>Independencia y financiamiento</h2>
      <p className={about.p}>
        Hoy la iniciativa se financia con fondos propios de su fundador. No
        recibimos dinero de empresas de IA ni de partidos políticos. Si en el
        futuro recibimos financiamiento, vamos a listar acá a cada
        financiador.
      </p>

      <h2 className={about.h2}>Contacto</h2>
      <p className={about.p}>
        Para prensa, despachos legislativos y público general, escríbenos a{" "}
        <a className={about.a} href="mailto:contacto@noesinevitable.org">
          contacto@noesinevitable.org
        </a>
        .
      </p>
    </AboutPageLayout>
  );
}
