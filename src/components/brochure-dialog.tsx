
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { FileText } from "lucide-react";

const brochureFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type BrochureFormValues = z.infer<typeof brochureFormSchema>;

interface BrochureDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: BrochureFormValues) => void;
}

export function BrochureDialog({ open, onOpenChange, onSubmit }: BrochureDialogProps) {
  const form = useForm<BrochureFormValues>({
    resolver: zodResolver(brochureFormSchema),
    defaultValues: { name: "", email: "" },
  });
  
  const handleFormSubmit = (values: BrochureFormValues) => {
    onSubmit(values);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex flex-col items-center text-center">
            <div className="p-3 bg-primary/20 rounded-full text-primary mb-4">
                <FileText className="w-8 h-8" />
            </div>
            <DialogTitle className="text-2xl font-headline">Download the Brochure</DialogTitle>
            <DialogDescription>
              Get a complete overview of the seminar topics, speakers, and special offers.
            </DialogDescription>
          </div>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <p className="text-xs text-muted-foreground text-center px-4">
                We'll email you the brochure and details for this seminar. Your information is safe with us.
            </p>
            <div className="flex justify-end pt-2">
              <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Download Now
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
