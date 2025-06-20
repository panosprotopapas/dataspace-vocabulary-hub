import { sortSemanticVersions } from './sort';

describe('sortSemanticVersions', () => {
  it('should sort null or "" first', () => {
    expect(
      [
        //
        '12.4.1',
        '',
        null,
      ].sort(sortSemanticVersions),
    ).toEqual([
      //
      '',
      null,
      '12.4.1',
    ]);
  });

  it('should sort the longest version last (if all else equal)', () => {
    expect(
      [
        //
        '12.4.1',
        '12.4',
        '1.2',
        '2.3',
        '22.3',
        '1.1',
        '1.3',
      ].sort(sortSemanticVersions),
    ).toEqual([
      //
      '1.1',
      '1.2',
      '1.3',
      '2.3',
      '12.4',
      '12.4.1',
      '22.3',
    ]);
  });
});
