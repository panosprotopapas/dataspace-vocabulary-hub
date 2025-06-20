import {
  CreateEffectOptions,
  effect,
  EffectCleanupRegisterFn,
} from '@angular/core';

/**
 * Shorthand for effect with allowSignalWrites = true
 */
export function effectWithWrite(
  effectFn: (onCleanup: EffectCleanupRegisterFn) => void,
  options?: CreateEffectOptions,
) {
  if (options) {
    options.allowSignalWrites = true;
  }

  effect(effectFn, options ?? { allowSignalWrites: true });
}
