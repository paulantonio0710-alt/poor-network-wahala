function reverseInteger(number){
    let reverse = 0;
    if(number < 0){
        number *= -1;
        for(; number > 0;){
            let digits = number % 10;
            reverse = reverse * 10 + digits;
            number = Math.floor(number / 10);
        }
        return reverse * -1;
    }
    else{
        for(; number > 0;){
            let digits = number % 10;
            reverse = reverse * 10 + digits;
            number = Math.floor(number / 10);
        }
        return reverse;
    }
    
}
console.log(reverseInteger(0));
