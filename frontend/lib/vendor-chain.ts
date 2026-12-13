import { Factory, Hammer, PencilRuler, Wrench, type LucideIcon } from "lucide-react";

export interface Stage {
    name: string;
    detail: string;
    icon: LucideIcon;
}

export const STAGES: Stage[] = [
    { name: "Design", detail: "Your space, planned", icon: PencilRuler },
    { name: "Manufacture", detail: "Built in our Gigafactory", icon: Factory },
    { name: "Install", detail: "Fitted on site", icon: Hammer },
    { name: "After-sales support", detail: "Help after handover", icon: Wrench },
];

export interface Vendor {
    name: string;
    /** Where it sits in the tangle, as a percentage of the canvas. */
    x: number;
    y: number;
    /** Index of the stage it folds into. */
    stage: number;
}

export const VENDORS: Vendor[] = [
    { name: "Architect", x: 20, y: 16, stage: 0 },
    { name: "Designer", x: 74, y: 24, stage: 0 },
    { name: "Carpenter", x: 80, y: 74, stage: 1 },
    { name: "Fabricator", x: 26, y: 84, stage: 1 },
    { name: "Supplier", x: 50, y: 8, stage: 1 },
    { name: "Contractor", x: 46, y: 62, stage: 2 },
    { name: "Who fixes it later?", x: 26, y: 46, stage: 3 },
];

/** Order in which the tangle's line visits the vendors, chosen so it crosses itself. */
export const TANGLE_ORDER = [0, 2, 6, 1, 3, 4, 5, 0, 3, 1, 6, 4, 2, 5];
