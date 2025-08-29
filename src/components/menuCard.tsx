"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";

type OnChamar = (mesa: string) => void;

interface MenuItemProps {
  title: string;
  price: string;
  description: string;
  quote: string;
  images?: string[];
  image?: string;
  highlight?: boolean;
  onChamarGarcom?: OnChamar;
}

export function MenuCard({
  title,
  price,
  description,
  quote,
  images,
  image,
  onChamarGarcom,
}: MenuItemProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  // Normaliza: se vier só `image`, vira array
  const imgs = React.useMemo(() => {
    const arr = images?.length ? images : (image ? [image] : []);
    return arr;
  }, [images, image]);

  const [index, setIndex] = React.useState(0);
  const total = imgs.length;
  const slides = total ? imgs : ["/menu/placeholder.jpg"];
  const safeTotal = Math.max(total, 1); // evita divisão por zero

  const prev = React.useCallback(() => {
    if (total <= 1) return;
    setIndex(i => (i === 0 ? total - 1 : i - 1));
  }, [total]);

  const next = React.useCallback(() => {
    if (total <= 1) return;
    setIndex(i => (i === total - 1 ? 0 : i + 1));
  }, [total]);

  // Swipe no mobile
  const startX = React.useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    if (total <= 1) return;
    startX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (total <= 1 || startX.current == null) return;
    const delta = e.changedTouches[0].clientX - startX.current;
    const SWIPE = 40;
    if (Math.abs(delta) > SWIPE) delta < 0 ? next() : prev();
    startX.current = null;
  };

  // Teclado (setas)
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (total <= 1) return;
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
    >
      <Card
        className="bg-teal-50 h-full border p-0 border-pink-300 hover:border-pink-500 hover:scale-[1.02] transition-all cursor-pointer rounded-xl "
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {/* ---------- Cabeçalho com CARROSSEL ---------- */}
        <div
          className="relative rounded-t-xl overflow-hidden select-none"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-roledescription={total > 1 ? "carrossel de imagens" : undefined}
        >
          <motion.div
            className="flex"
            // Move por fração do trilho (100% / total) por slide:
            animate={{ x: `-${(index * 100) / safeTotal}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            // Trilho com largura total * 100% (1 slide = 1/safeTotal do trilho):
            style={{ width: `${safeTotal * 100}%` }}
          >
            {slides.map((src, i) => (
              <div
                key={i}
                className="shrink-0"
                style={{ width: `${100 / safeTotal}%` }} // cada slide ocupa 1 fração
              >
                <Image
                  src={src}
                  alt={`${title} - imagem ${i + 1}`}
                  width={1200}
                  height={900}
                  className="w-full h-80 object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </motion.div>

          {/* Gradientes laterais */}
          {total > 1 && (
            <>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/40 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/40 to-transparent" />
            </>
          )}

          {/* Botões de navegação */}
          {total > 1 && (
            <>
              <button
                aria-label="Imagem anterior"
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-pink-500/30 backdrop-blur transition"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <button
                aria-label="Próxima imagem"
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-pink-500/30 backdrop-blur transition"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>

              {/* “Setinha” móvel no mobile */}
              {index < total - 1 && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 md:hidden animate-pulse">
                  <ChevronRight className="w-6 h-6 text-white/80" />
                </div>
              )}

              {/* Indicadores */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Ir para imagem ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 w-2 rounded-full transition ${
                      i === index ? "bg-white" : "bg-white/50 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* ---------- Conteúdo ---------- */}
        <CardHeader>
          <CardTitle className="text-pink-500 text-lg">
            {title} – <span className="text-stone-600">{price}</span>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-stone-500 text-sm leading-relaxed mb-1">{description}</p>
          <p className="italic text-gray-400 text-xs">{quote}</p>
        </CardContent>

        <CardFooter className="mb-3 justify-center">
          <Button asChild className="bg-pink-500 w-full text-[#ffffff]">
            <a
              href="https://api.whatsapp.com/send?phone=5547996078394&text=Ol%C3%A1.%20Gostaria%20de%marcar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar agora
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
