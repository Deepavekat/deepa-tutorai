'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Loader2, Bot, User, Send } from 'lucide-react';
import { subjectChat } from '@/ai/flows/subject-chat-flow';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'model';
  content: string;
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Initial message from the chatbot
  useEffect(() => {
    async function getInitialMessage() {
        setLoading(true);
        try {
            const initialResponse = await subjectChat({ messages: [] });
            setMessages([{ role: 'model', content: initialResponse.content }]);
        } catch (error) {
            console.error("Error getting initial message:", error);
            setMessages([{ role: 'model', content: "Sorry, I'm having trouble starting. Please try refreshing." }]);
        } finally {
            setLoading(false);
        }
    }
    getInitialMessage();
  }, []);

  // Scroll to bottom when new messages are added
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await subjectChat({ messages: newMessages });
      setMessages(prev => [...prev, { role: 'model', content: response.content }]);
    } catch (error) {
      console.error("Error calling chatbot flow:", error);
      setMessages(prev => [...prev, { role: 'model', content: "Sorry, something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex items-center justify-center">
      <Card className="w-full max-w-2xl h-[80vh] flex flex-col">
        <CardHeader className="text-center">
          <Bot className="mx-auto h-12 w-12 text-accent" />
          <CardTitle className="text-3xl font-headline mt-4">Tutor Chatbot</CardTitle>
          <CardDescription>Your personal AI learning assistant.</CardDescription>
        </CardHeader>
        <CardContent ref={scrollAreaRef} className="flex-grow overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={cn("flex items-start gap-3", message.role === 'user' ? 'justify-end' : '')}>
              {message.role === 'model' && (
                <Avatar className="h-8 w-8 bg-secondary">
                  <AvatarFallback className="bg-transparent"><Bot className="h-5 w-5 text-primary"/></AvatarFallback>
                </Avatar>
              )}
              <div className={cn("rounded-lg px-4 py-2 max-w-[80%]", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              </div>
               {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback><User className="h-5 w-5"/></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {loading && (
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8 bg-secondary">
                 <AvatarFallback className="bg-transparent"><Bot className="h-5 w-5 text-primary"/></AvatarFallback>
              </Avatar>
              <div className="rounded-lg px-4 py-2 bg-muted flex items-center">
                <Loader2 className="h-5 w-5 animate-spin text-primary" />
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-4">
          <form onSubmit={handleSubmit} className="w-full flex items-center gap-2">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder={loading ? "Waiting for response..." : "Ask a question..."}
              disabled={loading}
              autoComplete="off"
            />
            <Button type="submit" disabled={loading || !input.trim()} size="icon">
              <Send />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
