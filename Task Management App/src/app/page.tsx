// Main frontend component for the task management UI.
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Plus, Trash2, Edit, MessageSquare, X } from 'lucide-react';
import type { Task, Comment } from '@/ai/flows/types';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';

// Initial data is now defined on the client.
const initialTasks: Task[] = [
    { id: '1', title: 'Implement Backend APIs', description: 'Build CRUD APIs for tasks and comments.', comments: [ { id: 'c1', text: 'First comment on backend task.'} ] },
    { id: '2', title: 'Build Frontend UI', description: 'Create the user interface for task management.', comments: [] },
];

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [isTaskDialogOpen, setTaskDialogOpen] = useState(false);
  const [isCommentDialogOpen, setCommentDialogOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDescription, setTaskDescription] = useState('');
  const [commentText, setCommentText] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Simulate fetching initial data
    setTasks(initialTasks);
    setLoading(false);
  }, []);

  const handleTaskSubmit = () => {
    if (!taskTitle) {
        toast({ title: 'Error', description: 'Task title is required.', variant: 'destructive' });
        return;
    }

    if (currentTask && currentTask.id) {
      // Update existing task
      setTasks(prevTasks =>
        prevTasks.map(t =>
          t.id === currentTask.id ? { ...t, title: taskTitle, description: taskDescription } : t
        )
      );
      toast({ title: 'Success', description: 'Task updated successfully.' });
    } else {
      // Create new task
      const newTask: Task = {
        id: uuidv4(),
        title: taskTitle,
        description: taskDescription,
        comments: [],
      };
      setTasks(prevTasks => [...prevTasks, newTask]);
      toast({ title: 'Success', description: 'Task created successfully.' });
    }
    closeTaskDialog();
  };
  
  const handleEditTask = (task: Task) => {
    setCurrentTask(task);
    setTaskTitle(task.title);
    setTaskDescription(task.description || '');
    setTaskDialogOpen(true);
  };

  const handleNewTask = () => {
    setCurrentTask(null);
    setTaskTitle('');
    setTaskDescription('');
    setTaskDialogOpen(true);
  };

  const closeTaskDialog = () => {
    setTaskDialogOpen(false);
    setCurrentTask(null);
    setTaskTitle('');
    setTaskDescription('');
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prevTasks => prevTasks.filter(t => t.id !== taskId));
      toast({ title: 'Success', description: 'Task deleted successfully.' });
    }
  };

  const handleCommentSubmit = () => {
    if (!commentText || !currentTask || !currentTask.id) {
        toast({ title: 'Error', description: 'Comment text is required.', variant: 'destructive' });
        return;
    };
    
    const newComment: Comment = {
      id: uuidv4(),
      text: commentText,
    };

    setTasks(prevTasks =>
      prevTasks.map(t =>
        t.id === currentTask.id
          ? { ...t, comments: [...t.comments, newComment] }
          : t
      )
    );
    
    setCommentText('');
    setCommentDialogOpen(false);
    toast({ title: 'Success', description: 'Comment added successfully.' });
  };

  const handleDeleteComment = (taskId: string, commentId: string) => {
     if (window.confirm('Are you sure you want to delete this comment?')) {
        setTasks(prevTasks =>
          prevTasks.map(t =>
            t.id === taskId
              ? { ...t, comments: t.comments.filter(c => c.id !== commentId) }
              : t
          )
        );
        toast({ title: 'Success', description: 'Comment deleted successfully.' });
     }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto px-4 py-12 md:px-6 lg:py-16">
        <header className="mb-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl lg:text-6xl">
            Task Management
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
            Create, manage, and comment on your tasks.
          </p>
        </header>

        <div className="mb-8 text-right">
          <Button onClick={handleNewTask}>
            <Plus className="mr-2 h-4 w-4" /> Add New Task
          </Button>
        </div>

        {loading ? (
          <p className="text-center">Loading tasks...</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <Card key={task.id} className="shadow-lg flex flex-col bg-card">
                <CardHeader>
                  <CardTitle className="flex justify-between items-start">
                    <span className="text-card-foreground">{task.title}</span>
                    <div className="flex gap-2">
                       <Button variant="ghost" size="icon" onClick={() => handleEditTask(task)}>
                          <Edit className="h-4 w-4" />
                       </Button>
                       <Button variant="ghost" size="icon" onClick={() => handleDeleteTask(task.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                       </Button>
                    </div>
                  </CardTitle>
                  <CardDescription>{task.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <h4 className="font-semibold mb-4 text-card-foreground">Comments</h4>
                  <div className="space-y-3">
                    {task.comments && task.comments.length > 0 ? (
                      task.comments.map((comment) => (
                        <div key={comment.id} className="text-sm text-muted-foreground bg-secondary/50 p-3 rounded-lg flex justify-between items-center">
                          <p className="flex-grow">{comment.text}</p>
                          <Button variant="ghost" size="icon" className="flex-shrink-0" onClick={() => handleDeleteComment(task.id, comment.id)}>
                             <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No comments yet.</p>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex-col items-stretch gap-2">
                   <Button variant="outline" className="w-full" onClick={() => { setCurrentTask(task); setCommentDialogOpen(true); }}>
                      <MessageSquare className="mr-2 h-4 w-4" /> Add Comment
                   </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* Task Dialog */}
        <Dialog open={isTaskDialogOpen} onOpenChange={setTaskDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{currentTask ? 'Edit Task' : 'Add New Task'}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input
                placeholder="Task Title"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="text-base"
              />
              <Textarea
                placeholder="Task Description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                className="text-base"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={closeTaskDialog}>Cancel</Button>
              <Button onClick={handleTaskSubmit}>Save Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Comment Dialog */}
        <Dialog open={isCommentDialogOpen} onOpenChange={(isOpen) => { if (!isOpen) setCommentText(''); setCommentDialogOpen(isOpen); }}>
           <DialogContent>
             <DialogHeader>
               <DialogTitle>Add a comment to "{currentTask?.title}"</DialogTitle>
             </DialogHeader>
             <div className="grid gap-4 py-4">
               <Textarea
                 placeholder="Write your comment..."
                 value={commentText}
                 onChange={(e) => setCommentText(e.target.value)}
                 className="text-base"
               />
             </div>
             <DialogFooter>
                <Button variant="outline" onClick={() => {setCommentDialogOpen(false); setCommentText('');} }>Cancel</Button>
                <Button onClick={handleCommentSubmit}>Add Comment</Button>
             </DialogFooter>
           </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
