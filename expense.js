let transactions=[];

function updateUl(){
  let list =document.getElementById("list");
  list.innerHTML="";

  let income =0;
  let expense=0;

  for(let i=0; i<transactions.length; i++){
    let t=transactions[i];
    if(t.amount>0){
      income=income+t.amount;
    }else{
      expense=expense+t.amount;
    }
    let li=document.createElement("li");
    li.innerHTML=t.text+"(₹"+t.amount+")";
    let btn= document.createElement("button");
    btn.innerText="X";
    btn.style.marginLeft="10px";

    btn.onclick=function(){
      deleteTransaction(i);
    };
    li.appendChild(btn);
    list.appendChild(li);
  }
  document.getElementById("income").innerText="₹"+income;
  document.getElementById("expense").innerText="₹"+Math.abs(expense);
  document.getElementById("balance").innerText="₹"+(income+expense);
  
}
  function addTransaction(){
    console.log("hello")
    let text=document.getElementById("text").value;
    let amount=Number(document.getElementById("amount").value);
    if(text===""||amount===0){
      alert("please enter valid data");
      return;
    }
    let obj ={
      text:text,
      amount:amount
    };
    transactions.push(obj);
    updateUl();
    document.getElementById("text").value="";
    document.getElementById("amount").value="";
  }
  function deleteTransaction(index){
    transactions.splice(index,1);
    updateUl();
  }
  updateUl();


