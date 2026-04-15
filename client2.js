var letter_container=document.querySelector('.footer-container-main span');
var letter_main_container=document.querySelector('.footer-container-main');
var hide_contianer=document.querySelector('#footer-container_hide');
var arrow_button=document.querySelector('#footer-container_hide i:nth-child(1)');
var button=document.querySelector


letter_container.addEventListener('click',function(){
    letter_main_container.style.display='none';
    hide_contianer.style.display='block';
})


arrow_button.addEventListener('click',function(){
    letter_main_container.style.display='flex';
    hide_contianer.style.display='none';
}
)

const chat = document.getElementById('chat');
let oldValue = '';
let boldvalue='';
chat.addEventListener('input',()=>{
    console.log(chat.textContent);

    chat.dataset.placeholder='';
    if (chat.textContent.trim() === '') {
    chat.dataset.placeholder = 'Say Something...';
    }
    newvalue=chat.textContent;
    console.log(oldValue);
    console.log(newvalue);
    oldValue=newvalue;
    chat.addEventListener('keydown',()=>{
        chat.dataset.placeholder = '';
        
    })


})