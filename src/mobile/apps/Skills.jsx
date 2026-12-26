import { Check } from "lucide-react";
import { techStack } from "@constants";
import { Screen } from "../Screen";

export const SkillsScreen = () => (
  <Screen title="Skills" className="bg-white">
    <div className="font-roboto text-sm">
      <p>
        <span className="font-bold">@harshit % </span>show tech stack
      </p>
      <ul className="my-5 space-y-6 border-y border-dashed border-black/30 py-6">
        {techStack.map(({ category, items }) => (
          <li key={category}>
            <h2 className="flex items-center gap-2 font-semibold text-[#00813f]">
              <Check size={18} />
              {category}
            </h2>
            <p className="mt-1.5 pl-6.5 leading-relaxed">{items.join(", ")}</p>
          </li>
        ))}
      </ul>
      <p className="flex gap-2 text-[#00813f]">
        <Check size={18} className="shrink-0" />
        {techStack.length} of {techStack.length} stacks loaded successfully
        (100%)
      </p>
    </div>
  </Screen>
);
