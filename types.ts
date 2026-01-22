
export interface FormulaSlot {
  id: number;
  name: string;
  color: string;
}

export interface Consequence {
  id: number;
  text: string;
}

export const DEFAULT_FORMULAS: FormulaSlot[] = [
  { id: 0, name: "Coulomb's Law", color: "#F43F5E" }, // Rose 500
  { id: 1, name: "Gauss's Law", color: "#F59E0B" },  // Amber 500
  { id: 2, name: "Ohm's Law", color: "#10B981" },    // Emerald 500
  { id: 3, name: "Faraday's Law", color: "#3B82F6" }, // Blue 500
  { id: 4, name: "Ampere's Law", color: "#8B5CF6" },  // Violet 500
  { id: 5, name: "Lens Maker", color: "#EC4899" },    // Pink 500
  { id: 6, name: "Biot-Savart", color: "#06B6D4" },   // Cyan 500
  { id: 7, name: "Einstein PE", color: "#84CC16" },   // Lime 500
  { id: 8, name: "Boher Radius", color: "#F97316" },  // Orange 500
  { id: 9, name: "Wheatstone", color: "#6366F1" },    // Indigo 500
];

export const DEFAULT_REWARDS: Consequence[] = [
  { id: 0, text: "Extra 5 Points" },
  { id: 1, text: "A Chocolate" },
  { id: 2, text: "Clap from Class" },
  { id: 3, text: "Sticker" },
];

export const DEFAULT_PUNISHMENTS: Consequence[] = [
  { id: 0, text: "Solve 1 Numerical" },
  { id: 1, text: "Explain the unit" },
  { id: 2, text: "Write formula 5 times" },
  { id: 3, text: "Next turn skipped" },
];
