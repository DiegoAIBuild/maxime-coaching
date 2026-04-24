import { Dumbbell, Users, Target, Timer, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site.config";

const programDetails = [
  {
    icon: Dumbbell,
    duration: "1h par séance",
    included: [
      "Bilan forme initial",
      "Programme personnalisé",
      "Correction posturale en temps réel",
      "Suivi de progression mensuel",
      "Conseils nutritionnels",
    ],
  },
  {
    icon: Users,
    duration: "45 min par séance",
    included: [
      "Groupes de 6 à 8 personnes",
      "Entraînements variés chaque semaine",
      "Ambiance motivante et conviviale",
      "Tous niveaux acceptés",
      "Planning flexible matin et soir",
    ],
  },
  {
    icon: Target,
    duration: "12 semaines",
    included: [
      "3 séances par semaine",
      "Plan alimentaire personnalisé",
      "Bilan corporel hebdomadaire",
      "Suivi par message entre les séances",
      "Accès groupe de motivation privé",
      "Garantie résultats ou prolongation gratuite",
    ],
  },
  {
    icon: Timer,
    duration: "1h15 par séance",
    included: [
      "Tests de performance initiaux",
      "Planification périodisée",
      "Travail de vitesse, force et endurance",
      "Prévention des blessures",
      "Débriefing post-compétition",
    ],
  },
];

export default function ProgrammesPage() {
  return (
    <section className="bg-background pt-28 pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
          Nos programmes
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-text-muted">
          Chaque programme est conçu pour vous accompagner vers vos objectifs, avec un suivi professionnel et des méthodes éprouvées.
        </p>

        <div className="mt-16 space-y-16">
          {siteConfig.programs.map((program, i) => {
            const details = programDetails[i];
            const Icon = details.icon;
            const isReversed = i % 2 === 1;

            return (
              <div
                key={program.name}
                className={`grid gap-8 lg:grid-cols-2 lg:items-center ${isReversed ? "lg:direction-rtl" : ""}`}
              >
                <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${isReversed ? "lg:order-2" : ""}`}>
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>

                <div className={isReversed ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-text">
                      {program.name}
                    </h2>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <span className="text-2xl font-bold text-primary">{program.price}</span>
                    <span className="text-sm text-text-muted">{details.duration}</span>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-text-muted">
                    {program.description}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {details.included.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-light"
                  >
                    Réserver une séance
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
