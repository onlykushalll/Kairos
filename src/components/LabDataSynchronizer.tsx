"use client";

import React, { useEffect } from "react";
import { useLabStore } from "@/store/useLabStore";
import { ChemicalData, ReactionData } from "@/lib/chemistry/types";

export function LabDataSynchronizer() {
  const setChemicals = useLabStore((s) => s.setChemicals);
  const setReactions = useLabStore((s) => s.setReactions);
  const initEngine = useLabStore((s) => s.initEngine);

  useEffect(() => {
    async function fetchData() {
      try {
        const [chemRes, reactRes] = await Promise.all([
          fetch("/api/chemicals"),
          fetch("/api/reactions"),
        ]);

        const rawChemicals = await chemRes.json();
        const rawReactions = await reactRes.json();

        if (Array.isArray(rawChemicals) && Array.isArray(rawReactions)) {
          const chemicals: ChemicalData[] = rawChemicals.map((c: any) => ({
            ...c,
            hazards: typeof c.hazards === 'string' ? JSON.parse(c.hazards) : c.hazards,
            solubility: typeof c.solubility === 'string' ? JSON.parse(c.solubility) : c.solubility,
          }));

          const reactions: ReactionData[] = rawReactions.map((r: any) => ({
            ...r,
            conditions: typeof r.conditions === 'string' ? JSON.parse(r.conditions) : r.conditions,
          }));

          setChemicals(chemicals);
          setReactions(reactions);
          initEngine();
        } else {
          console.warn("API returned invalid data format:", { rawChemicals, rawReactions });
        }
      } catch (err) {
        console.error("Failed to sync lab data:", err);
      }
    }

    fetchData();
  }, [setChemicals, setReactions, initEngine]);

  return null;
}
