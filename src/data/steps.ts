import { createElement } from "react";
import type { StepMeta } from "../types";

import iconCameras from "../assets/icons/icon-cameras.svg";
import iconPlan from "../assets/icons/icon-plan.svg";
import iconSensors from "../assets/icons/icon-sensors.svg";
import iconProtection from "../assets/icons/icon-protection.svg";

const icon = (src: string, alt: string) =>
  createElement("img", { src, alt, width: 26, height: 26 });

export const STEPS: StepMeta[] = [
  {
    step: 1,
    title: "Choose your cameras",
    icon: icon(iconCameras, "cameras"),
    nextLabel: "Next: Choose your plan",
  },
  {
    step: 2,
    title: "Choose your plan",
    icon: icon(iconPlan, "plan"),
    nextLabel: "Next: Choose your sensors",
  },
  {
    step: 3,
    title: "Choose your sensors",
    icon: icon(iconSensors, "sensors"),
    nextLabel: "Next: Add extra protection",
  },
  {
    step: 4,
    title: "Add extra protection",
    icon: icon(iconProtection, "protection"),
  },
];
