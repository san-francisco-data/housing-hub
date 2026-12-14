import { getRawUrl, urls } from '../src';

it('uses the canonical raw GitHub path for the housing sample data', () => {
  const baseUrl = 'https://raw.githubusercontent.com/san-francisco-data/housing-hub/main/packages/housing-sample-db';
  expect(getRawUrl('manifest.json')).toBe(`${baseUrl}/manifest.json`);
  expect(urls.shard('Eviction')).toBe(`${baseUrl}/shards/eviction.json`);
});
