"use client";

import { Label } from '@/components/ui/label';
import { FormState, send } from './actions/send';
import { useActionState, ViewTransition } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [currentState, formAction, isPending] = useActionState<FormState, FormData>(send, {});

  return (
    <div className='mx-auto container flex justify-center mt-10'>
      <div className="space-y-4">
        <form action={formAction} className="space-y-4 w-full max-w-md">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="h-12 text-base"
              disabled={isPending}
            />
          </div>
          <Button
            type="submit"
            className="w-full h-12 text-base"
            disabled={isPending}
          >
            {isPending ? "Submitting" : "Send message"}
          </Button>

          {currentState.success && currentState.message && (
            <ViewTransition>
              <p className="text-center text-sm text-green-600">
                ✓ {currentState.message}
              </p>
            </ViewTransition>
          )}

          {currentState.error && (
            <ViewTransition>
              <p className="text-center text-sm text-red-600">
                {currentState.error}
              </p>
            </ViewTransition>
          )}
        </form>

        <p className="text-center text-xs text-muted-foreground">
          {
            "Let's connect! Fill out the form and I'll get back to you as soon as possible."
          }
        </p>
      </div>
    </div>
  );
}
