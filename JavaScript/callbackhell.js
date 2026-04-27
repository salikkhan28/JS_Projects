// Zomato Application

function placedOrder(Callback){
    console.log("Payment is in progress");

    setTimeout(()=>{
        console.log("Payment is recieved and order is placed");
        Callback();
    },3000)
}


function preparingOrder(Callback){
    console.log("Order is being prepared");
    setTimeout(()=>{

        console.log("Order is prepared and ready for delivery");
    },3000);
    Callback();
}
function pickupOrder(Callback){
    console.log("Order is picked up by the delivery partner");
    setTimeout(()=>{
        console.log("Order is out for delivery");
    },3000);
    Callback();
}

function deliverOrder(){
    console.log("Order has reached your location");
    setTimeout(()=>{
        console.log("Order is delivered");
    },3000);
}
placedOrder(()=>{
    preparingOrder(()=>{
        pickupOrder(()=>{
            deliverOrder();
        });
    });
});

// callback ke andar callback ko callback hell kehte hai. Callback hell se bachne ke liye hum promises ka use karte hai.Basically nesting of callbacks is called callback hell. Callback hell is a situation where we have multiple callbacks nested inside each other, making the code difficult to read and maintain. It can lead to a situation where the code becomes unmanageable and hard to debug. To avoid callback hell, we can use promises or async/await syntax which allows us to write asynchronous code in a more synchronous manner, making it easier to read and maintain. It is not only about these three blocks or small codes it is about the vast data of API which consist data inside data so it is very difficult to manage the code and understand the flow of the code. So to avoid this situation we can use promises or async/await syntax which allows us to write asynchronous code in a more synchronous manner, making it easier to read and maintain.
// ONE LINER - CALLBACKHELL DESTROYS CODE READIBIITY AND MAINTAINIBILTY. 