"use client";

import { useState, useTransition } from "react";
import { submitFeedbackAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MessageSquarePlus } from "lucide-react";
import { FeedbackCategory, FeedbackCategoryDisplayValues } from "@/utils/feedback-types";

export function FeedbackDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const feedbackResponse = await submitFeedbackAction(formData);
      if (feedbackResponse?.error) {
        toast({
          title: "Error",
          description: feedbackResponse.error,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Thank you!",
          description: "Your feedback has been submitted successfully.",
        });
        setIsOpen(false);
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <MessageSquarePlus className="w-4 h-4" />
          Feedback
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] gap-2">
        <DialogHeader>
          <DialogTitle>Send Feedback</DialogTitle>
          <DialogDescription>
            Help us improve by reporting bugs, requesting new features, or sharing your general thoughts.
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="flex flex-col gap-4">
          <SelectGroup>
            <SelectLabel className="text-sm font-normal pl-0">What type of feedback do you have for us?</SelectLabel>
            <Select name="category" defaultValue={FeedbackCategory.GENERAL_FEEDBACK} disabled={isPending}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(FeedbackCategory).map((category) => (
                  <SelectItem key={category} value={category}>
                    {FeedbackCategoryDisplayValues[category]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </SelectGroup>
          <Textarea
            name="message"
            placeholder="Tell us what's on your mind..."
            className="min-h-[120px]"
            required
            disabled={isPending}
          />
          <div className="flex justify-end gap-4 mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Sending..." : "Submit Feedback"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
