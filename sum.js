console.log("sum module")
// modules are protected by default  their variables and the function  from leaking
// to access this function in my app.js using the requireyou have to export it from here 
export function calculateSum (a,b)
{
  const sum = a+b;
  console.log(sum);
}