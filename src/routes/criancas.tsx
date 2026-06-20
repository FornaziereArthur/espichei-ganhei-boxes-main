import { createFileRoute } from "@tanstack/react-router";
import { BoxOptions } from "../components/BoxOptions";
import { Mascot } from "../components/Mascot";

export const Route = createFileRoute("/criancas")({
  head: () => ({
    meta: [
      { title: "Crianças (1 a 8 anos) — Espichei, Ganhei" },
      { name: "description", content: "Curadoria de roupas premium para crianças de 1 a 8 anos, entregue a cada 2 meses." },
      { property: "og:title", content: "Área Crianças — Espichei, Ganhei" },
      { property: "og:description", content: "Boxes Simples e Personalizada para crianças de 1 a 8 anos." },
    ],
  }),
  component: Criancas,
});

const IDADES = ["1 ano", "2 anos", "3 anos", "4 anos", "5 anos", "6 anos", "7 anos", "8 anos"];

function Criancas() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="text-center mb-10">
        <Mascot className="mx-auto mb-4 h-24 w-24 rounded-2xl object-cover shadow-lg" />
        <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">Área exclusiva</span>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold">Crianças</h1>
        <p className="mt-3 text-muted-foreground">De 1 a 8 anos, com curadoria que acompanha a personalidade.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {IDADES.map((f) => (
            <span key={f} className="rounded-full bg-card border border-border px-3 py-1.5 text-sm font-medium">
              {f}
            </span>
          ))}
        </div>
      </header>

      <BoxOptions
        category="criancas"
        simplesDescription="3 looks surpresa selecionados pela nossa curadoria, no tamanho e estilo certos para a idade."
        personalizadaDescription="6 looks e dois pares de sapato, com possibilidade de personalizar peças e estilos de acordo com o gosto da criança."
      />
    </div>
  );
}
