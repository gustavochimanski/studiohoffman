// app/page.tsx
"use client";

import Image from "next/image";
import { CardDescription,  CardTitle } from "@/components/ui/card";
import { useState } from "react";

import { MenuCard } from "../components/menuCard";

const menu = [
  {
    title: "Extensão de Cílios",
    price: "R$ 99,99",
    description:
      "Alongamos seus cílios de forma natural, realçando seu olhar sem pesar. Tudo feito com cuidado para você se sentir confortável e confiante.",
    quote: "",
    images: ["/menu/cilios/1.webp", "/menu/cilios/2.webp", "/menu/cilios/3.png"],
    highlight: false,
  },
  {
    title: "Unha em Gel",
    price: "R$ 99,99",
    description:
      "Deixamos suas unhas bonitas e resistentes, adaptadas ao seu estilo e rotina. Tudo feito com atenção para você sair satisfeita e feliz.",
    quote: "",
    images: ["/menu/unha-em-gel/1.jpg", "/menu/unha-em-gel/2.webp", "/menu/unha-em-gel/3.jpg"],
    highlight: false,
  },
  {
    title: "Tranças",
    price: "R$ 99,99",
    description:
      "Tranças....",
    quote: "",
    images: ["/menu/trancas/1.jpg", "/menu/trancas/2.jpg", "/menu/trancas/3.jpg"],
    highlight: false,
  },
];


export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="p-6 bg-white min-h-screen text-white">
      <header className="text-center mb-10">
        <div className="flex items-center justify-center gap-4 mx-auto w-fit">
          <Image src={"/logo.png"} alt={"Logo"} width={200} height={200} />
        </div>
        <CardTitle className="text-gray-900 italic mt-1 max-w-xl mx-auto">
          Delicadeza em cada detalhe. ❤️
        </CardTitle>
        <CardDescription className="text-gray-700 italic mt-1 max-w-xl mx-auto">
          Porque sua beleza merece atenção, carinho e sofisticação em cada experiência.
        </CardDescription>
      </header>

      <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {menu.map((item, i) => (
          <MenuCard
            key={i}
            title={item.title}
            price={item.price}
            description={item.description}
            quote={item.quote}
            // passa ambos: compatível com 1 ou várias imagens
            image={(item as any).image ?? (item as any).images?.[0]}
            images={(item as any).images}
            onChamarGarcom={() => setModalOpen(true)}
          />
        ))}
      </section>

      {/* <ModalChamarGarcom open={modalOpen} onOpenChange={setModalOpen} /> */}
    </main>
  );
}
