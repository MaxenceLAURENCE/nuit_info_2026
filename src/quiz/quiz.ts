import { renderTitle, type Page } from '../dom';
import { t } from '../i18n/i18n';

export const renderQuiz: Page = (container) =>
  renderTitle(container, t({ fr: 'Pause en famille', en: 'Family Break' }));
