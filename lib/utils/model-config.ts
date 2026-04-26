import { useSettingsStore } from '@/lib/store/settings';

/**
 * Get current model configuration from settings store (legacy, kept for backward compatibility)
 */
export function getCurrentModelConfig() {
  const { providerId, modelId, providersConfig } = useSettingsStore.getState();
  const modelString = `${providerId}:${modelId}`;

  // Get current provider's config
  const providerConfig = providersConfig[providerId];

  return {
    providerId,
    modelId,
    modelString,
    apiKey: providerConfig?.apiKey || '',
    baseUrl: providerConfig?.baseUrl || '',
    providerType: providerConfig?.type,
    requiresApiKey: providerConfig?.requiresApiKey,
    isServerConfigured: providerConfig?.isServerConfigured,
  };
}

/**
 * Get chat/Q&A model configuration from settings store
 * Used for real-time classroom Q&A - recommended to use fast, lightweight models
 */
export function getChatModelConfig() {
  const { chatModelProviderId, chatModelId, chatProvidersConfig, providersConfig } = useSettingsStore.getState();
  
  // Fallback to legacy model if chat model not set
  const providerId = chatModelProviderId || useSettingsStore.getState().providerId;
  const modelId = chatModelId || useSettingsStore.getState().modelId;
  
  const modelString = `${providerId}:${modelId}`;

  // Get current provider's config from chatProvidersConfig or fall back to providersConfig
  const providerConfig = chatProvidersConfig[providerId] || providersConfig[providerId];

  return {
    providerId,
    modelId,
    modelString,
    apiKey: providerConfig?.apiKey || '',
    baseUrl: providerConfig?.baseUrl || '',
    providerType: providerConfig?.type,
    requiresApiKey: providerConfig?.requiresApiKey,
    isServerConfigured: providerConfig?.isServerConfigured,
  };
}

/**
 * Get generation model configuration from settings store
 * Used for PPT/content generation - recommended to use more comprehensive models
 */
export function getGenerationModelConfig() {
  const { generationModelProviderId, generationModelId, generationProvidersConfig, providersConfig } = useSettingsStore.getState();
  
  // Fallback to legacy model if generation model not set
  const providerId = generationModelProviderId || useSettingsStore.getState().providerId;
  const modelId = generationModelId || useSettingsStore.getState().modelId;
  
  const modelString = `${providerId}:${modelId}`;

  // Get current provider's config from generationProvidersConfig or fall back to providersConfig
  const providerConfig = generationProvidersConfig[providerId] || providersConfig[providerId];

  return {
    providerId,
    modelId,
    modelString,
    apiKey: providerConfig?.apiKey || '',
    baseUrl: providerConfig?.baseUrl || '',
    providerType: providerConfig?.type,
    requiresApiKey: providerConfig?.requiresApiKey,
    isServerConfigured: providerConfig?.isServerConfigured,
  };
}
