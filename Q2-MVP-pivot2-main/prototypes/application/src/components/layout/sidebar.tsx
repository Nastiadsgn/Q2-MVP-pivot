'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useAppState } from '@/lib/store';
import { strings } from '@/lib/strings';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import {
  FolderOpen,
  Plug,
  Users,
  Settings,
  LogOut,
  Moon,
  Sun,
  Monitor,
  Palette,
  ExternalLink,
  FileText,
  BookOpen,
} from 'lucide-react';

function DatabaoTypologo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 93 18"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M85.8838 17.088C84.6678 17.088 83.5678 16.808 82.5838 16.248C81.5998 15.688 80.8238 14.92 80.2558 13.944C79.6958 12.96 79.4158 11.864 79.4158 10.656C79.4158 9.448 79.6958 8.356 80.2558 7.38C80.8238 6.396 81.5998 5.624 82.5838 5.064C83.5678 4.504 84.6678 4.224 85.8838 4.224C87.0918 4.224 88.1878 4.504 89.1718 5.064C90.1558 5.624 90.9278 6.396 91.4878 7.38C92.0558 8.356 92.3398 9.448 92.3398 10.656C92.3398 11.864 92.0558 12.96 91.4878 13.944C90.9278 14.92 90.1558 15.688 89.1718 16.248C88.1878 16.808 87.0918 17.088 85.8838 17.088ZM85.8838 14.556C86.5718 14.556 87.1798 14.392 87.7078 14.064C88.2358 13.736 88.6478 13.276 88.9438 12.684C89.2398 12.092 89.3878 11.416 89.3878 10.656C89.3878 9.896 89.2398 9.22 88.9438 8.628C88.6478 8.028 88.2358 7.564 87.7078 7.236C87.1798 6.908 86.5718 6.744 85.8838 6.744C85.1958 6.744 84.5838 6.908 84.0478 7.236C83.5198 7.564 83.1078 8.028 82.8118 8.628C82.5158 9.22 82.3678 9.896 82.3678 10.656C82.3678 11.416 82.5158 12.092 82.8118 12.684C83.1078 13.276 83.5198 13.736 84.0478 14.064C84.5838 14.392 85.1958 14.556 85.8838 14.556Z" />
      <path d="M72.2475 4.224C73.2475 4.224 74.1195 4.4 74.8635 4.752C75.6155 5.104 76.1955 5.616 76.6035 6.288C77.0115 6.952 77.2155 7.74 77.2155 8.652V16.8H74.4195V15.072C74.0675 15.728 73.5835 16.228 72.9675 16.572C72.3595 16.916 71.6355 17.088 70.7955 17.088C70.0035 17.088 69.2915 16.936 68.6595 16.632C68.0355 16.328 67.5475 15.908 67.1955 15.372C66.8435 14.828 66.6675 14.216 66.6675 13.536C66.6675 12.864 66.8395 12.248 67.1835 11.688C67.5275 11.12 68.0035 10.656 68.6115 10.296C69.2195 9.936 69.9075 9.716 70.6755 9.636L73.7115 9.288C74.0635 9.248 74.2915 9.028 74.3955 8.628V8.364C74.3955 7.796 74.1995 7.348 73.8075 7.02C73.4155 6.692 72.8875 6.528 72.2235 6.528C71.5595 6.528 71.0195 6.672 70.6035 6.96C70.1955 7.248 69.9595 7.612 69.8955 8.052H67.0995C67.1875 7.324 67.4515 6.672 67.8915 6.096C68.3395 5.512 68.9355 5.056 69.6795 4.728C70.4315 4.392 71.2875 4.224 72.2475 4.224ZM69.5595 13.212C69.5595 13.716 69.7555 14.12 70.1475 14.424C70.5395 14.728 71.0475 14.88 71.6715 14.88C72.2075 14.88 72.6795 14.772 73.0875 14.556C73.5035 14.332 73.8235 14.02 74.0475 13.62C74.2795 13.212 74.3955 12.74 74.3955 12.204V11.028L71.3595 11.388C70.8235 11.452 70.3875 11.652 70.0515 11.988C69.7235 12.324 69.5595 12.732 69.5595 13.212Z" />
      <path d="M52.3069 0H55.1389V6.336C55.5789 5.664 56.1589 5.144 56.8789 4.776C57.5989 4.408 58.4149 4.224 59.3269 4.224C60.4149 4.224 61.3909 4.5 62.2549 5.052C63.1189 5.596 63.7949 6.356 64.2829 7.332C64.7709 8.308 65.0149 9.416 65.0149 10.656C65.0149 11.888 64.7709 12.996 64.2829 13.98C63.7949 14.956 63.1189 15.72 62.2549 16.272C61.3909 16.816 60.4149 17.088 59.3269 17.088C58.4149 17.088 57.5989 16.904 56.8789 16.536C56.1589 16.168 55.5789 15.648 55.1389 14.976V16.8H52.3069V0ZM58.6309 14.568C59.3109 14.568 59.9149 14.404 60.4429 14.076C60.9709 13.748 61.3789 13.288 61.6669 12.696C61.9629 12.096 62.1109 11.416 62.1109 10.656C62.1109 9.896 61.9629 9.22 61.6669 8.628C61.3789 8.028 60.9709 7.564 60.4429 7.236C59.9149 6.908 59.3109 6.744 58.6309 6.744C57.9509 6.744 57.3469 6.908 56.8189 7.236C56.2909 7.564 55.8789 8.028 55.5829 8.628C55.2869 9.22 55.1389 9.896 55.1389 10.656C55.1389 11.416 55.2869 12.096 55.5829 12.696C55.8789 13.288 56.2909 13.748 56.8189 14.076C57.3469 14.404 57.9509 14.568 58.6309 14.568Z" />
      <path d="M44.2866 4.224C45.2866 4.224 46.1586 4.4 46.9026 4.752C47.6546 5.104 48.2346 5.616 48.6426 6.288C49.0506 6.952 49.2546 7.74 49.2546 8.652V16.8H46.4586V15.072C46.1066 15.728 45.6226 16.228 45.0066 16.572C44.3986 16.916 43.6746 17.088 42.8346 17.088C42.0426 17.088 41.3306 16.936 40.6986 16.632C40.0746 16.328 39.5866 15.908 39.2346 15.372C38.8826 14.828 38.7066 14.216 38.7066 13.536C38.7066 12.864 38.8786 12.248 39.2226 11.688C39.5666 11.12 40.0426 10.656 40.6506 10.296C41.2586 9.936 41.9466 9.716 42.7146 9.636L45.7506 9.288C46.1026 9.248 46.3306 9.028 46.4346 8.628V8.364C46.4346 7.796 46.2386 7.348 45.8466 7.02C45.4546 6.692 44.9266 6.528 44.2626 6.528C43.5986 6.528 43.0586 6.672 42.6426 6.96C42.2346 7.248 41.9986 7.612 41.9346 8.052H39.1386C39.2266 7.324 39.4906 6.672 39.9306 6.096C40.3786 5.512 40.9746 5.056 41.7186 4.728C42.4706 4.392 43.3266 4.224 44.2866 4.224ZM41.5986 13.212C41.5986 13.716 41.7946 14.12 42.1866 14.424C42.5786 14.728 43.0866 14.88 43.7106 14.88C44.2466 14.88 44.7186 14.772 45.1266 14.556C45.5426 14.332 45.8626 14.02 46.0866 13.62C46.3186 13.212 46.4346 12.74 46.4346 12.204V11.028L43.3986 11.388C42.8626 11.452 42.4266 11.652 42.0906 11.988C41.7626 12.324 41.5986 12.732 41.5986 13.212Z" />
      <path d="M34.4715 16.8C33.8155 16.8 33.2235 16.66 32.6955 16.38C32.1755 16.1 31.7675 15.712 31.4715 15.216C31.1835 14.72 31.0395 14.16 31.0395 13.536L31.0275 6.97201H28.8675L28.8795 4.51201H30.2235C30.5275 4.51201 30.7715 4.42001 30.9555 4.23601C31.1395 4.04401 31.2315 3.80001 31.2315 3.50401V1.51201H33.8715V4.51201H37.1355L37.1235 6.97201H33.8595L33.8715 13.176C33.8715 13.512 33.9795 13.792 34.1955 14.016C34.4195 14.232 34.6995 14.34 35.0355 14.34H37.1235V16.8H34.4715Z" />
      <path d="M21.9272 4.224C22.9272 4.224 23.7992 4.4 24.5432 4.752C25.2952 5.104 25.8752 5.616 26.2832 6.288C26.6912 6.952 26.8952 7.74 26.8952 8.652V16.8H24.0992V15.072C23.7472 15.728 23.2632 16.228 22.6472 16.572C22.0392 16.916 21.3152 17.088 20.4752 17.088C19.6832 17.088 18.9712 16.936 18.3392 16.632C17.7152 16.328 17.2272 15.908 16.8752 15.372C16.5232 14.828 16.3472 14.216 16.3472 13.536C16.3472 12.864 16.5192 12.248 16.8632 11.688C17.2072 11.12 17.6832 10.656 18.2912 10.296C18.8992 9.936 19.5872 9.716 20.3552 9.636L23.3912 9.288C23.7432 9.248 23.9712 9.028 24.0752 8.628V8.364C24.0752 7.796 23.8792 7.348 23.4872 7.02C23.0952 6.692 22.5672 6.528 21.9032 6.528C21.2392 6.528 20.6992 6.672 20.2832 6.96C19.8752 7.248 19.6392 7.612 19.5752 8.052H16.7792C16.8672 7.324 17.1312 6.672 17.5712 6.096C18.0192 5.512 18.6152 5.056 19.3592 4.728C20.1112 4.392 20.9672 4.224 21.9272 4.224ZM19.2392 13.212C19.2392 13.716 19.4352 14.12 19.8272 14.424C20.2192 14.728 20.7272 14.88 21.3512 14.88C21.8872 14.88 22.3592 14.772 22.7672 14.556C23.1832 14.332 23.5032 14.02 23.7272 13.62C23.9592 13.212 24.0752 12.74 24.0752 12.204V11.028L21.0392 11.388C20.5032 11.452 20.0672 11.652 19.7312 11.988C19.4032 12.324 19.2392 12.732 19.2392 13.212Z" />
      <path d="M0 0H6.3C7.884 0 9.304 0.36 10.56 1.08C11.816 1.792 12.796 2.788 13.5 4.068C14.204 5.34 14.556 6.784 14.556 8.4C14.556 10.016 14.204 11.464 13.5 12.744C12.796 14.016 11.816 15.012 10.56 15.732C9.304 16.444 7.884 16.8 6.3 16.8H0V0ZM6.276 14.196C7.316 14.196 8.228 13.96 9.012 13.488C9.804 13.016 10.412 12.344 10.836 11.472C11.268 10.592 11.484 9.568 11.484 8.4C11.484 7.232 11.268 6.212 10.836 5.34C10.412 4.46 9.804 3.784 9.012 3.312C8.228 2.84 7.316 2.604 6.276 2.604H2.988V14.196H6.276Z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const NAV_ITEMS = [
  { href: '/projects', label: 'navProjects' as const, icon: FolderOpen },
  { href: '/integrations', label: 'navIntegrations' as const, icon: Plug },
  { href: '/members', label: 'navMembers' as const, icon: Users },
];

