import Image from "next/image";

export const AboutSection = () => {
  return (
    <div className="grid md:grid-cols-2 px-8 gap-16 items-center">
      <div className="relative group h-[50vh] md:h-[80vh]">
        <div className="absolute -inset-4 bg-primary/10 rounded-xl blur-2xl group-hover:bg-primary/20 transition-all duration-700"></div>
        <div className="relative overflow-hidden rounded-lg w-full h-full aspect-3/5 shadow-2xl">
          <Image
            src={"/images/about/photo-profil.jpg"}
            alt="A propos de moi"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
        </div>
      </div>
      <div className="py-16 w-full md:w-2/3">
        <h2 className="text-primary text-sm tracking-[0.2rem] uppercase font-bold">
          Mon parcours
        </h2>
        <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6">
          De la vision
          <br />
          <span className="bg-linear-to-r from-[#ffd16c] to-primary bg-clip-text text-transparent">
            à l’exécution
          </span>
        </h1>
        <p className="text-secondary leading-relaxed text-pretty">
          Mon rôle : comprendre vos objectifs, analyser vos contraintes et
          concevoir une interface qui vous apporte de la valeur. Je combine
          design, performance et architecture pour créer des sites fiables,
          rapides et pensés pour évoluer.
        </p>
        <br />
        <p className="text-secondary leading-relaxed text-pretty">
          Que vous soyez indépendant, artisan ou entreprise, je vous aide à
          donner forme à vos idées avec précision et efficacité.
        </p>
        <div className="md: mt-8">
          <h3 className="font-bold font-heading">Localisation</h3>
          <p className="text-secondary leading-relaxed text-pretty">
            Metz, France (ouvert au télétravail)
          </p>
        </div>
      </div>
    </div>
  );
};
