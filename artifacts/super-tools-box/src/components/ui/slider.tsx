import * as React from 'react';
import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '@/lib/utils';

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { min = 0, max = 100, value, defaultValue } = props;
  const shown = (value ?? defaultValue ?? [min]).map((v) => ((v - min) / (max - min)) * 100);

  return (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      'relative flex w-full touch-none select-none items-center',
      className,
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20">
      <SliderPrimitive.Range className="absolute h-full bg-primary" />
    </SliderPrimitive.Track>
    {/* Radix hides its handle until JavaScript runs, so the ready-made HTML gets a still one. */}
    {typeof window === 'undefined' &&
      shown.map((percent, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute h-5 w-5 -translate-x-1/2 rounded-full border-2 border-primary bg-white shadow"
          style={{ left: `calc(${percent}% + ${10 - percent / 5}px)` }}
        />
      ))}
    <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-2 border-primary bg-white shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" />
  </SliderPrimitive.Root>
  );
});
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
