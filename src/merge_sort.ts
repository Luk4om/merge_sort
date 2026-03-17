export function merge_sort(
  c1: number[],
  c2: number[],
  c3: number[]
): number[] {
  const result: number[] = [];
  
  const c2_sort = [];
  for (let i = c2.length - 1; i >= 0; i--) {
    c2_sort.push(c2[i]);
  }

  let i = 0, j = 0, k = 0;

  while (i < c1.length || j < c2_sort.length || k < c3.length) {
    const v1 = i < c1.length ? c1[i] : Infinity;
    const v2 = j < c2_sort.length ? c2_sort[j] : Infinity;
    const v3 = k < c3.length ? c3[k] : Infinity;

    if (v1 <= v2 && v1 <= v3) {
      result.push(v1);
      i++;
    } else if (v2 <= v1 && v2 <= v3) {
      result.push(v2);
      j++;
    } else {
      result.push(v3);
      k++;
    }
  }

  return result;
}