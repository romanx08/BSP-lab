import React, { useState } from 'react';
import { FaLinkedinIn, FaTwitter, FaBehance, FaInstagram } from 'react-icons/fa';
import { cn } from '@/lib/utils';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  department?: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    behance?: string;
    email?: string;
  };
}

const DEFAULT_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Chadrack',
    role: 'director of photography',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    social: { twitter: '#', linkedin: '#', behance: '#' },
  },
  {
    id: '2',
    name: 'Mak VieSAinte',
    role: 'FOUNDER',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    id: '3',
    name: 'Osiris Balonga',
    role: 'LEAD FRONT-END',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    id: '4',
    name: 'Jacques',
    role: 'PRODUCT OWNER',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    social: { linkedin: '#' },
  },
  {
    id: '5',
    name: 'Riche Makso',
    role: 'CTO - PRODUCT DESIGNER',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    id: '6',
    name: 'Jemima',
    role: 'MAKE-UP ARTISTE',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    social: { instagram: '#' },
  },
];

export interface TeamShowcaseProps {
  members?: TeamMember[];
  selectedId?: string | null;
  onSelectMember?: (member: TeamMember) => void;
  className?: string;
}

export default function TeamShowcase({
  members = DEFAULT_MEMBERS,
  selectedId,
  onSelectMember,
  className,
}: TeamShowcaseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Dynamic column layout supporting arbitrary member counts
  const distributeColumns = (items: TeamMember[]) => {
    if (items.length === 7) {
      // Elegant 2 - 3 - 2 symmetrical staggered distribution
      return [
        [items[0], items[3]],
        [items[1], items[4], items[6]],
        [items[2], items[5]],
      ];
    }
    const c1: TeamMember[] = [];
    const c2: TeamMember[] = [];
    const c3: TeamMember[] = [];
    items.forEach((m, i) => {
      if (i % 3 === 0) c1.push(m);
      else if (i % 3 === 1) c2.push(m);
      else c3.push(m);
    });
    return [c1, c2, c3];
  };

  const [col1, col2, col3] = distributeColumns(members);

  return (
    <div
      className={cn(
        'team-showcase-wrapper flex flex-col md:flex-row items-start gap-8 md:gap-10 lg:gap-14 select-none w-full max-w-5xl mx-auto py-2 px-0 font-sans',
        className
      )}
      style={{
        display: 'flex',
        width: '100%',
        maxWidth: '1000px',
        margin: '0 auto',
      }}
    >
      {/* ── Left: photo grid ── */}
      <div
        className="team-photo-grid-wrapper flex gap-2.5 md:gap-3 flex-shrink-0 overflow-x-auto md:overflow-visible p-2 pr-4 pb-4 mx-auto md:mx-0 max-w-full"
        style={{
          display: 'flex',
          gap: '12px',
          flexShrink: 0,
          maxWidth: '100%',
          padding: '8px 16px 16px 8px',
        }}
      >
        {/* Column 1 */}
        <div
          className="team-photo-col flex flex-col gap-2.5 md:gap-3 flex-shrink-0"
          style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexShrink: 0 }}
        >
          {col1.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="w-[115px] h-[125px] sm:w-[135px] sm:h-[145px] md:w-[155px] md:h-[165px] flex-shrink-0"
              style={{ width: 'clamp(115px, 20vw, 155px)', height: 'clamp(125px, 22vw, 165px)', flexShrink: 0 }}
              hoveredId={hoveredId}
              selectedId={selectedId}
              onHover={setHoveredId}
              onClick={onSelectMember}
            />
          ))}
        </div>

        {/* Column 2 - Staggered offset */}
        <div
          className={cn(
            'team-photo-col flex flex-col gap-2.5 md:gap-3 flex-shrink-0',
            members.length === 7 ? 'mt-[20px] sm:mt-[28px]' : 'mt-[36px] sm:mt-[48px] md:mt-[58px]'
          )}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flexShrink: 0,
            marginTop: members.length === 7 ? '28px' : '48px',
          }}
        >
          {col2.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="w-[125px] h-[135px] sm:w-[145px] sm:h-[155px] md:w-[168px] md:h-[178px] flex-shrink-0"
              style={{ width: 'clamp(125px, 22vw, 168px)', height: 'clamp(135px, 24vw, 178px)', flexShrink: 0 }}
              hoveredId={hoveredId}
              selectedId={selectedId}
              onHover={setHoveredId}
              onClick={onSelectMember}
            />
          ))}
        </div>

        {/* Column 3 - Staggered offset */}
        <div
          className={cn(
            'team-photo-col flex flex-col gap-2.5 md:gap-3 flex-shrink-0',
            members.length === 7 ? 'mt-[10px] sm:mt-[14px]' : 'mt-[18px] sm:mt-[24px] md:mt-[28px]'
          )}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            flexShrink: 0,
            marginTop: members.length === 7 ? '14px' : '24px',
          }}
        >
          {col3.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="w-[118px] h-[128px] sm:w-[138px] sm:h-[148px] md:w-[160px] md:h-[170px] flex-shrink-0"
              style={{ width: 'clamp(118px, 21vw, 160px)', height: 'clamp(128px, 23vw, 170px)', flexShrink: 0 }}
              hoveredId={hoveredId}
              selectedId={selectedId}
              onHover={setHoveredId}
              onClick={onSelectMember}
            />
          ))}
        </div>
      </div>

      {/* ── Right: member name list ── */}
      <div
        className="flex flex-col sm:grid sm:grid-cols-2 md:flex md:flex-col gap-4 md:gap-5 pt-2 md:pt-4 flex-1 w-full"
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        {members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            hoveredId={hoveredId}
            selectedId={selectedId}
            onHover={setHoveredId}
            onClick={onSelectMember}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Photo card 
───────────────────────────────────────── */

const PhotoCard: React.FC<{
  member: TeamMember;
  className: string;
  style?: React.CSSProperties;
  hoveredId: string | null;
  selectedId?: string | null;
  onHover: (id: string | null) => void;
  onClick?: (member: TeamMember) => void;
}> = ({
  member,
  className,
  style,
  hoveredId,
  selectedId,
  onHover,
  onClick,
}) => {
  const isHovered = hoveredId === member.id;
  const isSelected = selectedId === member.id;
  const isActive = isHovered || isSelected;
  const isDimmed = hoveredId !== null ? !isHovered : (selectedId ? !isSelected : false);

  return (
    <div
      className={cn(
        'team-photo-card-inner overflow-hidden rounded-xl cursor-pointer flex-shrink-0 transition-all duration-300 bg-muted',
        className,
        isDimmed ? 'opacity-60' : 'opacity-100',
        isActive ? 'scale-[1.03] shadow-md' : 'hover:scale-[1.01]'
      )}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '12px',
        cursor: 'pointer',
        flexShrink: 0,
        backgroundColor: 'var(--bg-tertiary)',
        opacity: isDimmed ? 0.55 : 1,
        transform: isSelected ? 'scale(1.05)' : (isActive ? 'scale(1.03)' : 'scale(1)'),
        boxShadow: isSelected
          ? '0 10px 28px rgba(0,0,0,0.22)'
          : (isActive ? '0 8px 24px rgba(0,0,0,0.18)' : 'none'),
        outline: 'none',
        border: 'none',
        transition: 'all 0.3s ease',
        ...style,
      }}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick?.(member)}
      title={`${member.name} – ${member.role}`}
    >
      <img
        src={member.image}
        alt={member.name}
        referrerPolicy="no-referrer"
        onError={(e) => {
          const target = e.currentTarget;
          target.onerror = null;
          target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
        }}
        className="w-full h-full object-cover transition-[filter,transform] duration-500"
        style={{
          width: '100%',
          height: '100%',
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'cover',
          display: 'block',
          filter: isActive
            ? 'grayscale(0) brightness(1)'
            : 'grayscale(1) brightness(0.85)',
          transition: 'filter 0.4s ease, transform 0.4s ease',
        }}
      />
    </div>
  );
};

