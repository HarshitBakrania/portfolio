import { WindowHeader } from "@components/WindowHeader";
import { techStack } from "@constants";
import { WindowWrapper } from "@hoc/WindowWrapper";
import { Check, Flag } from "lucide-react";

const Terminal = () => (
  <>
    <WindowHeader target="terminal" title="Tech stack" />

    <div className="techstack">
      <p>
        <span className="font-bold">@harshit % </span>
        show tech stack
      </p>

      <div className="label">
        <p className="w-32">Category</p>
        <p>Technologies</p>
      </div>

      <ul className="content">
        {techStack.map(({ category, items }) => (
          <li key={category} className="flex items-start">
            <Check className="check" size={20} />
            <h3>{category}</h3>
            <p className="min-w-0 flex-1">{items.join(", ")}</p>
          </li>
        ))}
      </ul>
      <div className="footnote">
        <p>
          <Check size={20} /> {techStack.length} of {techStack.length} stacks
          loaded successfully (100%)
        </p>
        <p className="text-black">
          <Flag size={15} fill="black" />
          Render time: 4ms
        </p>
      </div>
    </div>
  </>
);

const TerminalWindow = WindowWrapper(Terminal, "terminal", { x: 0.2, y: 0.5 });

export default TerminalWindow;
