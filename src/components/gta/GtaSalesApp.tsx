import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  ChevronDown,
  Trophy,
  Crown,
  DollarSign,
  Car,
  XCircle,
  CheckCircle,
  MessageCircle,
  Target,
  Star,
  BookOpen,
  Wind,
  Heart,
  Eye,
  ShoppingCart,
  Zap,
  Users,
  ClipboardList,
  Shield,
  Download,
} from "lucide-react";

import { downloadProjectZip } from "@/lib/download-code.functions";

type Tab = "abordagem" | "conversa" | "comandos" | "regras";

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "abordagem", label: "COMO CHEGAR NO CLIENTE", icon: <Target size={15} /> },
  { id: "conversa", label: "INICIAR A CONVERSA", icon: <MessageCircle size={15} /> },
  { id: "comandos", label: "COMANDOS", icon: <Zap size={15} /> },
  { id: "regras", label: "REGRAS GERAIS", icon: <Shield size={15} /> },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-1 h-6 bg-[#cc0000]" />
      <h2
        className="text-2xl font-bold text-[#f0f0f0] tracking-wider"
        style={{ fontFamily: "Oswald, sans-serif" }}
      >
        {children}
      </h2>
    </div>
  );
}

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-[10px] tracking-[0.3em] text-[#cc0000] uppercase mb-4 flex items-center gap-2"
      style={{ fontFamily: "Share Tech Mono, monospace" }}
    >
      <div className="w-3 h-px bg-[#cc0000]" />
      {children}
    </div>
  );
}