export function Sidebar() {
  const { auth, signOut } = useAppState();
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  if (auth.status !== 'authenticated') return null;

  const { user } = auth;

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-56 min-h-screen flex flex-col border-r bg-background shrink-0">
      <div className="flex flex-col gap-6 px-4 pb-4 pt-5 flex-1 h-screen">
        <Link href="/projects" className="flex items-center px-3">
          <DatabaoTypologo className="h-4 w-auto" />
        </Link>

        <nav className="flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}>
              <Button
                variant={isActive(href) ? 'secondary' : 'ghost'}
                size="sm"
                className="w-full justify-start gap-2"
              >
                <Icon className="h-4 w-4" />
                {strings.sidebar[label]}
              </Button>
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-3 py-4 flex flex-col gap-2 border-t">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback className="text-[10px]">{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start min-w-0">
                <span className="truncate text-sm leading-tight">{user.email}</span>
                <span className="text-xs text-muted-foreground leading-tight">{user.role}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="right" align="end" className="w-56">
            <div className="flex items-center gap-2 p-2">
              <div className="flex flex-col space-y-0.5 leading-none">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/account" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                {strings.header.accountSettings}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <Palette className="h-4 w-4" />
                {strings.header.appearance}
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                  <DropdownMenuRadioItem value="light"><Sun className="h-4 w-4" />{strings.header.light}</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark"><Moon className="h-4 w-4" />{strings.header.dark}</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system"><Monitor className="h-4 w-4" />{strings.header.system}</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem asChild>
              <a href="https://github.com/databao/cli" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2">
                <GitHubIcon className="h-4 w-4" />
                {strings.header.databaoCli}
                <ExternalLink className="h-3 w-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <a href="https://docs.databao.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {strings.header.docs}
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/terms" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {strings.header.termsOfService}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="flex items-center gap-2 text-destructive focus:text-destructive">
              <LogOut className="h-4 w-4" />
              {strings.header.signOut}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
