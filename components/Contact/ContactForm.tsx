"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Ce champ est requis").max(100),
  email: z.email({ message: "Email invalide" }).trim().max(254),
  subject: z.string().trim().min(1, "Ce champ est requis").max(200),
  message: z.string().trim().min(1, "Ce champ est requis").max(5000),
});

type Inputs = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({ resolver: zodResolver(contactSchema) });
  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        console.error("Erreur lors de l'envoi de l'email");
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi de l'email:", error);
    }
  };

  return (
    <div className="bg-[#121212] p-6 sm:p-8 md:p-12 rounded-lg w-full md:w-2/3 overflow-hidden">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-12">
          <div className="w-full">
            <Label
              htmlFor="name"
              className="text-secondary mb-2 block uppercase text-xs tracking-[0.2em]"
            >
              Nom
            </Label>
            <Input
              {...register("name")}
              className="placeholder:text-[#767575]/30 rounded-xs text-secondary"
              placeholder="John Doe"
            />
            {errors.name && (
              <div className="mt-2 text-red-500">{errors.name.message}</div>
            )}
          </div>
          <div className="w-full">
            <Label
              htmlFor="email"
              className="text-secondary mb-2 block uppercase text-xs tracking-[0.2em]"
            >
              Email
            </Label>
            <Input
              {...register("email")}
              placeholder="john.doe@gmail.com"
              className="placeholder:text-[#767575]/30 rounded-xs text-secondary"
            />
            {errors.email && (
              <div className="mt-2 text-red-500">{errors.email.message}</div>
            )}
          </div>
        </div>
        <div className="mt-8">
          <Label
            htmlFor="subject"
            className="text-secondary mb-2 block uppercase text-xs tracking-[0.2em]"
          >
            Sujet
          </Label>
          <Input
            {...register("subject")}
            placeholder="Création d'un site web / Application mobile / Consulting...."
            className="placeholder:text-[#767575]/30 rounded-xs text-secondary"
          />
          {errors.subject && (
            <div className="mt-2 text-red-500">{errors.subject.message}</div>
          )}
        </div>
        <div className="mt-8">
          <Label
            htmlFor="message"
            className="text-secondary mb-2 block uppercase text-xs tracking-[0.2em]"
          >
            Message
          </Label>
          <Textarea
            {...register("message")}
            placeholder="Message"
            className="placeholder:text-[#767575]/30 rounded-xs text-secondary"
            rows={6}
          />
          {errors.message && (
            <div className="mt-2 text-red-500">{errors.message.message}</div>
          )}
        </div>
        <Button
          type="submit"
          className="mt-8 bg-primary hover:bg-primary/90 w-full py-6 uppercase text-on-primary font-bold tracking-widest rounded-xs cursor-pointer"
        >
          Envoyer le message
        </Button>
      </form>
    </div>
  );
};