/* ─────────────────────────────────────────
   Member name section
───────────────────────────────────────── */

const MemberRow: React.FC<{
  member: TeamMember;
  hoveredId: string | null;
  selectedId?: string | null;
  onHover: (id: string | null) => void;
  onClick?: (member: TeamMember) => void;
}> = ({
  member,
  hoveredId,
  selectedId,
  onHover,
  onClick,
}) => {
  const isHovered = hoveredId === member.id;
  const isSelected = selectedId === member.id;
  const isActive = isHovered || isSelected;
  const isDimmed = hoveredId !== null ? !isHovered : (selectedId ? !isSelected : false);
  const hasSocial =
    member.social?.twitter ??
    member.social?.linkedin ??
    member.social?.instagram ??
    member.social?.behance ??
    member.social?.email;

  return (
    <div
      className={cn(
        'cursor-pointer transition-all duration-300 p-2 rounded-lg',
        isDimmed ? 'opacity-50' : 'opacity-100',
        isActive ? 'bg-muted/60' : 'hover:bg-muted/30'
      )}
      style={{
        cursor: 'pointer',
        padding: '7px 11px',
        borderRadius: '8px',
        opacity: isDimmed ? 0.45 : 1,
        backgroundColor: isSelected
          ? 'var(--bg-tertiary)'
          : (isActive ? 'var(--bg-tertiary)' : 'transparent'),
        outline: isSelected ? '1px solid var(--border-color)' : 'none',
        transition: 'all 0.25s ease',
      }}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick?.(member)}
    >
      {/* Name + social */}
      <div
        className="flex items-center gap-2.5"
        style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <span
          className={cn(
            'w-4 h-3 rounded-[5px] flex-shrink-0 transition-all duration-300',
            isActive ? 'bg-foreground w-5' : 'bg-foreground/25'
          )}
          style={{
            width: isSelected ? '24px' : (isActive ? '20px' : '14px'),
            height: '10px',
            borderRadius: '4px',
            flexShrink: 0,
            backgroundColor: isSelected
              ? 'var(--text-primary)'
              : (isActive ? 'var(--text-primary)' : 'var(--border-strong, #999)'),
            opacity: isActive ? 1 : 0.35,
            transition: 'all 0.3s ease',
          }}
        />
        <span
          className={cn(
            'text-base md:text-[17px] font-semibold leading-none tracking-tight transition-colors duration-300',
            isActive ? 'text-foreground' : 'text-foreground/80'
          )}
          style={{
            fontSize: '16px',
            fontWeight: isSelected ? 650 : (isActive ? 600 : 500),
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}
        >
          {member.name}
        </span>

        {/* Social icons */}
        {hasSocial && (
          <div
            className={cn(
              'flex items-center gap-1.5 ml-1 transition-all duration-200',
              isActive
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-2 pointer-events-none'
            )}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginLeft: '6px',
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'translateX(0)' : 'translateX(-8px)',
              pointerEvents: isActive ? 'auto' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {member.social?.twitter && (
              <a
                href={member.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-all duration-150 hover:scale-110"
                style={{ color: 'var(--text-muted)', padding: '3px' }}
                title="X / Twitter"
              >
                <FaTwitter size={12} />
              </a>
            )}
            {member.social?.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-all duration-150 hover:scale-110"
                style={{ color: 'var(--text-muted)', padding: '3px' }}
                title="LinkedIn"
              >
                <FaLinkedinIn size={12} />
              </a>
            )}
            {member.social?.instagram && (
              <a
                href={member.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-all duration-150 hover:scale-110"
                style={{ color: 'var(--text-muted)', padding: '3px' }}
                title="Instagram"
              >
                <FaInstagram size={12} />
              </a>
            )}
            {member.social?.behance && (
              <a
                href={member.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded text-muted-foreground hover:text-foreground transition-all duration-150 hover:scale-110"
                style={{ color: 'var(--text-muted)', padding: '3px' }}
                title="Behance"
              >
                <FaBehance size={12} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Role */}
      <p
        className="mt-1 pl-[24px] text-[9px] md:text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground"
        style={{
          marginTop: '4px',
          paddingLeft: '24px',
          fontSize: '10.5px',
          fontWeight: 500,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        {member.role}
      </p>
    </div>
  );
};
