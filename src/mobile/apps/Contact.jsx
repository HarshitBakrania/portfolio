import { Mail } from "lucide-react";
import { links } from "../data";
import { Group, Row, Screen } from "../Screen";

const EMAIL = "harshit.bakrania@gmail.com";

const Badge = ({ bg, children }) => (
  <span
    className="flex size-7.5 shrink-0 items-center justify-center rounded-[7px] text-white"
    style={{ background: bg }}
  >
    {children}
  </span>
);

export const ContactScreen = () => (
  <Screen title="Contact" isTitleInline>
    <div className="flex flex-col items-center pt-4 pb-7 text-center">
      <span className="flex size-24 items-center justify-center rounded-full bg-gradient-to-b from-[#a5abb9] to-[#858994] text-4xl font-medium text-white">
        HB
      </span>
      <h1 className="mt-3 text-[28px] font-semibold">Harshit Bakrania</h1>
      <p className="text-[15px] text-[#6c6c72]">
        Ideas, bugs, or tech chats? I'm in.
      </p>
    </div>
    <Group title="Email">
      <Row
        icon={
          <Badge bg="#007aff">
            <Mail size={18} />
          </Badge>
        }
        label={EMAIL}
        href={`mailto:${EMAIL}`}
      />
    </Group>
    <Group title="Let's connect">
      {links.map(({ id, bg, icon, art, text, link }) => (
        <Row
          key={id}
          icon={
            <Badge bg={bg}>
              <img
                src={art ?? icon}
                alt=""
                className={art ? "size-full rounded-[7px]" : "size-4"}
              />
            </Badge>
          }
          label={text}
          href={link}
        />
      ))}
    </Group>
  </Screen>
);
