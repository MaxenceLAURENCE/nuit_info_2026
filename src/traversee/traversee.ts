import { renderTitle, type Page } from '../dom';
import { t } from '../i18n/i18n';

export const renderTraversee: Page = (container) =>
  renderTitle(container, t({ fr: 'Traversée sous la Manche', en: 'Channel Crossing' }));
