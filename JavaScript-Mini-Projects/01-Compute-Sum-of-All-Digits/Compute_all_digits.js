function sumOfDigits() {
    var len,i,sum=0,tmp,txt,res;
    txt=document.getElementById("inptxt").value;
    len=txt.length;
    for (i=0;i<len;i++) {
        if(txt.charAt(i)>='0' && txt.charAt(i)<='9')  {
            tmp=Number(txt.charAt(i));
            sum+=tmp;
        }
    }
    res = document.getElementById("outtxt");
    res.value=sum;
}

// var str = 'a1b2c3d4e5fghj';
// console.log(str.length);