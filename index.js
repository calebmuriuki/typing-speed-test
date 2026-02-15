document.addEventListener("DOMContentLoaded",(event)=>{
    document.addEventListener("contextmenu",(event)=>{ event.preventDefault() })
    const form = document.querySelector("form");
    console.log(form)
    event.preventDefault();
    console.log(game);
    game.height = 200
    game.width = 200;

    const ctx = game.getContext("2d");
    console.log(ctx);
    function clear(){
        ctx.fillStyle = "#111111";
        ctx.fillRect(0,0, game.width, game.height)

    }
    clear();
    // document.onkeydown=(event)=>{
    //     const char = event.key.valueOf();
    //     console.log(char);

    // }
    const typed = JSON.stringify(document.getElementById("text").value());
    
    console.log(typed);

})
