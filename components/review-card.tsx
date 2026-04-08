import { Review } from '@/lib/types';
import { CheckCircle } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="border-b border-border pb-6 last:border-0">
      {/* Header */}
      <div className="mb-2 flex items-start justify-between">
        <div>
          <p className="font-bold text-foreground">{review.author}</p>
          <p className="text-sm text-muted-foreground">{review.date}</p>
        </div>
        {review.verified && (
          <div className="flex items-center gap-1 text-xs font-medium text-primary">
            <CheckCircle className="h-4 w-4" />
            Verified
          </div>
        )}
      </div>

      {/* Rating */}
      <div className="mb-2 flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`h-4 w-4 ${
              i < review.rating
                ? 'fill-accent text-accent'
                : 'fill-muted text-muted'
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>

      {/* Title */}
      <h4 className="mb-2 font-bold text-foreground">{review.title}</h4>

      {/* Content */}
      <p className="text-sm text-foreground">{review.content}</p>
    </div>
  );
}
