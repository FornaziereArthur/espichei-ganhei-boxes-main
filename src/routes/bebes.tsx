import { createFileRoute } from "@tanstack/react-router";
import { BoxOptions } from "../components/BoxOptions";
import { Mascot } from "../components/Mascot";

export const Route = createFileRoute("/bebes")({
  head: () => ({
    meta: [
      { title: "Bebês (0 a 12 meses) — Espichei, Ganhei" },
      { name: "description", content: "Curadoria de roupas premium para bebês de 0 a 12 meses, entregue a cada 2 meses." },
      { property: "og:title", content: "Área Bebês — Espichei, Ganhei" },
      { property: "og:description", content: "Boxes Simples e Personalizada para bebês de 0 a 12 meses." },
    ],
  }),
  component: Bebes,
});

const FAIXAS = ["0 a 1 mês", "2 a 3 meses", "3 a 6 meses", "6 a 9 meses", "9 a 12 meses"];

function Bebes() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="text-center mb-10">
        <Mascot className="mx-auto mb-4 h-24 w-24 rounded-2xl object-cover shadow-lg" />
        <span className="inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold">Área exclusiva</span>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold">Bebês</h1>
        <p className="mt-3 text-muted-foreground">Segmentação por idade para conforto e tamanho perfeitos.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {FAIXAS.map((f) => (
            <span key={f} className="rounded-full bg-card border border-border px-3 py-1.5 text-sm font-medium">
              {f}
            </span>
          ))}
        </div>
      </header>

      <BoxOptions
        category="bebes"
        simplesDescription="A Box Simples contém 1 body com meia, luvinha e touca + 1 body com calça + 1 macacão."
        personalizadaDescription="A Box Personalizada contém 2 bodies com meia, luvinha e touca + 2 bodies com calça + 2 macacões + 2 pares de sapatinhos. Você ainda personaliza cores e estilos ao gosto do bebê."
      />
    </div>
  );
}
