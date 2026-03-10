import { useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'sonner';
import { 
  Plus, 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  XCircle,
  Users,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { assignments, submissions, getUserById, teams } from '../data/mockData';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';
import { format } from 'date-fns';

type FilterType = 'all' | 'Upcoming' | 'Overdue' | 'Completed' | 'Completed_Late';

export default function AssignmentsView() {
  const { teamId } = useParams();
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedAssignment, setExpandedAssignment] = useState<string | null>(null);
  const [pointsInputs, setPointsInputs] = useState<{ [key: string]: string }>({});

  const team = teams.find(t => t.id === teamId);
  const teamAssignments = assignments.filter(a => a.teamId === teamId);

  const filteredAssignments = filter === 'all' 
    ? teamAssignments 
    : teamAssignments.filter(a => a.status === filter);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return <Clock className="w-4 h-4" />;
      case 'Overdue':
        return <AlertCircle className="w-4 h-4" />;
      case 'Completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'Completed_Late':
        return <XCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusBadgeVariant = (status: string): "default" | "destructive" | "outline" | "secondary" => {
    switch (status) {
      case 'Upcoming':
        return 'default';
      case 'Overdue':
        return 'destructive';
      case 'Completed':
        return 'secondary';
      case 'Completed_Late':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Upcoming':
        return 'text-[#464EB8]';
      case 'Overdue':
        return 'text-destructive';
      case 'Completed':
        return 'text-green-600';
      case 'Completed_Late':
        return 'text-yellow-600';
      default:
        return 'text-muted-foreground';
    }
  };

  const handleAwardPoints = (submissionId: string) => {
    const points = pointsInputs[submissionId];
    if (points) {
      console.log('Awarding points:', submissionId, points);
      toast.success('Points awarded successfully!', {
        description: `Awarded ${points} points to the student.`,
      });
    }
  };

  const getSubmissionsForAssignment = (assignmentId: string) => {
    return submissions.filter(s => s.assignmentId === assignmentId);
  };

  if (!team) {
    return (
      <div className="size-full flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Team not found</h2>
          <p className="text-muted-foreground">
            The team you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="size-full flex flex-col bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border p-6 flex-shrink-0">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl mb-2">Assignments</h1>
              <p className="text-muted-foreground">{team.name}</p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Assignment
            </Button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All Assignments
            </Button>
            <Button
              variant={filter === 'Upcoming' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('Upcoming')}
              className="gap-2"
            >
              <Clock className="w-4 h-4" />
              Upcoming
            </Button>
            <Button
              variant={filter === 'Overdue' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('Overdue')}
              className="gap-2"
            >
              <AlertCircle className="w-4 h-4" />
              Overdue
            </Button>
            <Button
              variant={filter === 'Completed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('Completed')}
              className="gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Completed
            </Button>
            <Button
              variant={filter === 'Completed_Late' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('Completed_Late')}
              className="gap-2"
            >
              <XCircle className="w-4 h-4" />
              Completed Late
            </Button>
          </div>
        </div>
      </header>

      {/* Assignments List */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-6xl mx-auto space-y-4">
          {filteredAssignments.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2">No assignments found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                {filter === 'all' 
                  ? 'Get started by creating your first assignment.'
                  : `No ${filter.toLowerCase()} assignments at the moment.`}
              </p>
            </div>
          ) : (
            filteredAssignments.map(assignment => {
              const assignmentSubmissions = getSubmissionsForAssignment(assignment.id);
              const isExpanded = expandedAssignment === assignment.id;

              return (
                <Card key={assignment.id} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle>{assignment.title}</CardTitle>
                          <Badge 
                            variant={getStatusBadgeVariant(assignment.status)}
                            className={`${getStatusColor(assignment.status)} gap-1`}
                          >
                            {getStatusIcon(assignment.status)}
                            {assignment.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <CardDescription className="line-clamp-2">
                          {assignment.description}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Due: {format(new Date(assignment.dueDate), 'MMM d, yyyy h:mm a')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        <span>{assignment.maxPoints} points</span>
                      </div>
                      {assignmentSubmissions.length > 0 && (
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{assignmentSubmissions.length} submissions</span>
                        </div>
                      )}
                    </div>
                  </CardHeader>

                  {/* Submissions Section (Teacher/Admin View) */}
                  {assignmentSubmissions.length > 0 && (
                    <Collapsible
                      open={isExpanded}
                      onOpenChange={() => 
                        setExpandedAssignment(isExpanded ? null : assignment.id)
                      }
                    >
                      <div className="border-t border-border">
                        <CollapsibleTrigger className="w-full px-6 py-3 flex items-center justify-between hover:bg-accent/50 transition-colors">
                          <span className="font-medium">
                            View Submissions ({assignmentSubmissions.length})
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </CollapsibleTrigger>
                      </div>

                      <CollapsibleContent>
                        <CardContent className="pt-0">
                          <div className="space-y-3">
                            {assignmentSubmissions.map(submission => {
                              const student = getUserById(submission.studentId);
                              const inputKey = submission.id;

                              return (
                                <div
                                  key={submission.id}
                                  className="flex items-center gap-4 p-4 bg-accent/30 rounded-lg border border-border"
                                >
                                  <Avatar className="w-10 h-10">
                                    <AvatarImage src={student?.avatar} alt={student?.firstName} />
                                    <AvatarFallback>
                                      {student?.firstName[0]}{student?.lastName[0]}
                                    </AvatarFallback>
                                  </Avatar>

                                  <div className="flex-1">
                                    <div className="font-medium">
                                      {student?.firstName} {student?.lastName}
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                      {student?.email}
                                    </div>
                                  </div>

                                  <div className="text-sm text-muted-foreground">
                                    Submitted: {format(new Date(submission.submittedAt), 'MMM d, h:mm a')}
                                  </div>

                                  <Badge variant={
                                    submission.status === 'Graded' 
                                      ? 'secondary' 
                                      : submission.status === 'Late' 
                                      ? 'destructive' 
                                      : 'outline'
                                  }>
                                    {submission.status}
                                  </Badge>

                                  <div className="flex items-center gap-2">
                                    <Input
                                      type="number"
                                      placeholder="Points"
                                      value={pointsInputs[inputKey] || submission.pointsAwarded || ''}
                                      onChange={(e) =>
                                        setPointsInputs({
                                          ...pointsInputs,
                                          [inputKey]: e.target.value,
                                        })
                                      }
                                      className="w-24"
                                      max={assignment.maxPoints}
                                      disabled={submission.status === 'Graded'}
                                    />
                                    <span className="text-sm text-muted-foreground">
                                      / {assignment.maxPoints}
                                    </span>
                                    {submission.status !== 'Graded' && (
                                      <Button
                                        size="sm"
                                        onClick={() => handleAwardPoints(inputKey)}
                                        disabled={!pointsInputs[inputKey]}
                                      >
                                        Award
                                      </Button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </CardContent>
                      </CollapsibleContent>
                    </Collapsible>
                  )}
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}