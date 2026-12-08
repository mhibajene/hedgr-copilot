import { RATE_HOME_DISCLOSURE, RATE_PROVIDER_CREDIT } from '../../../lib/copy/reference-rate-copy';

export function RateProviderLink() {
  return <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer">{RATE_PROVIDER_CREDIT}</a>;
}

export function RateAttribution() {
  return <p>{RATE_HOME_DISCLOSURE}{' '}<RateProviderLink />.</p>;
}
