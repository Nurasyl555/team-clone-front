import { useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'sonner';
import {
  Hash,
  Lock,
  Users,
  Settings,
  MessageSquare,
  Edit2,
  Trash2,
  Smile,
  Paperclip,
  Send,
  X,
} from 'lucide-react';
import {
  teams,
  getMessagesByChannelId,
  getRepliesByParentId,
  getUserById,
  Message,
} from '../data/mockData';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { format } from 'date-fns';

export default function ChannelView() {
  const { teamId, channelId } = useParams();
  const [messageInput, setMessageInput] = useState('');
  const [replyInput, setReplyInput] = useState('');
  const [activeThread, setActiveThread] = useState<Message | null>(null);
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null);

  // Find the current team and channel
  const team = teams.find(t => t.id === teamId);
  const channel = team?.channels.find(c => c.id === channelId);
  const messages = channelId ? getMessagesByChannelId(channelId) : [];

  if (!team || !channel) {
    return (
      <div className="size-full flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl mb-2">Channel not found</h2>
          <p className="text-muted-foreground">
            The channel you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In a real app, this would send to the backend
      console.log('Sending message:', messageInput);
      toast.success('Message sent!');
      setMessageInput('');
    }
  };

  const handleSendReply = () => {
    if (replyInput.trim() && activeThread) {
      // In a real app, this would send to the backend
      console.log('Sending reply:', replyInput, 'to message:', activeThread.id);
      toast.success('Reply sent!');
      setReplyInput('');
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return format(date, 'h:mm a');
    } else if (diffInHours < 48) {
      return `Yesterday at ${format(date, 'h:mm a')}`;
    } else {
      return format(date, 'MMM d, h:mm a');
    }
  };

  return (
    <div className="size-full flex flex-col bg-background">
      {/* Channel Header */}
      <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          {channel.isPrivate ? (
            <Lock className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Hash className="w-5 h-5 text-muted-foreground" />
          )}
          <div>
            <h2 className="font-semibold">{channel.name}</h2>
            <p className="text-xs text-muted-foreground">{channel.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{channel.memberCount} members</span>
          </div>
          {channel.isPrivate && (
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="w-4 h-4" />
              Manage Channel
            </Button>
          )}
        </div>
      </header>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                <Hash className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl mb-2">Welcome to #{channel.name}!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                This is the beginning of the {channel.name} channel. Send a message to get started!
              </p>
            </div>
          ) : (
            messages.map(message => {
              const author = getUserById(message.authorId);
              const replies = getRepliesByParentId(message.id);
              const isHovered = hoveredMessageId === message.id;

              return (
                <div
                  key={message.id}
                  className="group relative"
                  onMouseEnter={() => setHoveredMessageId(message.id)}
                  onMouseLeave={() => setHoveredMessageId(null)}
                >
                  <div className="flex gap-3 p-3 rounded hover:bg-accent/50 transition-colors">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={author?.avatar} alt={author?.firstName} />
                      <AvatarFallback>
                        {author?.firstName[0]}{author?.lastName[0]}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-semibold text-sm">
                          {author?.firstName} {author?.lastName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(message.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm break-words">{message.content}</p>

                      {/* Reply Thread Preview */}
                      {replies.length > 0 && (
                        <button
                          onClick={() => setActiveThread(message)}
                          className="flex items-center gap-2 mt-2 text-xs text-primary hover:underline"
                        >
                          <MessageSquare className="w-4 h-4" />
                          {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
                        </button>
                      )}
                    </div>

                    {/* Hover Actions */}
                    {isHovered && (
                      <div className="absolute top-0 right-0 flex items-center gap-1 bg-white border border-border rounded shadow-sm p-1">
                        <button
                          onClick={() => setActiveThread(message)}
                          className="p-1.5 hover:bg-accent rounded transition-colors"
                          title="Reply in thread"
                        >
                          <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        </button>
                        {message.authorId === '1' && (
                          <>
                            <button
                              className="p-1.5 hover:bg-accent rounded transition-colors"
                              title="Edit message"
                            >
                              <Edit2 className="w-4 h-4 text-muted-foreground" />
                            </button>
                            <button
                              className="p-1.5 hover:bg-accent rounded transition-colors"
                              title="Delete message"
                            >
                              <Trash2 className="w-4 h-4 text-destructive" />
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Message Input Area */}
      <div className="border-t border-border bg-white p-4 flex-shrink-0">
        <div className="max-w-4xl mx-auto">
          <div className="bg-input-background border border-border rounded-lg">
            <Textarea
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message #${channel.name}`}
              className="min-h-[80px] border-0 bg-transparent resize-none focus-visible:ring-0"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <div className="flex items-center justify-between p-2 border-t border-border">
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-accent rounded transition-colors">
                  <Paperclip className="w-4 h-4 text-muted-foreground" />
                </button>
                <button className="p-2 hover:bg-accent rounded transition-colors">
                  <Smile className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="gap-2"
                size="sm"
              >
                <Send className="w-4 h-4" />
                Send
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Thread/Reply Drawer */}
      <Sheet open={!!activeThread} onOpenChange={() => setActiveThread(null)}>
        <SheetContent side="right" className="w-full sm:max-w-lg">
          {activeThread && (
            <>
              <SheetHeader>
                <SheetTitle>Thread</SheetTitle>
              </SheetHeader>

              <div className="mt-6 flex-1 overflow-y-auto">
                {/* Parent Message */}
                <div className="pb-4 border-b border-border">
                  <div className="flex gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage
                        src={getUserById(activeThread.authorId)?.avatar}
                        alt={getUserById(activeThread.authorId)?.firstName}
                      />
                      <AvatarFallback>
                        {getUserById(activeThread.authorId)?.firstName[0]}
                        {getUserById(activeThread.authorId)?.lastName[0]}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-semibold text-sm">
                          {getUserById(activeThread.authorId)?.firstName}{' '}
                          {getUserById(activeThread.authorId)?.lastName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(activeThread.createdAt)}
                        </span>
                      </div>
                      <p className="text-sm">{activeThread.content}</p>
                    </div>
                  </div>
                </div>

                {/* Replies */}
                <div className="mt-4 space-y-4">
                  {getRepliesByParentId(activeThread.id).map(reply => {
                    const author = getUserById(reply.authorId);
                    return (
                      <div key={reply.id} className="flex gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={author?.avatar} alt={author?.firstName} />
                          <AvatarFallback>
                            {author?.firstName[0]}{author?.lastName[0]}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-semibold text-sm">
                              {author?.firstName} {author?.lastName}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {formatTimestamp(reply.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm">{reply.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reply Input */}
              <div className="mt-4 border-t border-border pt-4">
                <div className="bg-input-background border border-border rounded-lg">
                  <Textarea
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                    placeholder="Reply to thread..."
                    className="min-h-[80px] border-0 bg-transparent resize-none focus-visible:ring-0"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendReply();
                      }
                    }}
                  />
                  <div className="flex items-center justify-end p-2 border-t border-border gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setActiveThread(null)}
                      size="sm"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSendReply}
                      disabled={!replyInput.trim()}
                      size="sm"
                    >
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}