function PerfilCard({
  emoji,
  icon,
  titulo,
  sinais,
  como,
}: {
  emoji: string;
  icon: React.ReactNode;
  titulo: string;
  sinais: string[];
  como: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#cc0000]/30 bg-[#0f0f0f] hover:border-[#cc0000]/70 transition-all duration-200">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#1a0000] border border-[#cc0000]/40 flex items-center justify-center text-[#cc0000] shrink-0">
            {icon}
          </div>
          <span
            className="text-[#f0f0f0] font-bold text-sm uppercase tracking-wide group-hover:text-[#ff1a1a] transition-colors"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            {emoji} {titulo}
          </span>
        </div>
        <ChevronDown
          size={15}
          className={`text-[#cc0000] transition-transform duration-300 shrink-0 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-[#cc0000]/15 pt-4">
          <ul className="space-y-1.5 mb-4">
            {sinais.map((s) => (
              <li key={s} className="flex items-start gap-2">
                <div className="w-1 h-1 bg-[#cc0000] rounded-full mt-2 shrink-0" />
                <span className="text-[#888888] text-sm" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                  {s}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-l-2 border-[#cc0000]/50 pl-3 bg-[#1a0000]/30 py-2 pr-3">
            <div
              className="text-[9px] text-[#cc0000] tracking-widest uppercase mb-1"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              COMO ABORDAR
            </div>
            <p className="text-[#aaaaaa] text-sm" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              {como}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ChatBubble({ tipo, texto }: { tipo: "voce" | "cliente"; texto: string }) {
  return (
    <div className={`flex ${tipo === "voce" ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
          tipo === "voce"
            ? "bg-[#cc0000]/20 border border-[#cc0000]/50 text-[#f0f0f0]"
            : "bg-[#1a1a1a] border border-[#2a2a2a] text-[#aaaaaa]"
        }`}
        style={{ fontFamily: "Rajdhani, sans-serif" }}
      >
        <div
          className="text-[9px] mb-1 tracking-widest uppercase"
          style={{
            fontFamily: "Share Tech Mono, monospace",
            color: tipo === "voce" ? "#cc0000" : "#444444",
          }}
        >
          {tipo === "voce" ? "VOCÊ" : "CLIENTE"}
        </div>
        {texto}
      </div>
    </div>
  );
}

function StepRow({
  num,
  frase,
  desc,
}: {
  num: string;
  frase: string;
  desc?: string;
}) {
  return (
    <div className="flex gap-4 group py-3 border-b border-[#1a1a1a] last:border-0">
      <div className="w-8 h-8 border-2 border-[#cc0000] bg-[#1a0000] flex items-center justify-center shrink-0 mt-0.5">
        <span
          className="text-[#ff1a1a] font-bold text-xs"
          style={{ fontFamily: "Share Tech Mono, monospace" }}
        >
          {num}
        </span>
      </div>
      <div>
        <p
          className="text-[#f0f0f0] text-sm font-semibold mb-0.5 group-hover:text-[#ff1a1a] transition-colors"
          style={{ fontFamily: "Oswald, sans-serif", letterSpacing: "0.04em" }}
        >
          {frase}
        </p>
        {desc && (
          <p className="text-[#666666] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
            {desc}
          </p>
        )}
      </div>
    </div>
  );
}

function CmdCard({
  emoji,
  icon,
  nome,
  funcao,
  quando,
  nunca,
  regra,
}: {
  emoji: string;
  icon: React.ReactNode;
  nome: string;
  funcao: string;
  quando: string[];
  nunca: string[];
  regra: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#cc0000]/25 bg-[#0f0f0f] hover:border-[#cc0000]/60 transition-all duration-200">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-5 py-4 group"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#1a0000] border border-[#cc0000]/40 flex items-center justify-center text-[#cc0000] shrink-0">
            {icon}
          </div>
          <div className="text-left">
            <div
              className="text-[9px] text-[#cc0000] tracking-widest uppercase mb-0.5"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              {emoji} COMANDO
            </div>
            <span
              className="text-[#f0f0f0] font-bold text-base uppercase tracking-wider group-hover:text-[#ff1a1a] transition-colors"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              {nome}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#555555] text-xs hidden sm:block" style={{ fontFamily: "Rajdhani, sans-serif" }}>
            {funcao}
          </span>
          <ChevronDown
            size={15}
            className={`text-[#cc0000] transition-transform duration-300 shrink-0 ${open ? "rotate-180" : ""}`}
          />
        </div>
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-[#cc0000]/15 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div
              className="text-[9px] text-[#00cc66] tracking-widest uppercase mb-2"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              ✅ QUANDO USAR
            </div>
            <ul className="space-y-1">
              {quando.map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <CheckCircle size={11} className="text-[#00cc66] mt-0.5 shrink-0" />
                  <span className="text-[#888888] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    {w}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div
              className="text-[9px] text-[#cc0000] tracking-widest uppercase mb-2"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              ❌ NUNCA FAÇA
            </div>
            <ul className="space-y-1">
              {nunca.map((n) => (
                <li key={n} className="flex items-start gap-2">
                  <XCircle size={11} className="text-[#cc0000] mt-0.5 shrink-0" />
                  <span className="text-[#888888] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    {n}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 border-l-2 border-[#cc0000]/50 pl-3 bg-[#1a0000]/30 py-2 pr-3">
            <div
              className="text-[9px] text-[#cc0000] tracking-widest uppercase mb-1"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              REGRA
            </div>
            <p className="text-[#aaaaaa] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              {regra}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GtaSalesApp() {
  const [activeTab, setActiveTab] = useState<Tab>("abordagem");
  const [isDownloading, setIsDownloading] = useState(false);
  const getZip = useServerFn(downloadProjectZip);

  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const base64 = await getZip();
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "projeto-gta-rp.zip";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0]" style={{ fontFamily: "Rajdhani, sans-serif" }}>

      {/* Top bar */}
      <div className="bg-[#cc0000] px-4 py-1.5 flex items-center justify-center gap-2">
        <span
          className="text-white text-[10px] tracking-[0.35em] uppercase"
          style={{ fontFamily: "Share Tech Mono, monospace" }}
        >
          MANUAL OFICIAL DE VENDAS — TOMATÃO 🍅
        </span>
      </div>

      {/* Header */}
      <header className="border-b border-[#cc0000]/30 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#cc0000] flex items-center justify-center">
            <BookOpen size={20} className="text-white" />
          </div>
          <div>
            <div
              className="text-[10px] text-[#cc0000] tracking-[0.3em] uppercase"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              PASTA DE VENDAS
            </div>
            <div
              className="text-xl font-bold text-[#f0f0f0] leading-none tracking-wider"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              TOMATÃO
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#cc0000] animate-pulse rounded-full" />
            <span
              className="text-[#cc0000] text-xs tracking-widest uppercase"
              style={{ fontFamily: "Share Tech Mono, monospace" }}
            >
              GTA RP — VIPs & ITENS PREMIUM
            </span>
          </div>
  
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 py-14 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-[#cc0000]/5 blur-3xl rounded-full" />
          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg,transparent,transparent 40px,#cc0000 40px,#cc0000 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,#cc0000 40px,#cc0000 41px)",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div
            className="text-[10px] tracking-[0.4em] text-[#cc0000] uppercase mb-4"
            style={{ fontFamily: "Share Tech Mono, monospace" }}
          >
            GUIA COMPLETO DE VENDAS
          </div>
          <h1
            className="text-5xl sm:text-7xl font-bold text-[#f0f0f0] leading-none tracking-tight mb-1"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            VENDA COMO
          </h1>
          <h1
            className="text-5xl sm:text-7xl font-bold text-[#cc0000] leading-none tracking-tight mb-6"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            UM PRO
          </h1>
          <p
            className="text-[#888888] text-lg max-w-xl mx-auto leading-relaxed"
            style={{ fontFamily: "Rajdhani, sans-serif" }}
          >
            Uma boa venda não começa mostrando um VIP. Ela começa entendendo o cliente.
            Quanto melhor você conhecer a necessidade dele, maiores serão as chances de vender.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="flex items-center mx-6 mb-10">
        <div className="flex-1 h-px bg-[#cc0000]/40" />
        <div className="w-2 h-2 bg-[#cc0000] rotate-45 mx-3" />
        <div className="flex-1 h-px bg-[#cc0000]/40" />
      </div>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 pb-20">

        {/* Tabs */}
        <nav className="flex flex-wrap gap-1 mb-8 border-b border-[#cc0000]/20">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs tracking-widest uppercase transition-all duration-200 border-b-2 -mb-px ${
                activeTab === t.id
                  ? "border-[#cc0000] text-[#ff1a1a] bg-[#1a0000]/40"
                  : "border-transparent text-[#555555] hover:text-[#888888] hover:border-[#cc0000]/30"
              }`}
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              <span className={activeTab === t.id ? "text-[#ff1a1a]" : "text-[#444444]"}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>

        {/* ── ABORDAGEM ── */}
        {activeTab === "abordagem" && (
          <div className="animate-in fade-in duration-300">
            <SectionTitle>01 • COMO CHEGAR NO CLIENTE</SectionTitle>
            <p className="text-[#777777] text-base mb-8 max-w-2xl" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              A primeira impressão é a mais importante. Evite chegar oferecendo um VIP diretamente.
              O objetivo é criar uma conversa natural, entender o jogador e só depois apresentar a solução ideal.
            </p>

            <SubLabel>O QUE OBSERVAR ANTES DE ABORDAR</SubLabel>
            <p className="text-[#666666] text-sm mb-5" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              Cada jogador compra por um motivo diferente. Antes de iniciar uma conversa, tente identificar o perfil dele.
            </p>

            <div className="space-y-2 mb-10">
              <PerfilCard
                emoji="🏆"
                icon={<Trophy size={17} />}
                titulo="Cliente Ambicioso"
                sinais={[
                  "Quer crescer rápido.",
                  "Gosta de evoluir antes dos outros.",
                  "Quer ter os melhores itens da cidade.",
                ]}
                como="Mostre como um VIP ou pacote pode acelerar a evolução dele e economizar tempo."
              />
              <PerfilCard
                emoji="👑"
                icon={<Crown size={17} />}
                titulo="Cliente Orgulhoso"
                sinais={[
                  "Gosta de status.",
                  "Quer se destacar.",
                  "Valoriza itens exclusivos.",
                ]}
                como="Fale sobre exclusividade e destaque os benefícios que poucos jogadores possuem."
              />
              <PerfilCard
                emoji="💰"
                icon={<DollarSign size={17} />}
                titulo="Cliente Focado em Dinheiro"
                sinais={[
                  "Procura formas de ganhar mais dinheiro.",
                  "Gosta de farm.",
                  "Busca vantagens para evoluir mais rápido.",
                ]}
                como="Explique como determinado produto pode ajudar a ganhar mais dinheiro ou economizar tempo."
              />
              <PerfilCard
                emoji="🚗"
                icon={<Car size={17} />}
                titulo="Cliente Apaixonado por Carros"
                sinais={[
                  "Vive olhando veículos.",
                  "Gosta de trocar de carro.",
                  "Quer montar uma garagem.",
                ]}
                como="Converse primeiro sobre carros e, depois, apresente produtos relacionados."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {/* O que não fazer */}
              <div>
                <SubLabel>❌ O QUE NÃO FAZER</SubLabel>
                <div className="border border-[#cc0000]/25 bg-[#0f0f0f] p-4">
                  {[
                    "Não chegue dizendo: \"Quer comprar VIP?\"",
                    "Não envie catálogo logo no início.",
                    "Não faça spam.",
                    "Não fique insistindo.",
                    "Não copie e cole a mesma mensagem para todos.",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 py-2 border-b border-[#1a1a1a] last:border-0">
                      <XCircle size={13} className="text-[#cc0000] mt-0.5 shrink-0" />
                      <span className="text-[#777777] text-sm" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Como puxar assunto */}
              <div>
                <SubLabel>✅ COMO PUXAR ASSUNTO</SubLabel>
                <div className="border border-[#00cc66]/20 bg-[#0f0f0f] p-4 mb-4">
                  <p className="text-[#666666] text-xs mb-3" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    Comece sempre naturalmente. Exemplos:
                  </p>
                  {[
                    "E aí, mano! Tá curtindo a cidade?",
                    "Começou faz pouco tempo?",
                    "Tá focando em quê?",
                    "Tá gostando da cidade?",
                    "Tá precisando de alguma ajuda?",
                  ].map((ex) => (
                    <div key={ex} className="flex items-center gap-2 py-1.5 border-b border-[#1a1a1a] last:border-0">
                      <CheckCircle size={12} className="text-[#00cc66] shrink-0" />
                      <span className="text-[#aaaaaa] text-sm italic" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        "{ex}"
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Identificando a necessidade */}
            <SubLabel>🎯 IDENTIFICANDO A NECESSIDADE</SubLabel>
            <p className="text-[#666666] text-sm mb-4" style={{ fontFamily: "Rajdhani, sans-serif" }}>
              Faça perguntas simples. As respostas vão mostrar exatamente qual produto faz mais sentido oferecer.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-10">
              {[
                "Qual teu foco na cidade?",
                "Tá farmando?",
                "Curte mais RP?",
                "Gosta de carros?",
                "Tá querendo crescer rápido?",
              ].map((q) => (
                <div
                  key={q}
                  className="border border-[#cc0000]/25 bg-[#0f0f0f] px-3 py-2.5 text-center hover:border-[#cc0000]/60 transition-colors"
                >
                  <span className="text-[#aaaaaa] text-sm italic" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                    "{q}"
                  </span>
                </div>
              ))}
            </div>

            {/* Regra de ouro */}
            <div className="border-l-4 border-[#cc0000] bg-[#1a0000]/40 p-6">
              <div
                className="text-[10px] text-[#cc0000] tracking-[0.35em] uppercase mb-3"
                style={{ fontFamily: "Share Tech Mono, monospace" }}
              >
                ⭐ REGRA DE OURO
              </div>
              <p
                className="text-[#f0f0f0] text-lg font-semibold mb-3"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Não venda um VIP. Venda uma solução.
              </p>
              <p className="text-[#777777] text-sm mb-3" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                O cliente compra:
              </p>
              <div className="flex flex-wrap gap-2">
                {["Tempo.", "Facilidade.", "Status.", "Exclusividade.", "Evolução.", "Economia."].map((v) => (
                  <span
                    key={v}
                    className="border border-[#cc0000]/40 bg-[#cc0000]/10 text-[#cc0000] text-xs px-3 py-1"
                    style={{ fontFamily: "Oswald, sans-serif", letterSpacing: "0.05em" }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── CONVERSA ── */}
        {activeTab === "conversa" && (
          <div className="animate-in fade-in duration-300">
            <SectionTitle>02 • COMO INICIAR A CONVERSA</SectionTitle>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <SubLabel>PASSO A PASSO</SubLabel>
                <div className="border border-[#cc0000]/20 bg-[#0f0f0f] px-5 py-2">
                  <StepRow num="1" frase="Cumprimente" desc='"E aí, mano! Tudo certo?"' />
                  <StepRow num="2" frase="Quebre o gelo" desc='"Tá curtindo a cidade?"' />
                  <StepRow num="3" frase="Descubra o objetivo" desc='"Tá focando em quê atualmente?"' />
                  <StepRow num="4" frase="Descubra a necessidade" desc='"O que você mais tá querendo fazer na cidade?"' />
                  <StepRow
                    num="5"
                    frase="Apresente a solução"
                    desc='"Acho que tenho um pacote que combina exatamente com o que você procura."'
                  />
                  <StepRow
                    num="6"
                    frase="Explique o produto"
                    desc="Mostre apenas o produto que realmente faz sentido para aquele cliente."
                  />
                  <StepRow
                    num="7"
                    frase="Feche naturalmente"
                    desc="Nunca pressione. Explique tudo com calma."
                  />
                </div>
              </div>

              <div>
                <SubLabel>EXEMPLO REAL DE CONVERSA</SubLabel>
                <div className="border border-[#cc0000]/20 bg-[#0f0f0f] p-4">
                  <ChatBubble tipo="voce" texto="E aí, mano! Tranquilo?" />
                  <ChatBubble tipo="cliente" texto="Salve." />
                  <ChatBubble tipo="voce" texto="Tá curtindo a cidade?" />
                  <ChatBubble tipo="cliente" texto="Sim." />
                  <ChatBubble tipo="voce" texto="Tá focando em quê?" />
                  <ChatBubble tipo="cliente" texto="Quero conceguir mais farm ta foda ficar 1 hora parado farmando." />
                  <ChatBubble
                    tipo="voce"
                    texto="Boa! Tem um vip que ajuda bastante quem quer evoluir mais rápido. Posso te mostrar?"
                  />
                </div>

                <div className="mt-4 p-4 border border-[#cc0000]/30 bg-[#1a0000]/30">
                  <div className="flex items-center gap-2 mb-3">
                    <Star size={13} className="text-[#cc0000]" />
                    <span
                      className="text-[#cc0000] text-[10px] uppercase tracking-widest"
                      style={{ fontFamily: "Share Tech Mono, monospace" }}
                    >
                      DESCUBRA ANTES DE OFERECER
                    </span>
                  </div>
                  {[
                    "O que ele gosta.",
                    "Qual é o objetivo dele.",
                    "O que falta para evoluir.",
                    "O que realmente precisa.",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 py-1.5 border-b border-[#1a1a1a] last:border-0">
                      <div className="w-1 h-1 bg-[#cc0000] rounded-full shrink-0" />
                      <span className="text-[#888888] text-sm" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        {item}
                      </span>
                    </div>
                  ))}
                  <p
                    className="text-[#555555] text-xs mt-3 italic"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    Só depois apresente o produto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── COMANDOS ── */}
        {activeTab === "comandos" && (
          <div className="animate-in fade-in duration-300">
            <SectionTitle>03 • COMANDOS</SectionTitle>

            <div className="space-y-2 mb-10">
              <CmdCard
                emoji="🪽"
                icon={<Wind size={17} />}
                nome="NC"
                funcao="Voar e se locomover rapidamente"
                quando={[
                  "Para chegar rapidamente até um cliente.",
                  "Durante atendimentos.",
                  "Para economizar tempo.",
                ]}
                nunca={[
                  "Ativar em locais movimentados.",
                  "Usar na frente de jogadores.",
                  "Utilizar durante RP.",
                ]}
                regra="Sempre ative o NC em um local escondido, onde ninguém esteja vendo. Antes de voltar para perto dos jogadores, desative o comando."
              />
              <CmdCard
                emoji="❤️"
                icon={<Heart size={17} />}
                nome="GOD"
                funcao="Reviver ou restaurar o personagem"
                quando={[
                  "Apenas durante vendas.",
                  "Quando realmente for necessário.",
                ]}
                nunca={[
                  "Utilizar durante ações de RP.",
                  "Utilizar durante confrontos.",
                  "Utilizar fora do contexto de vendas.",
                ]}
                regra="O GOD existe para auxiliar o atendimento. Nunca utilize durante ações de RP."
              />
              <CmdCard
                emoji="👁"
                icon={<Eye size={17} />}
                nome="WALL"
                funcao="Visualizar através das paredes"
                quando={[
                  "Apenas durante vendas.",
                  "Quando precisar localizar um cliente.",
                ]}
                nunca={[
                  "Utilizar fora do atendimento.",
                  "Deixar ativado sem necessidade.",
                ]}
                regra="Ative apenas durante o atendimento e desative após finalizar a venda."
              />
              <CmdCard
                emoji="📊"
                icon={<ShoppingCart size={17} />}
                nome="PURCHASED"
                funcao="Consultar histórico de gastos do jogador"
                quando={[
                  "Ver o que o cliente já gastou na cidade.",
                  "Entender o perfil de consumo do cliente.",
                  "Identificar quais produtos podem fazer mais sentido oferecer.",
                ]}
                nunca={[
                  "Nunca revele ao cliente as informações obtidas.",
                  "Não use para pressionar o cliente.",
                ]}
                regra="Nunca revele ao cliente quanto ele já gastou ou qualquer informação obtida através desse comando. Utilize essas informações apenas para oferecer um atendimento mais estratégico."
              />
              <CmdCard
                emoji="🚶"
                icon={<Zap size={17} />}
                nome="TPTO"
                funcao="Teleporta você até o cliente"
                quando={[
                  "Para iniciar um atendimento.",
                  "Para voltar até um cliente.",
                  "Para economizar tempo.",
                ]}
                nunca={[
                  "Utilizar durante RP.",
                  "Teleportar sem necessidade.",
                ]}
                regra="Utilize apenas durante atendimentos relacionados às vendas."
              />
              <CmdCard
                emoji="👥"
                icon={<Users size={17} />}
                nome="TPTOME"
                funcao="Teleporta o cliente até você"
                quando={[
                  "Quando o cliente aceitar ir até um local reservado.",
                  "Para realizar a venda com tranquilidade.",
                ]}
                nunca={[
                  "Puxar um cliente sem avisar.",
                  "Utilizar durante RP.",
                  "Trazer jogadores para locais inadequados.",
                ]}
                regra="Sempre avise o cliente antes de utilizar o comando e leve-o para um local discreto."
              />
            </div>

            {/* Tabela resumo */}
            <SubLabel>📋 RESUMO DOS COMANDOS</SubLabel>
            <div className="border border-[#cc0000]/25 bg-[#0f0f0f] overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#cc0000]/30 bg-[#1a0000]/50">
                    {["Comando", "Função", "Quando usar"].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-[10px] tracking-widest text-[#cc0000] uppercase"
                        style={{ fontFamily: "Share Tech Mono, monospace" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { cmd: "NC", fn: "Voar e se locomover", quando: "Apenas em atendimentos e sempre em locais escondidos" },
                    { cmd: "GOD", fn: "Reviver o personagem", quando: "Apenas durante vendas" },
                    { cmd: "WALL", fn: "Localizar clientes através das paredes", quando: "Apenas durante atendimentos" },
                    { cmd: "PURCHASED", fn: "Consultar histórico de gastos do cliente", quando: "Antes de oferecer produtos" },
                    { cmd: "TPTO", fn: "Ir até o cliente", quando: "Para iniciar ou continuar um atendimento" },
                    { cmd: "TPTOME", fn: "Trazer o cliente até você", quando: "Quando ele concordar em ser teleportado" },
                  ].map((row, i) => (
                    <tr
                      key={row.cmd}
                      className={`border-b border-[#1a1a1a] last:border-0 hover:bg-[#1a0000]/20 transition-colors ${
                        i % 2 === 0 ? "" : "bg-[#0f0f0f]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <code
                          className="text-[#ff1a1a] font-bold text-xs px-2 py-0.5 bg-[#1a0000] border border-[#cc0000]/30"
                          style={{ fontFamily: "Share Tech Mono, monospace" }}
                        >
                          {row.cmd}
                        </code>
                      </td>
                      <td className="px-4 py-3 text-[#888888] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        {row.fn}
                      </td>
                      <td className="px-4 py-3 text-[#666666] text-xs" style={{ fontFamily: "Rajdhani, sans-serif" }}>
                        {row.quando}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── REGRAS ── */}
        {activeTab === "regras" && (
          <div className="animate-in fade-in duration-300">
            <SectionTitle>📌 REGRAS GERAIS</SectionTitle>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {[
                "Seja sempre educado e profissional.",
                "Nunca pressione um cliente para comprar.",
                "Descubra primeiro o que ele realmente procura.",
                "Ofereça apenas produtos que façam sentido para aquele perfil.",
                "Utilize os comandos administrativos apenas para facilitar o atendimento.",
                "Nunca utilize comandos durante ações de RP.",
                "Sempre seja discreto ao utilizar qualquer comando.",
                "Nunca utilize comandos na frente de outros jogadores.",
                "Sempre desative todos os comandos após finalizar o atendimento.",
              ].map((regra, i) => (
                <div
                  key={regra}
                  className="flex items-start gap-3 border border-[#cc0000]/20 bg-[#0f0f0f] p-4 hover:border-[#cc0000]/50 transition-colors group"
                >
                  <div className="w-6 h-6 bg-[#cc0000]/15 border border-[#cc0000]/40 flex items-center justify-center shrink-0">
                    <span
                      className="text-[#cc0000] text-[10px] font-bold"
                      style={{ fontFamily: "Share Tech Mono, monospace" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p
                    className="text-[#888888] text-sm leading-relaxed group-hover:text-[#aaaaaa] transition-colors"
                    style={{ fontFamily: "Rajdhani, sans-serif" }}
                  >
                    {regra}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-l-4 border-[#cc0000] bg-[#1a0000]/40 p-6">
              <h3
                className="text-lg font-bold text-[#cc0000] mb-3 tracking-wider"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                PALAVRAS FINAIS — TOMATÃO 🍅
              </h3>
              <p
                className="text-[#aaaaaa] text-base leading-relaxed italic"
                style={{ fontFamily: "Rajdhani, sans-serif" }}
              >
                "Uma boa venda não começa mostrando um VIP. Ela começa entendendo o cliente.
                Quanto melhor você conhecer a necessidade dele, maiores serão as chances de fechar a venda."
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-6 h-px bg-[#cc0000]" />
                <span
                  className="text-[#cc0000] text-xs tracking-widest uppercase"
                  style={{ fontFamily: "Share Tech Mono, monospace" }}
                >
                  TOMATÃO
                </span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#cc0000]/20 px-6 py-6 text-center">
        <div
          className="text-[10px] tracking-[0.4em] text-[#2a2a2a] uppercase"
          style={{ fontFamily: "Share Tech Mono, monospace" }}
        >
          PASTA DE VENDAS © TOMATÃO 🍅 — DOCUMENTO CONFIDENCIAL — GTA RP
        </div>
      </footer>
    </div>
  );
}
