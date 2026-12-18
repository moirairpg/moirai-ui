import { useTranslation } from 'react-i18next';
import { StatusBadge } from './StatusBadge';

export function InactiveBadge() {
  const { t } = useTranslation('common');

  return <StatusBadge label={t('inactive')} />;
}
