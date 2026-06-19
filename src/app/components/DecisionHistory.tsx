import { useState, useEffect } from "react";
import { Clock, CheckCircle, AlertCircle, ChevronRight, History } from "lucide-react";
import { useNavigate } from "react-router";

export function DecisionHistory() {
  const [reviews, setReviews] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/reviews?limit=10')
      .then(res => res.json())
      .then(data => {
        if (data.reviews) {
          setReviews(data.reviews);
        }
      })
      .catch(err => console.error("Failed to fetch history", err));
  }, []);

  const handleReviewClick = (review: any) => {
    let recommendationData = {};
    try {
      if (typeof review.recommendation === "string") {
        recommendationData = JSON.parse(review.recommendation);
      } else {
        recommendationData = review.recommendation;
      }
    } catch (e) {
      console.error("Failed to parse recommendation", e);
    }
    
    // Simulate the format returned by run_review for the Results page
    const resultData = {
      success: true,
      goal_object: { intent: review.goal },
      recommendation: recommendationData,
      validation: { status_message: review.validation_status }
    };
    
    navigate("/results/new", { state: { resultData } });
  };



  return (
    <div className="rounded-sm p-5 space-y-4" style={{
      background: "linear-gradient(135deg, rgba(14,11,28,0.6), rgba(26,21,53,0.4))",
      border: "1px solid rgba(139, 92, 246, 0.15)",
    }}>
      <div className="flex items-center gap-2 mb-4 text-violet-300">
        <History className="w-4 h-4" />
        <h3 className="text-sm font-bold tracking-widest uppercase" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
          Decision History
        </h3>
      </div>
      
      <div className="space-y-3">
        {reviews.length === 0 ? (
          <p className="text-xs text-violet-400/60 tracking-wider text-center py-4">No recent decisions found. Run an analysis above to see your history.</p>
        ) : (
          reviews.map((review, i) => {
          const isInvalid = review.validation_status && review.validation_status.toLowerCase().includes("failed");
          
          return (
            <div 
              key={review.id || i}
              onClick={() => handleReviewClick(review)}
              className="group p-3 rounded-sm transition-all cursor-pointer flex flex-col gap-2 relative"
              style={{
                background: "rgba(139, 92, 246, 0.05)",
                border: "1px solid rgba(139, 92, 246, 0.1)"
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.4)";
                (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(139, 92, 246, 0.1)";
                (e.currentTarget as HTMLElement).style.background = "rgba(139, 92, 246, 0.05)";
              }}
            >
              <div className="flex justify-between items-start gap-2">
                <p className="text-sm text-violet-100 font-medium line-clamp-2 leading-snug flex-1">
                  {review.goal}
                </p>
                <ChevronRight className="w-4 h-4 text-violet-500/50 group-hover:text-violet-400 mt-0.5 flex-shrink-0" />
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-1.5">
                  {isInvalid ? (
                    <AlertCircle className="w-3.5 h-3.5 text-pink-500" />
                  ) : (
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span className="text-xs text-violet-400">
                    {review.confidence ? `${review.confidence}% Conf.` : "Analyzed"}
                  </span>
                </div>
                {review.created_at && (
                  <div className="flex items-center gap-1 text-xs text-violet-500/70">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(review.created_at).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          );
        }))}
      </div>
    </div>
  );
}
