'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { ProjectDetailPanel } from '@/components/projects/project-detail-panel';
import { RepositoryPicker } from '@/components/repositories/repository-picker';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { auth, projects, setSelectedProjectId, showRepositoryPicker, setShowRepositoryPicker } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status !== 'authenticated') {
      router.push('/');
    }
  }, [auth.status, router]);

  useEffect(() => {
    if (id) setSelectedProjectId(id);
  }, [id, setSelectedProjectId]);

  if (auth.status !== 'authenticated') return null;

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        Project not found.
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <ProjectDetailPanel project={project} />
      <RepositoryPicker
        open={showRepositoryPicker}
        onClose={() => setShowRepositoryPicker(false)}
      />
    </div>
  );
}
