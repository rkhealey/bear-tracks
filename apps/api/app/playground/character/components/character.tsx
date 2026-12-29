"use client";

import { useRive } from "@rive-app/react-webgl2";
import { useState } from "react";

import { CHARACTER_ERROR, CHARACTER_LABEL } from "@/constants/playground";

type CharacterProps = {
  src: string;
  stateMachine: string;
};

export function Character({ src, stateMachine }: CharacterProps) {
  const [hasFailed, setHasFailed] = useState(false);
  const { RiveComponent } = useRive({
    src,
    stateMachine,
    autoplay: true,
    onLoadError: () => setHasFailed(true),
  });

  if (hasFailed) return <p role="alert">{CHARACTER_ERROR}</p>;

  return (
    <div className="aspect-square w-full">
      <RiveComponent role="img" aria-label={CHARACTER_LABEL} />
    </div>
  );
}
