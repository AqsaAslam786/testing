

const usercomponents = () => {
    const fullname="Aqsa Aslam";
    const age=26;
    const x=20;
    const y=40;
    // function city(){
    //     alert("Lahore");
    // }
    // const lastname="Hadia Aslam";
    function calc(a:string,b:string,op:string){
        if(op == "+"){
            return a+b;
        }else if (op == "-"){
            return a-b;
        }else if (op == "/"){
            return a/b;
        }else {
            a*b;
        }
    }
  return (
    <div>
     <h1>{fullname}</h1>
     <p>{age}</p>
     <p>{x+y}</p>
     <p>{calc (80,10, "/")}</p>
     {/* <h1>{lastname?lastname: "Namw is not valid"}</h1> */}
     {/* {city()} */}
    </div>
  )
}

export default usercomponents
