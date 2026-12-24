import { useState } from 'react';

export function useFilter() {
  const [open, setOpen] = useState(false);

  const handleSelect = () => {
    setOpen((prevState) => !prevState);
  };

  return { open, handleSelect };
}
