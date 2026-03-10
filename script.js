const Qrbox = document.getElementById('imgbox');
const imagesrc = document.getElementById('qrImg');
const input = document.getElementById('input');


function generate(){
    if(input.value.length > 0 ){
    imagesrc.src ='http://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(input.value);
    Qrbox.classList.add('showimg');
    }
    else{
        input.classList.add('error');
        setTimeout(()=>{
 input.classList.remove('error') 
        },1000)
    }

}