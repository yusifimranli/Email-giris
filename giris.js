let emailgiris = document.getElementById('email')
let passwordgiris = document.getElementById('password')
let p = document.querySelector('p')
function giriset(){
    p.innerHTML = "";

    if (!emailgiris.value.includes('@')) {
    p.innerHTML = 'Inputun tipi email deyil!';  
    return;
    }


    const girisemail = 'yusifimranli@gmail.com'
    const girispassword = '26072006'   
    if(emailgiris.value ==  girisemail && passwordgiris.value == girispassword ){
        window.location.href = "index2.htm"
    }
    else{
        p.innerHTML = 'Email ve ya Sifre sehvdir'
    }
}