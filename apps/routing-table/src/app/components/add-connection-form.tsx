import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Label } from '@platform/ui';

const formSchema = z.object({
  hostname: z.string().min(1, 'Hostname is required'),
  port: z.coerce.number().min(1, 'Port is required'),
});

type FormData = z.infer<typeof formSchema>;

export function AddConnectionForm({ onSave }: { onSave: (data: FormData) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-4">
      <div>
        <Label htmlFor="hostname">Hostname</Label>
        <input id="hostname" {...register('hostname')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
        {errors.hostname && <p className="mt-1 text-sm text-red-600">{errors.hostname.message}</p>}
      </div>
      <div>
        <Label htmlFor="port">Port</Label>
        <input id="port" type="number" {...register('port')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
        {errors.port && <p className="mt-1 text-sm text-red-600">{errors.port.message}</p>}
      </div>
      <Button type="submit">Save Connection</Button>
    </form>
  );
} 