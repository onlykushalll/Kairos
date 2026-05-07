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

        // Transform hazards and solubility from JSON string to object/array
        const chemicals: ChemicalData[] = rawChemicals.map((c: any) => ({
          ...c,
          hazards: JSON.parse(c.hazards),
          solubility: JSON.parse(c.solubility),
        }));

        // Transform reaction conditions from JSON string
        const reactions: ReactionData[] = rawReactions.map((r: any) => ({
          ...r,
          conditions: JSON.parse(r.conditions),
        }));

        setChemicals(chemicals);
        setReactions(reactions);
        initEngine();
      } catch (err) {
        console.error("Failed to sync lab data:", err);
      }
    }

    fetchData();
  }, [setChemicals, setReactions, initEngine]);

  return null;
}
