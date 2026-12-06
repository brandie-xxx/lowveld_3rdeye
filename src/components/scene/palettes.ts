// Shared (server + client) colour palettes for <LowveldScene>.
export type ScenePalette = {
  sky: string[];
  sun: string;
  sunGlow: string;
  sunSize: number;
  far: string;
  mid: string;
  near: string;
  fg: string;
  haze: string;
  bulb: string;
  stars: number;
};

export const palettes = {
  dusk: {
    sky: ["#081c14", "#163a2b", "#3f5236", "#b8753f", "#f2b067"],
    sun: "#ffe0a6",
    sunGlow: "#ffb35c",
    sunSize: 74,
    far: "#5e6343",
    mid: "#2c4330",
    near: "#173024",
    fg: "#0a1912",
    haze: "#f6b46a",
    bulb: "#ffd48a",
    stars: 34,
  },
  night: {
    sky: ["#030907", "#061410", "#0c241b", "#163a2b", "#21503a"],
    sun: "#eef5df",
    sunGlow: "#cfe8c4",
    sunSize: 30,
    far: "#1b3a2b",
    mid: "#122a1f",
    near: "#0c1f17",
    fg: "#06120d",
    haze: "#4f8a5e",
    bulb: "#ffd48a",
    stars: 60,
  },
  dawn: {
    sky: ["#14302a", "#2f5c4a", "#7fa77b", "#d9c48e", "#f6ddae"],
    sun: "#fff4d4",
    sunGlow: "#ffe2a0",
    sunSize: 60,
    far: "#7c9271",
    mid: "#4b6b4c",
    near: "#284531",
    fg: "#132a1e",
    haze: "#fbe7b8",
    bulb: "#fff0c2",
    stars: 0,
  },
} satisfies Record<string, ScenePalette>;
