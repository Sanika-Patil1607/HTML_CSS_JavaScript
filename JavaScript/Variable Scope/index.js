console.log("start");
var a=100;
function x(){
    var b=200;
    var c=300;
    console.log(c)
    function y(){
        var d=400;
        console.log(d);
        console.log(a);
        console.log(b);

    }
    return y;
}
x()();
console.log("End");