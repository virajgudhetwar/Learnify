import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TeamMemberCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
}

const TeamMemberCard = ({ name, role, bio, image }: TeamMemberCardProps) => {
  return (
    <div className="rounded-lg border bg-card p-6 text-center shadow-sm transition-all hover:shadow-md">
      <Avatar className="mx-auto h-24 w-24">
        <AvatarImage src={image} alt={name} />
        <AvatarFallback>{name.substring(0, 2)}</AvatarFallback>
      </Avatar>
      <h3 className="mt-4 text-xl font-bold text-foreground">{name}</h3>
      <p className="mb-3 text-primary">{role}</p>
      <p className="text-muted-foreground">{bio}</p>
    </div>
  );
};

export default TeamMemberCard;