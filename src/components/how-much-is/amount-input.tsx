'use client';

import { useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { ActionState } from '@/app/actions';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="icon" className="shrink-0" disabled={pending} aria-label="Generate Analogies">
      {pending ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
    </Button>
  );
}

interface AmountInputProps {
  formAction: (formData: FormData) => void;
  state: ActionState;
}

export default function AmountInput({ formAction, state }: AmountInputProps) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.timestamp) {
        if(state.error) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: state.error,
            });
        } else {
            formRef.current?.reset();
        }
    }
  }, [state, toast]);

  return (
    <div className="container mx-auto p-4">
      <form ref={formRef} action={formAction} className="flex items-center gap-2 bg-card p-2 rounded-lg shadow-lg border">
        <Select name="currency" defaultValue="NGN">
          <SelectTrigger className="w-24 shrink-0 focus:ring-primary focus:ring-offset-0">
            <SelectValue placeholder="Currency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NGN">₦ NGN</SelectItem>
            <SelectItem value="USD">$ USD</SelectItem>
          </SelectContent>
        </Select>
        <Input
          type="number"
          name="amount"
          placeholder="Enter amount..."
          className="text-base focus:ring-primary focus:ring-offset-0"
          required
        />
        <SubmitButton />
      </form>
    </div>
  );
}
