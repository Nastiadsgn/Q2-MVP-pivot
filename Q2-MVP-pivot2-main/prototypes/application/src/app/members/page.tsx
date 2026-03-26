'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { mockMembers, mockProjects } from '@/lib/mock-data';
import type { MemberRole, TeamMember } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { EllipsisVertical } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const AVATAR_COLORS = [
  'bg-rose-800',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-amber-600',
  'bg-pink-600',
];

function getInitials(name: string | null): string {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

const ROLE_BADGE: Record<MemberRole, { className: string }> = {
  admin: { className: 'bg-red-100 text-red-700 border-transparent' },
  contributor: { className: 'bg-blue-100 text-blue-700 border-transparent' },
  consumer: { className: '' },
};

function formatDate(date: Date | null): string {
  if (!date) return '\u2014';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const projectMap = new Map(mockProjects.map((p) => [p.id, p.title]));

function AccessProjects({ member }: { member: TeamMember }) {
  if (member.role === 'admin') {
    return (
      <div className="flex flex-wrap gap-1.5">
        <span className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
          All projects
        </span>
      </div>
    );
  }

  const names = member.projectIds
    .map((id) => projectMap.get(id))
    .filter(Boolean) as string[];

  return (
    <div className="flex flex-wrap gap-1.5">
      {names.map((name) => (
        <span
          key={name}
          className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground"
        >
          {name}
        </span>
      ))}
    </div>
  );
}

const stats = [
  { label: 'Total Members', value: 9 },
  { label: 'Admins', value: 1 },
  { label: 'Contributors', value: 2 },
  { label: 'Consumers', value: 6 },
];

export default function MembersPage() {
  const { auth } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status !== 'authenticated') router.push('/');
  }, [auth.status, router]);

  if (auth.status !== 'authenticated') return null;

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {stat.label}
            </p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              Member
            </TableHead>
            <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              Role
            </TableHead>
            <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              Access
            </TableHead>
            <TableHead className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              Joined
            </TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockMembers.map((member, index) => {
            const isPending = member.status === 'pending';

            return (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-9 w-9 rounded-full ${
                        isPending ? 'bg-gray-300' : AVATAR_COLORS[index % AVATAR_COLORS.length]
                      } flex items-center justify-center text-white text-xs font-semibold shrink-0`}
                    >
                      {getInitials(member.name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {member.name ?? member.email}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {member.name ? member.email : 'Invite pending'}
                      </p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={member.role === 'consumer' ? 'secondary' : 'secondary'}
                    className={ROLE_BADGE[member.role].className}
                  >
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <AccessProjects member={member} />
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatDate(member.joinedAt)}
                </TableCell>
                <TableCell className="text-right">
                  <button type="button" className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" title="Actions">
                    <EllipsisVertical className="h-4 w-4" />
                  </button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
