let arr = [2, 4, 9, 10, 45, 67, 8, 90]
let arrJuft = []
let arrToq = []
for (let i = 1; i <= arr.length; i++){
    if (arr[i] % 2 === 0){
        arrJuft.push(arr[i])
    }
    else(
        arrToq.push(arr[i])
    )
}
console.log(arrJuft)
console.log(arrToq)