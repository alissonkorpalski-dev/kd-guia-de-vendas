import { createFileRoute } from "@tanstack/react-router";
import GtaSalesApp from "@/components/gta/GtaSalesApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guia de Vendas GTA RP | Domine a Arte de Vender" },
      {
        name: "description",
        content:
          "Guia completo para jogadores de GTA RP: abordagem de clientes, scripts de conversa, comandos essenciais e regras gerais para vender mais no roleplay.",
      },
      { property: "og:title", content: "Guia de Vendas GTA RP" },
      {
        property: "og:description",
        content:
          "Aprenda técnicas de abordagem, conversa, comandos e regras para vender no GTA RP.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <GtaSalesApp />;
}
