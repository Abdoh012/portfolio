import { Motion } from "@/shared/components/animation/Motion";
import { StaggerGroup } from "@/shared/components/animation/StaggerGroup";
import { fadeInLeftSm } from "@/shared/components/animation/variants";
import { Input } from "@/shared/components/forms/Input";
import { CONTACT_INPUTS } from "@/features/contact/constants";

export function ContactInputs() {
  return (
    <StaggerGroup className="flex flex-col gap-4">
      {CONTACT_INPUTS.map((input) => (
        <Motion key={input.id} variants={fadeInLeftSm} inherit>
          <Input
            type={input.type}
            placeholder={input.placeholder}
            name={input.name}
          />
        </Motion>
      ))}
    </StaggerGroup>
  );
}
