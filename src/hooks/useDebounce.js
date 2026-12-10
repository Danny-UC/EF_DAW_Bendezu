import { useEffect, useState } from 'react';

/**
 * Retrasa la actualización de un valor para evitar filtrados costosos en cada
 * pulsación del usuario. Se usa principalmente en los buscadores.
 */
const useDebounce = (value, delay = 250) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
