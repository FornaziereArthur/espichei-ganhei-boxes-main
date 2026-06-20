import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState, type ReactNode } from "react";
import { Mascot } from "../components/Mascot";

export const Route = createFileRoute("/checkout/$category/$box")({
  head: () => ({
    meta: [
      { title: "Finalizar assinatura — Espichei, Ganhei" },
      { name: "description", content: "Complete sua assinatura da box de curadoria infantil." },
    ],
  }),
  component: Checkout,
});

const BEBE_IDADES = ["0 a 1 mês", "2 a 3 meses", "3 a 6 meses", "6 a 9 meses", "9 a 12 meses"];
const CRIANCA_IDADES = ["1 ano", "2 anos", "3 anos", "4 anos", "5 anos", "6 anos", "7 anos", "8 anos"];

type Category = "bebes" | "criancas";
type Box = "simples" | "personalizada";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-foreground/80">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-card px-4 py-2.5 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition";

function Checkout() {
  const { category, box } = Route.useParams() as { category: Category; box: Box };
  const navigate = useNavigate();

  const idades = category === "bebes" ? BEBE_IDADES : CRIANCA_IDADES;
  const isPersonalizada = box === "personalizada";
  const isBebe = category === "bebes";

  const steps = useMemo(() => {
    const base = ["Perfil"];
    if (isPersonalizada) base.push("Gostos");
    base.push("Dados pessoais", "Endereço", "Pagamento");
    return base;
  }, [isPersonalizada]);

  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const [form, setForm] = useState({
    idade: idades[0],
    sexo: "Menina",
    nascimento: "",
    altura: "",
    peso: "",
    tamanho: "",
    gostos: "",
    nome: "",
    email: "",
    telefone: "",
    cep: "",
    rua: "",
    numero: "",
    complemento: "",
    cidade: "",
    estado: "",
    cardName: "",
    cardNumber: "",
    cardExp: "",
    cardCvv: "",
  });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <Mascot className="mx-auto h-32 w-32 rounded-2xl object-cover shadow-lg" />
        <div className="mx-auto mt-6 h-20 w-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl shadow-lg shadow-primary/30">
          ✓
        </div>
        <h1 className="mt-6 text-4xl font-extrabold">Compra realizada!</h1>
        <p className="mt-3 text-muted-foreground">
          Obrigada por confiar na nossa curadoria. Sua primeira box está sendo preparada com muito carinho.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">Voltar ao início</Link>
        </div>
      </div>
    );
  }

  const stepName = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link to={isBebe ? "/bebes" : "/criancas"} className="text-sm text-muted-foreground hover:text-foreground">
        ← Voltar
      </Link>

      <div className="mt-4 rounded-3xl bg-card border border-border shadow-xl p-6 md:p-8">
        <header className="mb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${isPersonalizada ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}>
                Box {isPersonalizada ? "Personalizada" : "Simples"} · {isBebe ? "Bebês" : "Crianças"}
              </span>
              <h1 className="mt-3 text-2xl md:text-3xl font-extrabold">{stepName}</h1>
            </div>
            <Mascot className="h-16 w-16 rounded-xl object-cover shadow" />
          </div>

          <div className="mt-5 flex gap-1.5">
            {steps.map((s, i) => (
              <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-primary" : "bg-muted"}`} />
            ))}
          </div>
          <div className="mt-2 text-xs text-muted-foreground">Etapa {step + 1} de {steps.length}</div>
        </header>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (isLast) setDone(true);
            else setStep((s) => s + 1);
          }}
        >
          {stepName === "Perfil" && (
            <>
              <Field label="Idade">
                <select className={inputCls} value={form.idade} onChange={update("idade")}>
                  {idades.map((i) => <option key={i}>{i}</option>)}
                </select>
              </Field>
              <Field label="Sexo">
                <select className={inputCls} value={form.sexo} onChange={update("sexo")}>
                  <option>Menina</option>
                  <option>Menino</option>
                  <option>Prefiro não dizer</option>
                </select>
              </Field>
              <Field label="Data de nascimento da criança 🎁">
                <input required type="date" className={inputCls} value={form.nascimento} onChange={update("nascimento")} />
                <span className="mt-1 block text-xs text-muted-foreground">Enviaremos um brinquedo de presente de aniversário!</span>
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Altura (cm)"><input required className={inputCls} value={form.altura} onChange={update("altura")} /></Field>
                <Field label="Peso (kg)"><input required className={inputCls} value={form.peso} onChange={update("peso")} /></Field>
              </div>
              <Field label="Tamanho de roupa que costuma vestir">
                <input required className={inputCls} placeholder="Ex: P, M, 2, 4..." value={form.tamanho} onChange={update("tamanho")} />
              </Field>
            </>
          )}

          {stepName === "Gostos" && (
            <Field label={isBebe ? "Descreva seu gosto pessoal" : "Descreva o gosto pessoal da criança"}>
              <textarea
                required
                rows={6}
                className={inputCls}
                placeholder="Conte sobre estilos, cores favoritas, personalidade... assim seguimos a vibe certa."
                value={form.gostos}
                onChange={update("gostos")}
              />
            </Field>
          )}

          {stepName === "Dados pessoais" && (
            <>
              <Field label="Nome completo"><input required className={inputCls} value={form.nome} onChange={update("nome")} /></Field>
              <Field label="E-mail"><input required type="email" className={inputCls} value={form.email} onChange={update("email")} /></Field>
              <Field label="Telefone"><input required className={inputCls} value={form.telefone} onChange={update("telefone")} /></Field>
            </>
          )}

          {stepName === "Endereço" && (
            <>
              <div className="grid grid-cols-3 gap-4">
                <Field label="CEP"><input required className={inputCls} value={form.cep} onChange={update("cep")} /></Field>
                <div className="col-span-2"><Field label="Rua"><input required className={inputCls} value={form.rua} onChange={update("rua")} /></Field></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Número"><input required className={inputCls} value={form.numero} onChange={update("numero")} /></Field>
                <Field label="Complemento"><input className={inputCls} value={form.complemento} onChange={update("complemento")} /></Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Cidade"><input required className={inputCls} value={form.cidade} onChange={update("cidade")} /></Field>
                <Field label="Estado"><input required className={inputCls} value={form.estado} onChange={update("estado")} /></Field>
              </div>
            </>
          )}

          {stepName === "Pagamento" && (
            <>
              <Field label="Nome no cartão"><input required className={inputCls} value={form.cardName} onChange={update("cardName")} /></Field>
              <Field label="Número do cartão"><input required inputMode="numeric" maxLength={19} className={inputCls} placeholder="0000 0000 0000 0000" value={form.cardNumber} onChange={update("cardNumber")} /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Validade"><input required className={inputCls} placeholder="MM/AA" value={form.cardExp} onChange={update("cardExp")} /></Field>
                <Field label="CVV"><input required inputMode="numeric" maxLength={4} className={inputCls} placeholder="123" value={form.cardCvv} onChange={update("cardCvv")} /></Field>
              </div>
            </>
          )}

          <div className="flex items-center justify-between gap-3 pt-4">
            <button
              type="button"
              onClick={() => (step === 0 ? navigate({ to: isBebe ? "/bebes" : "/criancas" }) : setStep((s) => s - 1))}
              className="rounded-full border border-input bg-background px-5 py-2.5 font-semibold hover:bg-muted transition"
            >
              Voltar
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 transition"
            >
              {isLast ? "Concluir" : "Continuar →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
