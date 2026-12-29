import { NAV_LINKS } from "@/config/navigation";
import { QuickLinkItem } from "@/shared/components/layout/QuickLinkItem";

export function QuickLinks() {
  return (
    <ul>
      {NAV_LINKS.map((link) => (
        <QuickLinkItem key={link.link} {...link} />
      ))}
    </ul>
  );
}
