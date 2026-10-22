import PersonPhoto from "./PersonPhoto";
import type { PanelMember } from "@/lib/contestants";

export default function PanelCard({ member }: { member: PanelMember }) {
  return (
    <div className="judge">
      <PersonPhoto src={member.image_url} name={member.name} className="av" />
      <span className="nm">{member.name}</span>
      <span className="role">{member.role}</span>
    </div>
  );
}
