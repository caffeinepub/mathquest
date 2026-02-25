import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import {
  UserProgressView,
  LessonView,
  MathTopic,
  ShoppingItem,
  StripeConfiguration,
} from '../backend';

// User Progress Queries
export function useGetUserProgress() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProgressView>({
    queryKey: ['userProgress'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getUserProgress();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateUserProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (progress: UserProgressView) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateUserProgress(progress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userProgress'] });
    },
  });
}

// Lesson Queries
export function useGetLesson(lessonId: string) {
  const { actor, isFetching } = useActor();
  return useQuery<LessonView>({
    queryKey: ['lesson', lessonId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getLesson(lessonId);
    },
    enabled: !!actor && !isFetching && !!lessonId,
  });
}

export function useGetLessonsForTopic(topic: MathTopic) {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ['lessons', topic],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getLessonsForTopic(topic);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLesson() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (lesson: LessonView) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addLesson(lesson);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lessons'] });
    },
  });
}

// Stripe Queries
export type CheckoutSession = {
  id: string;
  url: string;
};

export function useCreateCheckoutSession() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (items: ShoppingItem[]): Promise<CheckoutSession> => {
      if (!actor) throw new Error('Actor not available');
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/payment-success`;
      const cancelUrl = `${baseUrl}/payment-cancel`;
      const result = await actor.createCheckoutSession(items, successUrl, cancelUrl);
      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) {
        throw new Error('Stripe session missing url');
      }
      return session;
    },
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ['stripeConfigured'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetStripeConfiguration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (config: StripeConfiguration) => {
      if (!actor) throw new Error('Actor not available');
      await actor.setStripeConfiguration(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stripeConfigured'] });
    },
  });
}

// Authorization Queries
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
