'use client';

import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useNotificationStore } from '@/lib/store/notification-store';

export function FeedbackWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const addNotification = useNotificationStore((state) => state.addNotification);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedback.trim()) {
      addNotification({
        type: 'error',
        title: 'Empty Feedback',
        message: 'Please share your feedback before submitting.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // In a real application, this would send to an API
      await new Promise((resolve) => setTimeout(resolve, 1000));

      addNotification({
        type: 'success',
        title: 'Thank You!',
        message: 'Your feedback has been recorded. We appreciate your input!',
      });

      setFeedback('');
      setRating(0);
      setIsOpen(false);
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Error',
        message: 'Failed to submit feedback. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Feedback Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 rounded-full bg-primary text-primary-foreground p-4 shadow-lg hover:shadow-xl transition-shadow"
        title="Send us feedback"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Feedback Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/20"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="relative bg-card rounded-t-2xl md:rounded-2xl shadow-lg w-full md:max-w-md m-4 animate-in slide-in-from-bottom">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Send Us Feedback</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    How satisfied are you?
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setRating(rate)}
                        className={`text-2xl transition-opacity ${
                          rate <= rating ? 'opacity-100' : 'opacity-30'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                {/* Feedback Text */}
                <div>
                  <label htmlFor="feedback" className="block text-sm font-medium text-foreground mb-2">
                    Your Feedback
                  </label>
                  <Textarea
                    id="feedback"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Tell us what you think..."
                    rows={4}
                    className="resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gap-2"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Submitting...' : 'Send Feedback'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
