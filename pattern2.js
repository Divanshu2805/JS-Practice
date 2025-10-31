let n=10
for(i=0;i<n;i++)
{
var a=""
for(j=0;j<n;j++)
{
if(i===0||i===n-1||j===0||j===n-1||i===j||i+j===n-1)
{
    a+="*"
}
else{
    a+=" "
}
}
console.log(a)
}