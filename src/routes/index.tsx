import { createFileRoute, Link } from "@tanstack/react-router";
import { Mascot } from "../components/Mascot";
import tenisImg from "../assets/tenis.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Espichei, Ganhei — Curadoria de roupas infantis premium" },
      { name: "description", content: "A cada 2 meses, uma caixa de looks premium selecionados para seu filho. Box Simples ou Personalizada, para bebês e crianças até 8 anos." },
      { property: "og:title", content: "Espichei, Ganhei" },
      { property: "og:description", content: "Curadoria premium de roupas infantis, entregue bimestralmente." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[1200px] rounded-full bg-sun/30 blur-[100px] opacity-80" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-foreground">
              Curadoria bimestral · 0 a 8 anos
            </span>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-sm font-extrabold text-primary-foreground shadow-lg shadow-primary/30 animate-pulse">
              🎉 DESCONTO NA PRIMEIRA COMPRA!
            </div>
            <h1 className="mt-4 text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Espichou? <span className="text-primary">Já tem</span> roupa nova esperando.
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-lg">
              Uma curadoria de roupas premium segmentadas por idade, entregue na sua porta a cada 2 meses. Sem corrida ao shopping, sem dor de cabeça.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/bebes" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-bold text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 transition">
                Para bebês
              </Link>
              <Link to="/criancas" className="inline-flex items-center justify-center rounded-full bg-secondary px-6 py-3 text-base font-bold text-secondary-foreground shadow-lg shadow-secondary/25 hover:opacity-95 transition">
                Para crianças
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <Mascot className="w-full max-w-md object-contain drop-shadow-2xl rounded-3xl" />
          </div>
        </div>
      </section>

      {/* BOXES HIGHLIGHTS */}
      <section className="bg-sun/10 border-y border-sun/20 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="aspect-square rounded-3xl bg-primary p-6 text-primary-foreground flex flex-col justify-between shadow-xl hover:scale-[1.02] transition-transform">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Box Simples</span>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold">3</div>
              <div className="text-sm opacity-90 mt-1">looks surpresa</div>
            </div>
          </div>
          <div className="aspect-square rounded-3xl bg-secondary p-6 text-secondary-foreground flex flex-col justify-between shadow-xl hover:scale-[1.02] transition-transform">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Box Personalizada</span>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold">6</div>
              <div className="text-sm opacity-90 mt-1">looks + 2 pares de sapato</div>
            </div>
          </div>
          <div className="aspect-square rounded-3xl bg-sun p-6 text-sun-foreground flex flex-col justify-between shadow-xl hover:scale-[1.02] transition-transform">
            <span className="text-xs font-bold uppercase tracking-wider">A cada</span>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold">2 meses</div>
              <div className="text-sm opacity-80 mt-1">guarda-roupa renovado</div>
            </div>
          </div>
          <div className="aspect-square rounded-3xl bg-card border border-border p-6 flex flex-col justify-between shadow-xl hover:scale-[1.02] transition-transform">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Idades</span>
            <div>
              <div className="text-4xl md:text-5xl font-extrabold">0 → 8</div>
              <div className="text-sm text-muted-foreground mt-1">anos</div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* INFO */}
      <section className="mx-auto max-w-5xl px-4 py-16 space-y-8">
        <article className="rounded-3xl bg-card border border-border p-8 shadow-sm">
          <h2 className="text-2xl font-bold">Sobre o Espichei, Ganhei</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Somos um serviço de venda com curadoria de roupas segmentadas de acordo com a idade de crianças entre 0 a 8 anos.
          </p>
        </article>

        <article className="rounded-3xl bg-sun/40 border border-sun p-8 relative overflow-hidden">
          <div className="flex items-start gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold">Como funciona</h2>
              <p className="mt-3 text-foreground/80 leading-relaxed whitespace-pre-line">
                Maternidade envolve mil tarefas diárias, e nós estamos aqui para aliviar uma dessas demandas. A cada 2 meses enviamos uma caixa com looks selecionados e de qualidade premium para a criança.{"\n\n"}Cuidamos da renovação constante das roupas dos seus filhos, transformando o que seria mais um trabalho em praticidade e tempo livre para você, mãe.
              </p>
            </div>
            <Mascot className="hidden md:block h-32 w-32 rounded-2xl object-cover shadow-lg" />
          </div>
        </article>

        <article className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Opção 1</span>
            <h3 className="mt-2 text-2xl font-bold">Box Simples</h3>
            <svg viewBox="0 0 64 64" className="mt-4 h-20 w-20 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
              <path d="M22 8 L14 14 L8 20 L14 28 L20 24 L20 56 L44 56 L44 24 L50 28 L56 20 L50 14 L42 8 L38 12 C36 16 28 16 26 12 Z" />
            </svg>
            <p className="mt-3 opacity-95 leading-relaxed">
              3 looks surpresa cuidadosamente escolhidos pela nossa curadoria.
            </p>
            <p className="mt-4 text-3xl font-extrabold">R$ 440,00</p>
          </div>
          <div className="rounded-3xl bg-secondary text-secondary-foreground p-8 shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider opacity-80">Opção 2</span>
            <h3 className="mt-2 text-2xl font-bold">Box Personalizada</h3>
            <img src={tenisImg} alt="Tênis" className="mt-4 h-16 md:h-20 w-auto object-contain block" />
            <p className="mt-3 opacity-95 leading-relaxed">
              6 looks e dois pares de sapato. Aqui a mãe pode personalizar os itens ao gosto pessoal ou da criança.
            </p>
            <p className="mt-4 text-3xl font-extrabold">R$ 590,00</p>
          </div>
        </article>

        <div className="text-center pt-4">
          <p className="text-muted-foreground mb-4">Escolha por onde começar:</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/bebes" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Área Bebês (0–12 meses)</Link>
            <Link to="/criancas" className="rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground">Área Crianças (1–8 anos)</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
