import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Hash, 
  Lock, 
  Plus, 
  ChevronRight,
  LogOut,
  Settings,
  User,
  BookOpen,
  MoreHorizontal
} from 'lucide-react';
import { teams, currentUser } from '../data/mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';

export default function MainLayout() {
  const [expandedTeams, setExpandedTeams] = useState<string[]>(['team-1']);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const toggleTeam = (teamId: string) => {
    setExpandedTeams(prev =>
      prev.includes(teamId)
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleChannelClick = (teamId: string, channelId: string) => {
    navigate(`/app/channel/${teamId}/${channelId}`);
  };

  const handleLogout = () => {
    navigate('/');
  };

  const isChannelActive = (teamId: string, channelId: string) => {
    return location.pathname === `/app/channel/${teamId}/${channelId}`;
  };

  const isAssignmentsActive = (teamId: string) => {
    return location.pathname === `/app/assignments/${teamId}`;
  };

  return (
    <div className="size-full flex flex-col bg-background">
      {/* Top Navigation Bar */}
      <header className="h-16 bg-white border-b border-border flex items-center px-6 gap-6 flex-shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#464EB8] rounded flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <span className="font-semibold text-lg text-foreground">TeamLearn</span>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search messages, files, and people..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 hover:bg-accent rounded transition-colors">
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 hover:bg-accent px-3 py-2 rounded transition-colors">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={currentUser.avatar} alt={currentUser.firstName} />
                  <AvatarFallback>
                    {currentUser.firstName[0]}{currentUser.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-sm">{currentUser.firstName} {currentUser.lastName}</span>
                  <span className="text-xs text-muted-foreground">{currentUser.email}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" />
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-4 h-4 mr-2" />
                Preferences
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Teams & Channels */}
        <aside className="w-64 bg-white border-r border-border flex flex-col">
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-4">
              <h3 className="text-xs uppercase tracking-wider text-muted-foreground px-2 mb-2">
                Teams
              </h3>
            </div>

            {/* Teams List */}
            <div className="space-y-1">
              {teams.map(team => (
                <Collapsible
                  key={team.id}
                  open={expandedTeams.includes(team.id)}
                  onOpenChange={() => toggleTeam(team.id)}
                >
                  <div className="space-y-1">
                    <CollapsibleTrigger className="flex items-center gap-2 w-full px-2 py-2 hover:bg-accent rounded transition-colors group">
                      <ChevronRight
                        className={`w-4 h-4 text-muted-foreground transition-transform ${
                          expandedTeams.includes(team.id) ? 'rotate-90' : ''
                        }`}
                      />
                      <span className="flex-1 text-left text-sm">{team.name}</span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-accent-foreground/10 rounded transition-opacity">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => navigate(`/app/team/${team.id}/settings`)}>
                            <Settings className="w-4 h-4 mr-2" />
                            Team Settings
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigate(`/app/assignments/${team.id}`)}>
                            <BookOpen className="w-4 h-4 mr-2" />
                            View Assignments
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="ml-4 mt-1 space-y-1">
                      {/* Assignments Link */}
                      <button
                        onClick={() => navigate(`/app/assignments/${team.id}`)}
                        className={`flex items-center gap-2 w-full px-2 py-1.5 rounded transition-colors text-left ${
                          isAssignmentsActive(team.id)
                            ? 'bg-[#464EB8] text-white'
                            : 'hover:bg-accent'
                        }`}
                      >
                        <BookOpen className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm flex-1 truncate">Assignments</span>
                      </button>

                      {/* Channels */}
                      {team.channels.map(channel => (
                        <button
                          key={channel.id}
                          onClick={() => handleChannelClick(team.id, channel.id)}
                          className={`flex items-center gap-2 w-full px-2 py-1.5 rounded transition-colors text-left ${
                            isChannelActive(team.id, channel.id)
                              ? 'bg-[#464EB8] text-white'
                              : 'hover:bg-accent'
                          }`}
                        >
                          {channel.isPrivate ? (
                            <Lock className="w-4 h-4 flex-shrink-0" />
                          ) : (
                            <Hash className="w-4 h-4 flex-shrink-0" />
                          )}
                          <span className="text-sm flex-1 truncate">{channel.name}</span>
                        </button>
                      ))}
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              ))}
            </div>
          </div>

          {/* Create New Team Button */}
          <div className="p-4 border-t border-border">
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => navigate('/app/create-team')}
            >
              <Plus className="w-4 h-4" />
              Create New Team
            </Button>
          </div>
        </aside>

        {/* Main Content - Outlet for nested routes */}
        <main className="flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}