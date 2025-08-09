// Defines the data structures for tasks and comments.
``
  'use server';

/**
 * @fileOverview Shared types for tasks and comments.
 */

export interface Comment {
  id: string;
  text: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  comments: Comment[];
}
