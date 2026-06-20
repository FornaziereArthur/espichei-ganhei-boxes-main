import { Link } from "@tanstack/react-router";
import tenisImg from "../assets/tenis.png";

interface Props {
  category: "bebes" | "criancas";
  simplesDescription: string;
  personalizadaDescription: string;
}

export function BoxOptions({ category, simplesDescription, personalizadaDescription }: Props) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-3xl bg-primary text-primary-foreground p-8 shadow-xl flex flex-col">
        <span className="text-xs font-bold uppercase tracking-wider opacity-80">Box Simples</span>
        <h3 className="mt-2 text-3xl font-extrabold">3 looks surpresa</h3>
        <svg viewBox="0 0 64 64" className="mt-4 h-20 w-20 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
          <path d="M22 8 L14 14 L8 20 L14 28 L20 24 L20 56 L44 56 L44 24 L50 28 L56 20 L50 14 L42 8 L38 12 C36 16 28 16 26 12 Z" />
        </svg>
        <p className="mt-4 opacity-95 leading-relaxed flex-1">{simplesDescription}</p>
        <p className="mt-4 text-3xl font-extrabold">R$ 440,00</p>
        <Link
          to="/checkout/$category/$box"
          params={{ category, box: "simples" }}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-sun px-6 py-3 font-bold text-sun-foreground hover:opacity-95"
        >
          Assinar Box Simples →
        </Link>
      </div>
      <div className="rounded-3xl bg-secondary text-secondary-foreground p-8 shadow-xl flex flex-col">
        <span className="text-xs font-bold uppercase tracking-wider opacity-80">Box Personalizada</span>
        <h3 className="mt-2 text-3xl font-extrabold">6 looks + 2 sapatos</h3>
        <img src={tenisImg} alt="Tênis" className="mt-4 h-16 md:h-20 w-auto object-contain self-start" />
        <p className="mt-4 opacity-95 leading-relaxed flex-1">{personalizadaDescription}</p>
        <p className="mt-4 text-3xl font-extrabold">R$ 590,00</p>
        <Link
          to="/checkout/$category/$box"
          params={{ category, box: "personalizada" }}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-sun px-6 py-3 font-bold text-sun-foreground hover:opacity-95"
        >
          Assinar Box Personalizada →
        </Link>
      </div>
    </div>
  );
}
