"use client";

import { useEffect, useMemo, useState } from "react";
import type { IconState } from "../lib/icon-model.js";
import { createInteraction } from "../lib/interaction.ts";

export function useIconState(clickMs = 900) {
  const [state, update] = useState<IconState>("idle");
  const interaction = useMemo(() => createInteraction(update, clickMs), [clickMs]);
  useEffect(() => interaction.clear, [interaction]);
  const { setState, trigger, handlers } = interaction;
  return { state, setState, trigger, handlers };
}
