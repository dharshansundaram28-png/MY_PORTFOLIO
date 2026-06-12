import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dharshan S — Full Stack Developer & Cloud Enthusiast" },
      { name: "description", content: "Portfolio of Dharshan S — aspiring Full Stack Web Developer building modern, scalable web applications." },
    ],
  }),
  component: Portfolio,
});
