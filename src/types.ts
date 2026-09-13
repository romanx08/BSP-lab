/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'research'
  | 'people'
  | 'publications'
  | 'open-positions'
  | 'media'
  | 'find-us';

export type Theme = 'light' | 'dark';

export interface NavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenMenu: () => void;
  theme?: Theme;
  onToggleTheme?: () => void;
}
