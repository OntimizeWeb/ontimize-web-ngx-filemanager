import { animate, state, style, transition, trigger } from '@angular/animations';

export const EXPANSION_PANEL_ANIMATION_TIMING = '225ms cubic-bezier(0.4,0.0,0.2,1)';

/**
 * Animations shared by the upload and download progress panels.
 */
export const PROGRESS_PANEL_ANIMATIONS = [
  trigger('contentExpansion', [
    state('collapsed', style({ height: '0px' })),
    state('expanded', style({ height: '*' })),
    transition('expanded <=> collapsed', animate(EXPANSION_PANEL_ANIMATION_TIMING))
  ]),
  trigger('containerPosition', [
    state('opened', style({ opacity: '1' })),
    state('closed', style({ opacity: '0.01', bottom: '0px' })),
    transition('opened <=> closed', animate(EXPANSION_PANEL_ANIMATION_TIMING))
  ])
];
