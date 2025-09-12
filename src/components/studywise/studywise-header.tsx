
'use client';

import { useState } from 'react';
import { Input } from '../ui/input';

export default function StudywiseHeader() {
    const [userName, setUserName] = useState('');
  return (
    <header className="flex-shrink-0 flex items-center justify-center p-4 flex-wrap gap-4 border-b border-white/10">
      <div className="flex items-center gap-2">
            <span className="text-lg font-medium text-foreground">Welcome!</span>
            <Input
                type="text"
                placeholder="Enter name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-48 bg-transparent border-0 text-lg font-medium p-0 h-auto focus:ring-0 text-primary"
            />
        </div>
    </header>
  );
}
