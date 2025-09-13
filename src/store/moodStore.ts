import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { MoodEntry, EQAssessment } from '../types';

interface MoodState {
  moodEntries: MoodEntry[];
  currentAssessment: EQAssessment | null;
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  updateMoodEntry: (id: string, updates: Partial<MoodEntry>) => void;
  getMoodHistory: (days: number) => MoodEntry[];
  getMoodAnalytics: () => {
    averageMood: number;
    moodTrend: 'improving' | 'declining' | 'stable';
    topEmotions: string[];
    stressLevel: number;
  };
  completeAssessment: (assessment: Omit<EQAssessment, 'id'>) => void;
  getAssessmentHistory: () => EQAssessment[];
}

export const useMoodStore = create<MoodState>()(
  persist(
    (set, get) => ({
      moodEntries: [],
      currentAssessment: null,

      addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => {
        const newEntry: MoodEntry = {
          ...entry,
          id: Date.now().toString()
        };
        set(state => ({
          moodEntries: [...state.moodEntries, newEntry]
        }));
      },

      updateMoodEntry: (id: string, updates: Partial<MoodEntry>) => {
        set(state => ({
          moodEntries: state.moodEntries.map(entry =>
            entry.id === id ? { ...entry, ...updates } : entry
          )
        }));
      },

      getMoodHistory: (days: number) => {
        const { moodEntries } = get();
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        return moodEntries.filter(entry => entry.date >= cutoffDate);
      },

      getMoodAnalytics: () => {
        const { moodEntries } = get();
        const recentEntries = moodEntries.slice(-30); // Last 30 entries
        
        if (recentEntries.length === 0) {
          return {
            averageMood: 5,
            moodTrend: 'stable' as const,
            topEmotions: [],
            stressLevel: 5
          };
        }

        const averageMood = recentEntries.reduce((sum, entry) => sum + entry.mood, 0) / recentEntries.length;
        const averageStress = recentEntries.reduce((sum, entry) => sum + entry.stressLevel, 0) / recentEntries.length;
        
        // Calculate trend
        const firstHalf = recentEntries.slice(0, Math.floor(recentEntries.length / 2));
        const secondHalf = recentEntries.slice(Math.floor(recentEntries.length / 2));
        
        const firstHalfAvg = firstHalf.reduce((sum, entry) => sum + entry.mood, 0) / firstHalf.length;
        const secondHalfAvg = secondHalf.reduce((sum, entry) => sum + entry.mood, 0) / secondHalf.length;
        
        let moodTrend: 'improving' | 'declining' | 'stable' = 'stable';
        if (secondHalfAvg > firstHalfAvg + 0.5) moodTrend = 'improving';
        else if (secondHalfAvg < firstHalfAvg - 0.5) moodTrend = 'declining';

        // Get top emotions
        const emotionCounts: { [key: string]: number } = {};
        recentEntries.forEach(entry => {
          entry.emotions.forEach(emotion => {
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
          });
        });
        
        const topEmotions = Object.entries(emotionCounts)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 3)
          .map(([emotion]) => emotion);

        return {
          averageMood: Math.round(averageMood * 10) / 10,
          moodTrend,
          topEmotions,
          stressLevel: Math.round(averageStress * 10) / 10
        };
      },

      completeAssessment: (assessment: Omit<EQAssessment, 'id'>) => {
        const newAssessment: EQAssessment = {
          ...assessment,
          id: Date.now().toString()
        };
        set({ currentAssessment: newAssessment });
      },

      getAssessmentHistory: () => {
        const { currentAssessment } = get();
        return currentAssessment ? [currentAssessment] : [];
      }
    }),
    {
      name: 'mood-storage',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
