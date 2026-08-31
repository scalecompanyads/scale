/**
 * Contador persistente de chamadas pagas, com teto no free tier.
 *
 * Um contador em memória não serve: ele zera a cada execução, e três rodadas de
 * 400 chamadas furam o free tier de 1.000 sem nenhum aviso — a API não recusa,
 * ela cobra. Por isso o consumo é gravado em disco, por mês.
 *
 * LIMITE DESTA GARANTIA: o ledger só enxerga o que passou por aqui. Chamadas
 * feitas fora (curl na mão, outro projeto usando a mesma chave) não são
 * contadas. A fonte da verdade é o console do Google Cloud; isto é um
 * guarda-corpo, não um extrato.
 */

import fs from "node:fs";
import path from "node:path";

export class BudgetExhausted extends Error {
  constructor(message, { used, limit, month }) {
    super(message);
    this.name = "BudgetExhausted";
    this.used = used;
    this.limit = limit;
    this.month = month;
  }
}

const currentMonth = () => new Date().toISOString().slice(0, 7);

function readLedger(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return {};
  }
}

/**
 * @param file    caminho do ledger (JSON, `{ "2026-08": 189 }`)
 * @param limit   teto efetivo desta execução; nunca acima do free tier
 * @param freeTier teto rígido do mês
 */
export function createPersistentBudget({ file, limit, freeTier }) {
  const month = currentMonth();
  // O ledger é relido a cada acesso, não cacheado: outra execução em paralelo
  // pode ter gasto chamadas no intervalo.
  // O teto nunca sobe acima do free tier, mesmo que peçam.
  const effectiveLimit = Math.min(limit ?? freeTier, freeTier);

  return {
    month,
    limit: effectiveLimit,
    freeTier,
    get used() {
      return readLedger(file)[month] ?? 0;
    },
    get remaining() {
      return Math.max(0, effectiveLimit - this.used);
    },

    /** Reserva uma chamada. Lança BudgetExhausted ANTES de gastar. */
    consume() {
      const current = readLedger(file);
      const used = current[month] ?? 0;

      if (used >= effectiveLimit) {
        throw new BudgetExhausted(
          `Limite de ${effectiveLimit} chamadas atingido em ${month} (free tier: ${freeTier}).`,
          { used, limit: effectiveLimit, month },
        );
      }

      current[month] = used + 1;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      // Grava a cada chamada: um crash no meio da coleta não pode "devolver"
      // chamadas que o Google já contou.
      fs.writeFileSync(file, JSON.stringify(current, null, 2), "utf8");
      return used + 1;
    },
  };
}
