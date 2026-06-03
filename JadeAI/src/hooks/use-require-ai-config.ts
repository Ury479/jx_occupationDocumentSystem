'use client';

import { useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { useSettingsStore } from '@/stores/settings-store';
import { useUIStore } from '@/stores/ui-store';

export function useRequireAIConfig() {
  const t = useTranslations('ai');

  return useCallback(() => {
    if (useSettingsStore.getState().aiApiKey.trim()) return true;

    const { openModal, setSettingsTab } = useUIStore.getState();
    const openAISettings = () => {
      setSettingsTab('ai');
      openModal('settings');
    };

    openAISettings();
    toast.error(t('apiKeyMissing'), {
      description: t('apiKeyMissingHint'),
      action: {
        label: t('goToSettings'),
        onClick: openAISettings,
      },
    });

    return false;
  }, [t]);
}
