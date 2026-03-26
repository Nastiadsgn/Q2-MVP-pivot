'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';


export function Header() {
  const { auth, projects, selectedProjectId, setShowRepositoryPicker } = useAppState();
  const pathname = usePathname();

  if (auth.status !== 'authenticated') return null;

  const initials = strings.sidebar.workspace.slice(0, 2).toUpperCase();
  const isProjectDetail = pathname.startsWith('/projects/');
  const selectedProject = isProjectDetail
    ? projects.find(p => p.id === selectedProjectId)
    : null;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between px-6 py-3.5">
        <div className="flex items-center gap-2">
          <Avatar className="h-7 w-7 bg-primary text-primary-foreground">
            <AvatarFallback className="text-[10px] font-bold bg-primary text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          {selectedProject ? (
            <>
              <Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {strings.sidebar.workspace}
              </Link>
              <span className="text-sm text-muted-foreground">/</span>
              <span className="text-sm font-medium">{selectedProject.title}</span>
            </>
          ) : pathname === '/account' ? (
            <>
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {strings.sidebar.workspace}
              </Link>
              <span className="text-sm text-muted-foreground">/</span>
              <span className="text-sm font-medium">{strings.header.accountSettings}</span>
            </>
          ) : (
            <h1 className="text-sm font-medium">{strings.sidebar.workspace}</h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          {(pathname === '/projects' || pathname === '/') && (
            <Button size="sm" className="gap-1.5" onClick={() => setShowRepositoryPicker(true)}>
              <Plus className="h-4 w-4" />
              {strings.projectList.addProject}
            </Button>
          )}
          {pathname === '/integrations' && (
            <Button size="sm">
              Integration request
            </Button>
          )}
          {pathname === '/members' && (
            <Button size="sm">
              Invite members
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
