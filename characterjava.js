function Characterinfo(){
    //this is my function
let txtname = document.getElementById("txtname")
//get the name
let txtweapon = document.getElementById("txtweapon")
//get the weapon
let txtrole = document.getElementById("txtrole")
//get the role
let txtweight = document.getElementById("txtweight")
//get the weight
let divoutput = document.getElementById("divoutput")
//get the div output
let divcharacterinfo = document.getElementById("divcharacterinfo")
//get the div character info

divcharacterinfo.innerHTML = "Name: "+ txtname.value + "<BR> Weapon Name: " + txtweapon.value + "<BR> Role for Character: " + txtrole.value
 + "<BR> Weight of Character: "+  txtweight.value;
 //combines all the vaules

divoutput.style.display = "block";
//changes the style back to block so the variables are visable

txtname.value = "";
txtweapon.value = "";
txtrole.value = "";
txtweight.value = "";
//set the textboxes to blank

    return false;
    //doenst let form submit
}
