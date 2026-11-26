function hammingWeight(number){
    let total = 0;
    for(; number > 0;){
        total += number % 2;
        number = Math.floor(number / 2);
    }
    return total;
}
console.log(hammingWeight(11))
