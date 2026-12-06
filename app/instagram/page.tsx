import type { Metadata } from "next";
import InstagramSimulation from "./simulation";

export const metadata: Metadata = {
  title: "ArenaSync no Instagram — Simulação interativa",
  description:
    "Veja as peças do ArenaSync em um perfil simulado do Instagram e acesse a Landing Page pelos links.",
};

export default function InstagramPage() {
  return <InstagramSimulation />;
}
