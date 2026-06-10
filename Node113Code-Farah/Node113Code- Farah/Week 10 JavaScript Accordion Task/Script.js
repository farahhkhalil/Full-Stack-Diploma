"use strict"
let expandCollapse = document.getElementById("Expand-Collapse");
let courseLevel,moreSections,descriptionDiv,showMorelessBtn;
moreSections = document.getElementById("More_Sections");
descriptionDiv = document.getElementById("Description_Div");
showMorelessBtn = document.getElementById("Show-More-Less-Button");

function generateText(len) { 
    let length = len; 
    const characters = '     abcdefghijklmnopqrstuvwxyz    '; 
    let result = ' '; 
    const charactersLength = characters.length; 
    for(let i = 0; i < length; i++) { 
        result +=  characters.charAt(Math.floor(Math.random() * charactersLength)); 
    }
    return result;
}
function generateNums(max , min){
    let Num = 0;
    Num = Math.floor(Math.random() * (max - min + 1) + min);
    return Num;
}
descriptionDiv.classList.toggle("Gradient");
descriptionDiv.classList.toggle("Overflow");
showMorelessBtn.innerHTML = "Show More";
showMorelessBtn.classList.add("accordion-modified");

showMorelessBtn.addEventListener("click",function(){
    showMorelessBtn.classList.toggle("active");
    if(showMorelessBtn.innerHTML === "Show More"){
        showMorelessBtn.innerHTML = "Show Less";
    }
    else{
        showMorelessBtn.innerHTML = "Show More";
    }
        descriptionDiv.classList.toggle("Gradient");
        descriptionDiv.classList.toggle("Overflow");
});
for(let i = 101; i >= 1 ; i--){

    if(i <= 14){courseLevel = "Beginner"}
    else if(i > 14 && i < 59){courseLevel = "Intermediate"}
    else if(i >= 59 && i < 82){courseLevel = "Advanced"}
    else if (i>=82){courseLevel = "Professional"}

    let span = document.createElement("span");
    span.innerHTML = generateNums(20,1) + " Lectures " + generateNums(59,1) + " Min ";    
    span.classList.add("courseSpan");
    let content = document.createElement("span");
    content.innerHTML = generateText(85);
    content.classList.add("panel");
    let timeStamp = document.createElement("span");
    timeStamp.innerHTML = generateNums(59,1) + ":" + generateNums(59,1);
    content.appendChild(timeStamp);
    let Button = document.createElement("button");
    Button.innerHTML = "Day - " + i + " - " + courseLevel + " - " + generateText(25);
    Button.classList.add("accordion");
    
    if(i == 1){
        window.addEventListener("load",function(){
            Button.classList.toggle("active");
            Button.insertAdjacentElement("afterend",content);
            if (content.style.maxHeight) {
                    content.style.maxHeight = null;
                    content.classList.add("D-None");
                    console.log("ENterd")
                } else {
                    console.log("No[[ot")
                    content.classList.remove("D-None");
                    content.style.maxHeight = content.scrollHeight + "px";
                }
        });
    }

    if(i>100){Button.innerHTML = "Final Stretch";}
    if(i>10){Button.classList.add("D-None");}
    
    expandCollapse.insertAdjacentElement("afterend", Button);
    Button.appendChild(span);

    Button.addEventListener("click",function(){

        if(!Button.classList.contains("active") || content.classList.contains("D-None")){
            content.classList.remove("D-None");
            Button.classList.toggle("active");
        }
        else if(Button.classList.contains("active")){
            Button.classList.toggle("active");
            content.classList.add("D-None");
        }
        Button.insertAdjacentElement("afterend",content);
                
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            content.classList.add("D-None");
            Button.classList.remove("active");
            console.log("ENterd")
        } else {
            console.log("No[[ot")
            content.classList.remove("D-None");
            Button.classList.add("active");
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
    
    if((expandCollapse.innerHTML === "Expand All Sections")){
        content.classList.add("D-None");
    }
    
    expandCollapse.addEventListener("click", function() {

        if ((expandCollapse.innerHTML === "Collapse All Sections" || i % 2 == 0 ) 
        && (Button.classList.contains("active")) && (!content.classList.contains("D-None"))){
            Button.classList.toggle("active");
        }

        if(i >= 1 && ((!content.classList.contains("D-None")))){

            Button.classList.toggle("active");
            console.log("ZZ " + i)
        }

        if(expandCollapse.innerHTML === "Expand All Sections"){
            expandCollapse.innerHTML = "Collapse All Sections";
            Button.classList.toggle("active");
        }
        else if (expandCollapse.innerHTML === "Collapse All Sections"){ 
            expandCollapse.innerHTML = "Expand All Sections";                    
            Button.classList.toggle("active");
        }

        console.log(expandCollapse.innerHTML)
        if(!(content.classList.contains("D-None"))){
            if(!Button.classList.contains("D-None")){    
                content.classList.add("D-None");
                Button.insertAdjacentElement("afterend",content);
            }
            console.log(`up`)
        }
        else if (content.classList.contains("D-None")){
            if(!Button.classList.contains("D-None")){
                content.classList.add("D-None");
                Button.insertAdjacentElement("afterend",content);
            }
                content.style.maxHeight = content.scrollHeight + "px";

                console.log(`donw`)
                
                if((expandCollapse.innerHTML === "Collapse All Sections" || expandCollapse.innerHTML === "Expand All Sections")
                && (!content.classList.contains("D-None")) && (Button.classList.contains("active"))){
            
                        Button.classList.remove("active");
                        content.style.display = "none";
                }
    }
    if (content.style.maxHeight ) {
        if(!Button.classList.contains("D-None")){
                    content.classList.remove("D-None");
                    content.style.maxHeight = null;
                }

            // TRIGGERED THE EVEN NUMBERED BUTTONS IN THE EXPAND ALL
            Button.classList.add("active");
            console.log(`up 22`)
        }
        else{
            content.style.maxHeight = content.scrollHeight + "px";
            
            console.log(`donw 222`);
        }
        console.log(content);
    });

    moreSections.addEventListener("click", function(){
        Button.classList.remove("D-None");
        moreSections.classList.add("D-None");
    });
}