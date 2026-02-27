function areAnagrams(str1,str2){

    const soertedstring1= str1.split("").sort().join("");
    const soertedstring2= str2.split("").sort().join("");

    return soertedstring1 === soertedstring2;
}

console.log(areAnagrams("listen", "slient")); 