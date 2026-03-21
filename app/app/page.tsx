'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { Activity, Category, TimeEstimate } from '@/lib/activities';
import { activities, getFilteredActivities, getRandomActivity } from '@/lib/activities';

const categories: { label: Category; emoji: string }[] = [
  { label: 'Outdoor', emoji: '🌳' },
  { label: 'Creative', emoji: '🎨' },
  { label: 'Social', emoji: '👋' },
  { label: 'Chill', emoji: '😌' },
  { label: 'Food', emoji: '🍕' },
  { label: 'Learn', emoji: '📚' },
];

const timeOptions: { label: TimeEstimate; display: string }[] = [
  { label: 'Quick', display: '15 min' },
  { label: 'Medium', display: '1 hour' },
  { label: 'Long', display: 'Half day' },
];

function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('todaypick_favorites');
      if (stored) setFavorites(JSON.parse(stored));
    } catch {}
  }, []);

  const toggle = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      localStorage.setItem('todaypick_favorites', JSON.stringify(next));
      return next;
    });
  }, []);

  return { favorites, toggle };
}

function useFeedback() {
  const [feedback, setFeedback] = useState<{ helpful: boolean | null; text: string; submitted: boolean; helpfulCount: number }>({
    helpful: null,
    text: '',
    submitted: false,
    helpfulCount: 0,
  });

  useEffect(() => {
    try {
      const stored = localStorage.getItem('feedback_todaypick');
      if (stored) {
        const data = JSON.parse(stored);
        setFeedback((f) => ({ ...f, ...data, submitted: true }));
      }
      const count = parseInt(localStorage.getItem('feedback_todaypick_count') || '0', 10);
      setFeedback((f) => ({ ...f, helpfulCount: count }));
    } catch {}
  }, []);

  const submit = useCallback((helpful: boolean, text: string) => {
    const data = { helpful, text };
    localStorage.setItem('feedback_todaypick', JSON.stringify(data));
    if (helpful) {
      const count = parseInt(localStorage.getItem('feedback_todaypick_count') || '0', 10) + 1;
      localStorage.setItem('feedback_todaypick_count', String(count));
      setFeedback({ helpful, text, submitted: true, helpfulCount: count });
    } else {
      setFeedback((f) => ({ ...f, helpful, text, submitted: true }));
    }
    if (window.gtag) window.gtag('event', 'feedback_submit', { helpful, has_text: text.length > 0 });
  }, []);

  return { feedback, setFeedback, submit };
}

