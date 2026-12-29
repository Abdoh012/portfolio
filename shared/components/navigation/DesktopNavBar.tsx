import { NAV_LINKS } from "@/config/navigation";
import { WHATSAPP_URL } from "@/shared/constants/contact";
import { MainBtn } from "@/shared/components/ui/MainBtn";
import { NavBtn } from "@/shared/components/navigation/NavBtn";

export function DesktopNavBar() {
  return (
    <ul className="hidden md:flex md:justify-between md:items-center md:w-120 md:h-20 md:px-5">
      {NAV_LINKS.map((btn) => (
        <NavBtn key={btn.title} {...btn} />
      ))}

      <MainBtn link={WHATSAPP_URL} classes="bg-black text-white px-5 hover:scale-110">
        hire me
      </MainBtn>
    </ul>
  );
}
