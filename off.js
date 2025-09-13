// let web = document.querySelector("h1");
// let jnp = document.getElementById("names");
// let inp = document.getElementById("no");
// let btn = document.getElementById("bt");


// btn.addEventListener("click", () => {
//     let vl = inp.value;
//     let pl = jnp.value;
//     let b = 18 - vl;
//     if (vl >= 18) {
//         web.innerText = "congratulations " + pl + ", you are now eligible for vote";
//     }
//     else {
//         web.innerText = "sorry " + pl + ", try again after " + b + " year leter";
//     }
// });


let links = document.getElementById("lnk");
let btn = document.getElementById("bt");
let btnr = document.getElementById("btr");
let inp = document.getElementById("ins");
let res = document.getElementById("result")

let allbtn = btn.addEventListener("click", () => {
    let inp_v = inp.value;
    if (inp_v === "") {
        alert("enter username");
    }
    else if (inp_v === "xxx" || inp_v === "xx" || inp_v === "x") {
        alert(`${inp_v} site cannot be promoted!`);
    }
    let insta = "https://www.instagram.com";
    let final_insta = `${insta}/${inp_v}/`;
    links.href = final_insta;
    links.target = "_blank"
    let insta_nam = inp_v.replace(/[^a-zA-Z]/g, "");
    links.textContent = inp_v;
    let new_text = `hellow ${insta_nam} your instagram I'D here 👉 ${links.outerHTML}`
    res.innerHTML = new_text;
        res.style.border = "1px solid white";
    res.style.borderRadius = "10px";
    res.style.color = "white";
    res.style.marginTop = "3vh";
    res.style.padding = "1vh";
    res.style.maxWidth = "40vh";
    res.style.wordWrap = "break-word";
    res.style.background = "linear-gradient(135deg, #ff512f, #dd2476)";
})
// border: 1px solid white;
// border-radius: 10px;
// color: white;
// margin-top: 3vh;
// padding: 1vh;
// max-width: 40vh;
// word-wrap: break-word;
// background: linear-gradient(135deg, #ff512f, #dd2476);



btnr.addEventListener("click", () => {
    inp.value = "";
    res.innerHTML = "";
    links.removeAttribute("href");
        res.style.border = "none";
    res.style.padding = "0";

})
