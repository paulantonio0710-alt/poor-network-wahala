function countPrimes(limit){
    total = 0;
    for(let count = 2; count <= limit; count++){
        let state = true
        for(let prime = 2; prime < count; prime ++){
            if(count % prime == 0){
                 state = false
                break;
            }
        }
        if(state){
            total += 1;
        }
    }
    return total
}
console.log(countPrimes(10));
