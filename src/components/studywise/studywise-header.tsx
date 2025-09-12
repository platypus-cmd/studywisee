
'use client';

import { useState } from 'react';
import { Input } from '../ui/input';

export default function StudywiseHeader() {
    const [userName, setUserName] = useState('');
  return (
    <header className="flex-shrink-0 flex items-center justify-center p-4 flex-wrap gap-4">
      <div className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-white/10">
            <h2 className="text-2xl font-bold">
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    Welcome!
                </span>
            </h2>
            <Input
                type="text"
                placeholder="Enter name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-48 bg-transparent border-0 text-2xl font-bold p-0 h-auto focus:ring-0 text-primary"
            />
        </div>
    </header>
  );
}
