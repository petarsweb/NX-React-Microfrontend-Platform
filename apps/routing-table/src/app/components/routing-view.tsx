import { useState } from 'react';
import { Button, Card } from '@platform/ui';
import { AddConnectionForm } from './add-connection-form';

export function RoutingView() {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Routing Table</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        Manage your connections and routing rules here.
      </p>
      <div className="mt-6">
        {!isAdding ? (
          <Button onClick={() => setIsAdding(true)}>Add Connection</Button>
        ) : (
          <Card>
            <AddConnectionForm onSave={(data) => {
              console.log('New Connection:', data);
              setIsAdding(false);
            }} />
          </Card>
        )}
      </div>
    </div>
  );
} 