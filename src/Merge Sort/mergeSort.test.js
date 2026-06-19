import { mergeSort } from "./mergeSort";



describe("merge sort", () => {
    test("returns empty array when empty array is provided", () => {
        expect(mergeSort([])).toEqual([])
    })
    test("works with single element array", () => {
        expect(mergeSort([7])).toEqual([7])
    })
    test("works with even length array", () => {
        expect(mergeSort([105,79,110,100])).toEqual([79,100,105,110])
    })
    test("works with odd length array", () => {
        expect(mergeSort([33, 1, 5])).toEqual([1,5,33])
    })
    test("works with sorted array", () => {
        expect(mergeSort([1,2,3,4,5])).toEqual([1,2,3,4,5])
    })
    test("works with array where two or more numbers are equal", () => {
        expect(mergeSort([1, 1, 4, 3])).toEqual([1, 1, 3, 4])
        expect(mergeSort([100,200,10,100,100,500])).toEqual([10,100,100,100,200,500])
    })
})