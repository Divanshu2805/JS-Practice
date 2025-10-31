let n=30
for(i=0;i<n;i++)
{
var a=""
for(j=0;j<n;j++)
{
if(i===0||i===n-1||j===0||j===n-1||i===j)
{
    a+="o "
}

else{
    if(i<j)
    {
        a+="| "
    }
    else{
        a+="- "
    }
}
}
console.log(a)
}