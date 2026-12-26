import { WindowHeader } from "@components/WindowHeader";
import { socials } from "@constants";
import { WindowWrapper } from "@hoc/WindowWrapper";

const EMAIL = "harshit.bakrania@gmail.com";

const Contact = () => (
  <>
    <WindowHeader target="contact" title="Contact me" />

    <div className="space-y-5 overflow-y-auto p-5">
      <h3>Let's Connect!</h3>
      <p>Ideas, bugs, or tech chats? I'm in.</p>
      <p>
        <a href={`mailto:${EMAIL}`} className="text-[#007aff] hover:underline">
          {EMAIL}
        </a>
      </p>
      <ul>
        {socials
          .filter(({ link }) => link)
          .map(({ id, bg, link, icon, text }) => (
            <li key={id} style={{ backgroundColor: bg }}>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <img src={icon} alt="" className="size-5" />
                <p>{text}</p>
              </a>
            </li>
          ))}
      </ul>
    </div>
  </>
);

export const ContactWindow = WindowWrapper(Contact, "contact", { x: 0.7, y: 0.55 });
