import { useState } from 'react';

export default function useUserId() {
  const [userId] = useState(() => {
    const existing = localStorage.getItem('arthub_user_id');
    if (existing) return existing;
    const random = 'user_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('arthub_user_id', random);
    return random;
  });

  return userId;
}

