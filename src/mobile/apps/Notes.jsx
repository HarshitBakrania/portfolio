import { aboutFile } from "../data";
import { Bullets } from "@components/Bullets";
import { Screen } from "../Screen";

export const NoteScreen = ({ item }) => (
  <Screen title={item.name} isTitleInline className="bg-white">
    <h1 className="pt-3 pb-4 text-[26px] leading-tight font-bold">
      {item.subtitle ?? item.name.replace(/\.txt$/, "")}
    </h1>
    {item.image && (
      <img src={item.image} alt="" className="mb-5 w-full rounded-xl" />
    )}
    <Bullets items={item.description} />
  </Screen>
);

export const AboutScreen = () => <NoteScreen item={aboutFile} />;
