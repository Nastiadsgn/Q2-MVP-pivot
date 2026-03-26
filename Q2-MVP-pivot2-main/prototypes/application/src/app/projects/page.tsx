'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppState } from '@/lib/store';
import { ProjectList } from '@/components/projects/project-list';
import { RepositoryPicker } from '@/components/repositories/repository-picker';

export default function ProjectsPage() {
  const {
    auth,
    showRepositoryPicker,
    setShowRepositoryPicker,
  } = useAppState();
  const router = useRouter();

  useEffect(() => {
    if (auth.status !== 'authenticated') {
      router.push('/');
    }
  }, [auth.status, router]);

  if (auth.status !== 'authenticated') return null;

  const handleSelectProject = (projectId: string) => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <div className="flex-1 overflow-auto p-6">
      <ProjectList onSelectProject={handleSelectProject} />

      <RepositoryPicker
        open={showRepositoryPicker}
        onClose={() => setShowRepositoryPicker(false)}
      />
    </div>
  );
}
