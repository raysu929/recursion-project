// Iterative function.
function fibs(n) {
  if (n === 0) return [];
  if (n === 1) return [0];
  const array = [0, 1];

  for (let i = 2; i < n; i++) {
    array.push(array[i - 1] + array[i - 2]);
  }
  return array;
}

//console.log(fibs(5));

// same function as above, but recursive.
function fibsRec(n){
   // console.log("This was printed recursively");
if (n === 0) return [];
  if (n === 1) return [0];
    if (n === 2) return [0, 1];

 const prev = fibsRec(n - 1);
 const next = prev[prev.length - 1] + prev[prev.length - 2];
 return [...prev, next];
}

//console.log(fibsRec(8));
