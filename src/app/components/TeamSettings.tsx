import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'sonner';
import { X, Plus, Trash2, Search } from 'lucide-react';
import { teams, getTeamMembers, users } from '../data/mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { format } from 'date-fns';

export default function TeamSettings() {
  const { teamId } = useParams();
  const navigate = useNavigate();
  const [searchEmail, setSearchEmail] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamDescription, setTeamDescription] = useState('');

  const team = teams.find(t => t.id === teamId);
  const teamMembers = team ? getTeamMembers(team.id) : [];

  // Initialize form values
  useState(() => {
    if (team) {
      setTeamName(team.name);
      setTeamDescription(team.description);
    }
  });

  if (!team) {
    return null;
  }

  const handleClose = () => {
    navigate(-1);
  };

  const handleAddMember = () => {
    if (searchEmail.trim()) {
      console.log('Adding member:', searchEmail);
      toast.success('Member added successfully!', {
        description: `${searchEmail} has been added to the team.`,
      });
      setSearchEmail('');
    }
  };

  const handleRemoveMember = (userId: string) => {
    console.log('Removing member:', userId);
    toast.success('Member removed from team');
  };

  const handleRoleChange = (userId: string, newRole: string) => {
    console.log('Changing role:', userId, 'to', newRole);
    toast.success('Role updated successfully!');
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case 'Owner':
        return 'default';
      case 'Admin':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl mb-1">Team Settings</h2>
            <p className="text-sm text-muted-foreground">
              Manage team information and members
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-accent rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <Tabs defaultValue="general" className="w-full">
            <div className="border-b border-border px-6">
              <TabsList className="bg-transparent">
                <TabsTrigger value="general">General Settings</TabsTrigger>
                <TabsTrigger value="members">Members</TabsTrigger>
              </TabsList>
            </div>

            {/* General Settings Tab */}
            <TabsContent value="general" className="p-6 space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="teamName">Team Name</Label>
                  <Input
                    id="teamName"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="max-w-md"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="teamDescription">Description</Label>
                  <Input
                    id="teamDescription"
                    value={teamDescription}
                    onChange={(e) => setTeamDescription(e.target.value)}
                    className="max-w-md"
                  />
                  <p className="text-xs text-muted-foreground">
                    A brief description of what this team is about
                  </p>
                </div>

                <div className="pt-4">
                  <h3 className="mb-2">Channels</h3>
                  <div className="space-y-2">
                    {team.channels.map(channel => (
                      <div
                        key={channel.id}
                        className="flex items-center justify-between p-3 bg-accent/30 rounded border border-border"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">#{channel.name}</span>
                            {channel.isPrivate && (
                              <Badge variant="outline" className="text-xs">
                                Private
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {channel.description}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="mt-4 gap-2" size="sm">
                    <Plus className="w-4 h-4" />
                    Add Channel
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Members Tab */}
            <TabsContent value="members" className="p-6">
              {/* Add Member Section */}
              <div className="mb-6 p-4 bg-accent/30 rounded-lg border border-border">
                <h3 className="mb-3">Add New Member</h3>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Search by email address..."
                      value={searchEmail}
                      onChange={(e) => setSearchEmail(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Button onClick={handleAddMember} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Member
                  </Button>
                </div>
              </div>

              {/* Members Table */}
              <div className="border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Joined Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamMembers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          No members found
                        </TableCell>
                      </TableRow>
                    ) : (
                      teamMembers.map(member => (
                        <TableRow key={member.userId}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={member.user.avatar} alt={member.user.firstName} />
                                <AvatarFallback>
                                  {member.user.firstName[0]}{member.user.lastName[0]}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">
                                  {member.user.firstName} {member.user.lastName}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {member.user.email}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Select
                              defaultValue={member.role}
                              onValueChange={(value) => handleRoleChange(member.userId, value)}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Owner">
                                  <Badge variant={getRoleBadgeVariant('Owner')}>
                                    Owner
                                  </Badge>
                                </SelectItem>
                                <SelectItem value="Admin">
                                  <Badge variant={getRoleBadgeVariant('Admin')}>
                                    Admin
                                  </Badge>
                                </SelectItem>
                                <SelectItem value="Member">
                                  <Badge variant={getRoleBadgeVariant('Member')}>
                                    Member
                                  </Badge>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            {format(new Date(member.joinedDate), 'MMM d, yyyy')}
                          </TableCell>
                          <TableCell className="text-right">
                            {member.role !== 'Owner' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveMember(member.userId)}
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleClose}>
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}