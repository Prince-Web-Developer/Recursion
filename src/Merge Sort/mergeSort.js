function mergeSort(array) {
    const arrayLength = array.length
    if (arrayLength <= 1) return array


    const leftHalf = Math.trunc(arrayLength / 2)

    const sortedLeftHalf = mergeSort(array.slice(0, leftHalf))
    const sortedRightHalf = mergeSort(array.slice(leftHalf, arrayLength))

    const sortedLeftHalfLength = sortedLeftHalf.length
    const sortedRightHalfLength = sortedRightHalf.length
    
    const mergedArray = []
    let sortedLeftHalfIndex = 0
    let sortedRightHalfIndex = 0



    while (true) {
        if (sortedLeftHalfIndex >= sortedLeftHalfLength) {
            mergedArray.push(...sortedRightHalf.splice(sortedRightHalfIndex))
            break;
        } 
        else if (sortedRightHalfIndex >= sortedRightHalfLength) {
            mergedArray.push(...sortedLeftHalf.splice(sortedLeftHalfIndex))
            break;
        }
        const leftHalfElement = sortedLeftHalf[sortedLeftHalfIndex]
        const rightHalfElement = sortedRightHalf[sortedRightHalfIndex]
        if (leftHalfElement < rightHalfElement) {
            mergedArray.push(leftHalfElement)
            sortedLeftHalfIndex++
        }
        else if (rightHalfElement < leftHalfElement) {
            mergedArray.push(rightHalfElement)
            sortedRightHalfIndex++
        }
        else {
            mergedArray.push(leftHalfElement, rightHalfElement)
            sortedLeftHalfIndex++
            sortedRightHalfIndex++
        }
    }

    return mergedArray
}


export {mergeSort}