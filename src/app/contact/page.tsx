import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site.config";

export default function ContactPage() {
  const { contact, hours } = siteConfig;

  return (
    <section className="bg-background pt-28 pb-20 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <h1 className="text-center font-heading text-4xl font-bold text-text sm:text-5xl">
          Contact
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-text-muted">
          Prêt à commencer ? Remplissez le formulaire ci-dessous et je vous recontacte sous 24h.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          {/* Contact form */}
          <div className="rounded-2xl bg-background-alt p-6 shadow-sm sm:p-8">
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text">
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-text">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="06 12 34 56 78"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="jean@exemple.fr"
                />
              </div>

              <div>
                <label htmlFor="program" className="block text-sm font-medium text-text">
                  Programme souhaité
                </label>
                <select
                  id="program"
                  name="program"
                  className="mt-1 w-full cursor-pointer rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Sélectionnez un programme</option>
                  {siteConfig.programs.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} — {p.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="level" className="block text-sm font-medium text-text">
                  Niveau sportif
                </label>
                <select
                  id="level"
                  name="level"
                  className="mt-1 w-full cursor-pointer rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Sélectionnez votre niveau</option>
                  <option value="debutant">Débutant</option>
                  <option value="intermediaire">Intermédiaire</option>
                  <option value="avance">Avancé</option>
                </select>
              </div>

              <div>
                <label htmlFor="goals" className="block text-sm font-medium text-text">
                  Vos objectifs
                </label>
                <textarea
                  id="goals"
                  name="goals"
                  rows={3}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text placeholder:text-text-muted/50 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Décrivez vos objectifs : perte de poids, prise de masse, remise en forme..."
                />
              </div>

              <div>
                <label htmlFor="schedule" className="block text-sm font-medium text-text">
                  Disponibilités préférées
                </label>
                <select
                  id="schedule"
                  name="schedule"
                  className="mt-1 w-full cursor-pointer rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Sélectionnez un créneau</option>
                  <option value="matin">Matin (7h-12h)</option>
                  <option value="midi">Midi (12h-14h)</option>
                  <option value="apres-midi">Après-midi (14h-18h)</option>
                  <option value="soir">Soir (18h-21h)</option>
                  <option value="weekend">Samedi</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-light"
              >
                Demander ma séance d&apos;essai gratuite
              </button>
            </form>
          </div>

          {/* Contact info + map */}
          <div className="space-y-6">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-text">Adresse</p>
                  <p className="text-text-muted">{contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-text">Téléphone</p>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="cursor-pointer text-text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-text">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="cursor-pointer text-text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-text">Horaires</p>
                  <p className="text-text-muted">{hours.label}</p>
                  <p className="text-sm text-primary">{hours.closed}</p>
                </div>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <iframe
                src={contact.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Carte — ${siteConfig.name}`}
              />
            </div>
            <a
              href={contact.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors duration-200 hover:bg-primary hover:text-white"
            >
              <MapPin className="h-4 w-4" />
              Ouvrir dans Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
