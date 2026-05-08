import Link from "next/link";

export const ContactSection = () => {
  return (
    <section className="w-full flex flex-col gap-12 pt-6 pb-16 px-4 sm:px-8 md:px-20 justify-center items-center">
      <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-center font-bold tracking-tight">
        Prêt à donner vie à vos <span className="text-primary">visions</span> ?
      </h2>
      <p className="text-secondary text-center text-lg">
        Parlons de votre projet et voyons comment nous pouvons collaborer pour
        créer quelque chose de mémorable.{" "}
      </p>

      <div className="bg-card w-full py-8 ">
        <p className="text-center text-md font-heading mb-4 rounded-2xl">
          Prenons rendez-vous
        </p>
        <h3 className="font-bold text-4xl text-primary text-center">
          <Link href="mailto:contact@azgold.fr">contact@azgold.fr</Link>
        </h3>
      </div>
    </section>
  );
};
