function fibs(n) {
    if (!Number.isInteger(n) || n < 0) return;


    const results = [0, 1]
    
    if (n <= 2) return results.splice(0, n)
    
    for (let index = 2; index < n; index++) {
        results[index] = results[index - 1] + results[index - 2]
    }

    return results
}






export{fibs}