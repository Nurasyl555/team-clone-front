import { MessageSquare, Users, BookOpen, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function WelcomeScreen() {
  return (
    <div className="size-full flex items-center justify-center bg-background p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#464EB8] to-[#6B73D8] rounded-2xl mb-8"
        >
          <MessageSquare className="w-10 h-10 text-white" />
        </motion.div>

        <h1 className="text-4xl mb-4">Welcome to TeamLearn</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Your unified platform for team collaboration and learning. Select a channel from the sidebar to get started.
        </p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 bg-white rounded-lg border border-border">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg mb-4">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <h3 className="mb-2">Real-time Chat</h3>
            <p className="text-sm text-muted-foreground">
              Communicate with your team through channels and threaded conversations
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-border">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="mb-2">Team Collaboration</h3>
            <p className="text-sm text-muted-foreground">
              Organize your teams, manage members, and control access to channels
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-border">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent rounded-lg mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="mb-2">Learning Management</h3>
            <p className="text-sm text-muted-foreground">
              Create assignments, track submissions, and manage educational content
            </p>
          </div>
        </motion.div>

        <div className="mt-12 p-6 bg-gradient-to-r from-[#464EB8]/10 to-[#6B73D8]/10 rounded-lg border border-[#464EB8]/20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Zap className="w-5 h-5 text-[#464EB8]" />
            <h3 className="text-[#464EB8]">Quick Tip</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            Use Ctrl/Cmd + K to quickly search across all messages, files, and channels. You can also use @ to mention team members in your messages.
          </p>
        </div>
      </motion.div>
    </div>
  );
}