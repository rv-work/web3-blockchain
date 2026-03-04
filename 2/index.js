function asciiToBytes(ascii){
  const arr = [];
  for(let i = 0; i<ascii.length; i++){
    const char = ascii[i];
    arr.push(char.charCodeAt(0));
  }

  return new Uint8Array(arr);
}

const ascii = "Vishnu"
const bytes = asciiToBytes(ascii);
console.log(bytes);