import { WeddingData } from './types';

/**
 * Runtime validation for the canonical wedding-data contract.
 * Design configs may provide presentation tokens, but wedding content is loaded
 * from one shared record and validated before any template renders it.
 */
export function validateWeddingData(value: unknown): WeddingData {
  if (!value || typeof value !== 'object') throw new Error('Wedding data must be an object.');
  const data = value as Partial<WeddingData>;
  const localized = (item: unknown): boolean => !!item && typeof item === 'object'
    && ['en', 'ja', 'my'].every((key) => typeof (item as Record<string, unknown>)[key] === 'string');

  if (!localized(data.groomName) || !localized(data.brideName)) throw new Error('Localized couple names are required.');
  if (typeof data.date !== 'string' || Number.isNaN(Date.parse(data.date))) throw new Error('A valid wedding date is required.');
  if (!data.location || !localized(data.location.name) || !localized(data.location.address) || typeof data.location.mapUrl !== 'string') {
    throw new Error('Localized venue information is required.');
  }
  if (!localized(data.message)) throw new Error('A localized invitation message is required.');
  if (!Array.isArray(data.schedule) || !Array.isArray(data.faq) || !Array.isArray(data.gallery)) {
    throw new Error('Schedule, FAQ and gallery must be arrays.');
  }
  if (!data.images || typeof data.images.hero !== 'string' || typeof data.images.groom !== 'string' || typeof data.images.bride !== 'string') {
    throw new Error('Hero, groom and bride image paths are required.');
  }
  return value as WeddingData;
}
