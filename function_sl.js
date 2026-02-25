function SeL(arr){
    if(arr.length<2) return -1;
    let FL=arr[1];
    let SL=arr[0];
    for(i=1;i<arr.length;i++){
        if(arr[i]>FL){
            SL=FL;
            
            FL=arr[i];

        }
        else if(arr[i]>SL && arr[i]!=FL){
            SL = arr[i];
        }
    }
    return SL;
}
let arr=[9,14,50,50,1,2,5];
result = SeL(arr);
console.log(result);