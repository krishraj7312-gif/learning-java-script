function mote(arr){

    let max = arr[0];
    for(i=0;i<5;i++){
    
    if(arr[0]<arr[i]){
        max = arr[i];
    }
    

    }
    return max;
}
let arr=[1,4,5,7,8];
result = mote(arr);
console.log(result);