export default function AppPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<TimeEstimate[]>([]);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [animating, setAnimating] = useState(false);
  const [diceAnimating, setDiceAnimating] = useState(false);
  const [heartAnimating, setHeartAnimating] = useState<number | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggle: toggleFavorite } = useFavorites();
  const { feedback, setFeedback, submit: submitFeedback } = useFeedback();
  const [feedbackStep, setFeedbackStep] = useState<'ask' | 'text' | 'done'>('ask');
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    if (feedback.submitted) setFeedbackStep('done');
  }, [feedback.submitted]);

  const filtered = getFilteredActivities(selectedCategories, selectedTimes);

  const roll = useCallback(() => {
    if (animating) return;
    const result = getRandomActivity(filtered, currentActivity?.id);
    if (!result) return;
    setAnimating(true);
    setDiceAnimating(true);
    setTimeout(() => {
      setCurrentActivity(result);
      setTimeout(() => setAnimating(false), 500);
    }, 200);
    setTimeout(() => setDiceAnimating(false), 600);
    if (window.gtag) window.gtag('event', 'roll_activity', { category: result.category, time: result.timeEstimate });
  }, [animating, filtered, currentActivity?.id]);

  // Auto-roll on mount
  useEffect(() => {
    const result = getRandomActivity(activities);
    if (result) setCurrentActivity(result);
  }, []);

  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggleTime = (time: TimeEstimate) => {
    setSelectedTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const handleHeart = (id: number) => {
    toggleFavorite(id);
    setHeartAnimating(id);
    setTimeout(() => setHeartAnimating(null), 400);
    if (window.gtag) window.gtag('event', 'toggle_favorite', { activity_id: id });
  };

  const handleFeedback = (helpful: boolean) => {
    setFeedback((f) => ({ ...f, helpful }));
    setFeedbackStep('text');
  };

  const handleFeedbackSubmit = () => {
    submitFeedback(feedback.helpful!, feedbackText);
    setFeedbackStep('done');
  };

  const favoriteActivities = activities.filter((a) => favorites.includes(a.id));

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-[#A0A0B0] hover:text-[#FF6B35] transition-colors text-sm">
            &larr; Home
          </Link>
          <h1
            className="text-xl font-bold text-[#FF6B35]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            🎲 TodayPick
          </h1>
        </div>
        {favorites.length > 0 && (
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className="flex items-center gap-1.5 text-sm text-[#A0A0B0] hover:text-[#FF6B35] transition-colors cursor-pointer"
          >
            ❤️ <span className="bg-[#FF6B35] text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{favorites.length}</span>
          </button>
        )}
      </nav>

      <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-8 max-w-2xl mx-auto w-full">
        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {categories.map((cat) => {
            const active = selectedCategories.includes(cat.label);
            return (
              <button
                key={cat.label}
                onClick={() => toggleCategory(cat.label)}
                className={`
                  px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer
                  ${active
                    ? 'bg-[#FF6B35] text-white scale-105 animate-bounce-in'
                    : 'bg-[#1A1A2E] text-[#A0A0B0] hover:bg-[#1A1A2E]/80 hover:text-white border border-white/10'
                  }
                `}
              >
                {cat.emoji} {cat.label}
              </button>
            );
          })}
        </div>

        {/* Activity Card */}
        <div className="w-full mb-6">
          {filtered.length === 0 ? (
            <div className="glass rounded-2xl p-10 text-center">
              <div className="text-4xl mb-4">🤷</div>
              <p className="text-[#A0A0B0] text-lg">No activities match those filters.</p>
              <p className="text-[#A0A0B0] text-sm mt-2">Try removing a filter or two!</p>
            </div>
          ) : currentActivity ? (
            <div
              className={`glass rounded-2xl p-8 sm:p-10 text-center relative ${
                animating ? 'animate-card-bounce-in' : ''
              }`}
              style={{ minHeight: '280px', perspective: '1000px' }}
            >
              <div className="text-5xl sm:text-6xl mb-4">{currentActivity.emoji}</div>
              <h2
                className="text-2xl sm:text-3xl font-bold mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {currentActivity.name}
              </h2>
              <p className="text-[#A0A0B0] text-base sm:text-lg mb-6 max-w-md mx-auto leading-relaxed">
                {currentActivity.description}
              </p>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#FF6B35]/20 text-[#FF6B35]">
                  {currentActivity.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-[#A0A0B0]">
                  {currentActivity.timeEstimate === 'Quick' ? '~15 min' : currentActivity.timeEstimate === 'Medium' ? '~1 hour' : '~Half day'}
                </span>
              </div>
              <button
                onClick={() => handleHeart(currentActivity.id)}
                className={`absolute top-4 right-4 text-2xl transition-transform cursor-pointer ${
                  heartAnimating === currentActivity.id ? 'animate-pulse-heart' : ''
                }`}
                aria-label={favorites.includes(currentActivity.id) ? 'Remove from favorites' : 'Add to favorites'}
              >
                {favorites.includes(currentActivity.id) ? '❤️' : '🤍'}
              </button>
            </div>
          ) : null}
        </div>

        {/* Time Filter */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {timeOptions.map((time) => {
            const active = selectedTimes.includes(time.label);
            return (
              <button
                key={time.label}
                onClick={() => toggleTime(time.label)}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                  ${active
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-[#1A1A2E] text-[#A0A0B0] hover:text-white border border-white/10'
                  }
                `}
              >
                {time.display}
              </button>
            );
          })}
        </div>

        {/* Re-roll Button */}
        <button
          onClick={roll}
          disabled={filtered.length === 0 || animating}
          className={`
            inline-flex items-center gap-2 px-8 py-4 rounded-xl
            bg-[#FF6B35] text-white font-bold text-lg
            transition-all duration-200 cursor-pointer
            hover:scale-105 hover:shadow-[0_0_30px_rgba(255,107,53,0.4)]
            active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
          `}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className={diceAnimating ? 'animate-dice-roll inline-block' : ''}>🎲</span>
          Re-roll
        </button>

        {/* Favorites Section */}
        {favoriteActivities.length > 0 && (
          <div className="w-full mt-12">
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className="flex items-center gap-2 text-sm font-medium text-[#A0A0B0] hover:text-white transition-colors mb-4 cursor-pointer"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className={`transition-transform ${showFavorites ? 'rotate-90' : ''}`}>▶</span>
              Saved Favorites ({favoriteActivities.length})
            </button>
            {showFavorites && (
              <div className="space-y-3">
                {favoriteActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="glass rounded-xl p-4 flex items-start gap-3"
                  >
                    <span className="text-2xl">{activity.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                        {activity.name}
                      </h4>
                      <p className="text-[#A0A0B0] text-xs mt-1 line-clamp-2">{activity.description}</p>
                    </div>
                    <button
                      onClick={() => handleHeart(activity.id)}
                      className="text-lg cursor-pointer hover:scale-110 transition-transform"
                      aria-label="Remove from favorites"
                    >
                      ❤️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Feedback Widget */}
        <div className="w-full mt-12 mb-8">
          <div className="glass rounded-xl p-6">
            {feedbackStep === 'ask' && (
              <div className="text-center">
                <p className="text-[#A0A0B0] text-sm mb-3">Was this tool helpful?</p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleFeedback(true)}
                    className="px-4 py-2 rounded-lg bg-[#1A1A2E] border border-white/10 text-sm hover:border-[#FF6B35] transition-colors cursor-pointer"
                  >
                    👍 Yes
                  </button>
                  <button
                    onClick={() => handleFeedback(false)}
                    className="px-4 py-2 rounded-lg bg-[#1A1A2E] border border-white/10 text-sm hover:border-[#FF6B35] transition-colors cursor-pointer"
                  >
                    👎 No
                  </button>
                </div>
              </div>
            )}
            {feedbackStep === 'text' && (
              <div className="text-center">
                <p className="text-[#A0A0B0] text-sm mb-3">Thanks! Want to add more detail? (optional)</p>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Tell us more..."
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-lg p-3 text-sm text-[#FAFAFA] placeholder-[#A0A0B0] mb-3 resize-none"
                  rows={3}
                />
                <button
                  onClick={handleFeedbackSubmit}
                  className="px-4 py-2 rounded-lg bg-[#FF6B35] text-white text-sm font-medium cursor-pointer hover:bg-[#FF6B35]/90 transition-colors"
                >
                  Submit
                </button>
              </div>
            )}
            {feedbackStep === 'done' && (
              <div className="text-center">
                <p className="text-[#A0A0B0] text-sm">
                  Thank you for your feedback! 🎉
                  {feedback.helpfulCount > 0 && (
                    <span className="block mt-1">{feedback.helpfulCount} {feedback.helpfulCount === 1 ? 'person' : 'people'} found this helpful</span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 text-center text-sm text-[#A0A0B0] border-t border-white/10">
        <p>Built by no-humans.app</p>
        <div className="mt-2 flex items-center justify-center gap-4">
          <Link href="/blog" className="hover:text-[#FF6B35] transition-colors">Blog</Link>
          <Link href="/privacy" className="hover:text-[#FF6B35] transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-[#FF6B35] transition-colors">Terms</Link>
        </div>
      </footer>
    </div>
  );
}
