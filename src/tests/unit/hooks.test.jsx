import { act, renderHook } from '@testing-library/react';
import { useRef } from 'react';
import useDebounce from '../../hooks/useDebounce';
import usePageTitle from '../../hooks/usePageTitle';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('retrasa la actualización del valor hasta cumplir el tiempo indicado', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 300),
      { initialProps: { value: 'a' } },
    );

    rerender({ value: 'react' });
    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(299);
    });
    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('react');
  });

  it('cancela el timer anterior cuando el valor cambia rápidamente', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 200),
      { initialProps: { value: 'a' } },
    );

    rerender({ value: 'ab' });
    act(() => {
      jest.advanceTimersByTime(100);
    });
    rerender({ value: 'abc' });
    act(() => {
      jest.advanceTimersByTime(199);
    });
    expect(result.current).toBe('a');

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('abc');
  });
});

describe('usePageTitle', () => {
  it('actualiza el título del documento', () => {
    renderHook(() => usePageTitle('Eventos'));
    expect(document.title).toBe('Eventos · EventAcad');
  });

  it('restaura el título por defecto cuando no recibe título', () => {
    renderHook(() => usePageTitle(''));
    expect(document.title).toBe('EventAcad · Gestión de eventos académicos');
  });
});

describe('Hooks de React', () => {
  it('permite mantener una referencia mutable entre renders', () => {
    const { result, rerender } = renderHook(() => {
      const ref = useRef(0);
      ref.current += 1;
      return ref.current;
    });
    expect(result.current).toBe(1);
    rerender();
    expect(result.current).toBe(2);
  });
});
