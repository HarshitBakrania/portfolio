import { Dock } from "@components/Dock";
import { Home } from "@components/Home";
import { Navbar } from "@components/Navbar";
import { Welcome } from "@components/Welcome";
import { ContactWindow } from "@windows/Contact";
import { FinderWindow } from "@windows/Finder";
import { ImageWindow } from "@windows/Image";
import { ResumeWindow } from "@windows/Resume";
import { SafariWindow } from "@windows/Safari";
import TerminalWindow from "@windows/Terminal";
import { TextWindow } from "@windows/Text";

const Desktop = () => (
  <main>
    <Navbar />
    <Welcome />
    <Home />
    {/* Its own layer, so windows stay below the menu bar and dock. */}
    <div id="windows">
      <TerminalWindow />
      <ResumeWindow />
      <FinderWindow />
      <SafariWindow />
      <TextWindow />
      <ImageWindow />
      <ContactWindow />
    </div>
    <Dock />
  </main>
);

export default Desktop;
