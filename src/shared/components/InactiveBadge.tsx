import { useTranslation } from 'react-i18next';

export function InactiveBadge() {
  const { t } = useTranslation('common');

  return (
    <span className="inline-flex w-fit items-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
      {t('inactive')}
    </span>
  );
}
