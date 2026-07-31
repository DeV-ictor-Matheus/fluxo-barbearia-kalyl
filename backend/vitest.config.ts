import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Roda apenas os testes da fonte. Sem isso, o vitest também varre o
    // dist/ gerado pelo build e executa cada teste em dobro (src + compilado).
    include: ["src/**/*.test.ts"],
    // Ambiente Node: testes de função pura, sem DOM (espelha o front).
    environment: "node",
  },
});
