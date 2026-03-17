import { merge_sort } from './merge_sort';

describe('merge_sort function', () => {
  test('three sorted arrays', () => {
    const c1 = [1, 4, 7];
    const c2 = [8, 5, 2];
    const c3 = [3, 6, 9];
    
    const result = merge_sort(c1, c2, c3);
    expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('empty arrays', () => {
    expect(merge_sort([1], [], [2])).toEqual([1, 2]);
  });
});