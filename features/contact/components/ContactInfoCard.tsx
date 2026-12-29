import { Icon } from "@/shared/components/ui/Icon";
import type { ContactInfo } from "@/features/contact/types";

export function ContactInfoCard({
  title,
  value,
  icon,
  icoStyle,
}: ContactInfo) {
  return (
    <div className="flex flex-col gap-6 p-6 border border-[#0000001a] justify-between rounded-xl hover:translate-x-2 duration-300">
      <div className="flex gap-1 items-center">
        <Icon className={icoStyle} icon={icon} />
        <h4>{title}</h4>
      </div>

      <p className="muted-text">{value}</p>
    </div>
  );
}
