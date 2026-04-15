var popup = document.querySelector('.popupbutton');
var trigger = document.querySelector('.butt');
var onclick_ = false;
var input_container=document.querySelector('.hiding');
var keyboard_container=document.querySelector('#bottom_container_top>h5');
var bot=document.querySelector('#bottom_container_hiding');
var button4_=document.getElementById('button4_');
var arrow_button=document.querySelector('#bottom_container_hiding i');
var blog_content_text=document.querySelector('.blog_content');
var ul_=document.querySelector('.fa-list-ol');
var ul_ol=document.querySelector('.fa-list-ul');
var image_inputbox=document.querySelector('.fa-image');
// var blog_co=document.querySelector('.blog_content');
var remaining_button = document.querySelectorAll('#bottom_container_hiding i');

var addquestion=document.querySelector('#medium_container h5:nth-child(1)');
var createpost=document.querySelector('#medium_container h5:nth-child(2)');
var addquestioncontainer=document.querySelector('.main_container_input #question');
var createpostcontainer=document.querySelector('.main_container_input .postcontainer');
var cancelbutton=document.querySelector("#button4_ span");
var login_page=document.querySelector('.header-img-con');
var login_container_setting=document.querySelector('#login-container-setting');

var _main=document.getElementById('main');
var input=document.querySelector('.inputcontainer');

var cancel=document.querySelector('.fa-times');


document.querySelectorAll('#pop-main').forEach(popup => {
  const items = popup.querySelectorAll('.popupitems p');

  popup.addEventListener('mouseenter', () => {
    items.forEach(i => i.style.display = 'block');
  });

  popup.addEventListener('mouseleave', () => {
    items.forEach(i => i.style.display = 'none');
  });
});




var login_=false

login_page.addEventListener('click',()=>{

    if(!login_){

        login_container_setting.style.display='block';
        popup.style.display='none';
        login_=true;
    }else{
        login_container_setting.style.display='none';
        login_=false;
    }

    
})


addquestion.addEventListener('click',()=>{
    addquestion.style.borderBottom = '3px solid black';
    addquestion.style.borderColor='rgb(64,117,255)';
    addquestion.style.borderRadius='5px';
    createpost.style.borderBottom = 'none';
    addquestioncontainer.style.display='block';
    createpostcontainer.style.display='none';

})

createpost.addEventListener('click',()=>{
    createpost.style.borderBottom = '3px solid black';
    createpost.style.borderColor='rgb(64,117,255)';
    createpost.style.borderRadius='5px';
    addquestion.style.borderBottom = 'none';
    createpostcontainer.style.display='block';
    addquestioncontainer.style.display='none';
    
}
)




popup.addEventListener('click',()=>{
    document.body.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    _main.style.opacity = '0.05';
    input.style.display='block';

})

cancel.addEventListener('click',()=>{
    document.body.style.backgroundColor = 'white';
    _main.style.opacity = '1';
    input.style.display='none';
})
cancelbutton.addEventListener('click',()=>{
    document.body.style.backgroundColor = 'white';
    _main.style.opacity = '1';
    input.style.display='none';
})

remaining_button.forEach((button, index) => {
    if (index === 0) return;   // skip first

    button.addEventListener('click', () => {
        if(button.style.border){
            button.style.border='none';
            
            
        }else{
            button.style.border='1px solid rgb(223,224,225)';
        }
    });
});

trigger.addEventListener('click', function () {
    console.log('adding');
    if (!onclick_) {
        popup.style.display = 'flex';
        login_container_setting.style.display='none';

        

        console.log('true');
        onclick_ = true;
        console.log(onclick_);
    } else {
        popup.style.display = 'none';
        console.log('false');
        onclick_ = false;
        console.log(onclick_);
    }
    // popup.style.display = 'flex';
});



function create_(element,className){

    const button = document.createElement(element);
    button.className =className;
    const new_element=document.createElement('div');
    new_element.className='button_container';
    new_element.appendChild(button);
    return new_element;
}









keyboard_container.addEventListener('click',()=>{
    input_container.style.display='none';
    bot.style.display='flex';

});

arrow_button.addEventListener('click',()=>{
    input_container.style.display='flex';
    bot.style.display='none';
})


function changingtext(value){
   if(value=='bold'){
    if (blog_content_text.style.fontWeight!='bold'){
        blog_content_text.style.fontWeight='bold';
    }else{
        blog_content_text.style.fontWeight='normal';
    };

   }else if(value=='italic'){
     if (blog_content_text.style.fontStyle!='italic'){
        blog_content_text.style.fontStyle='italic';
    }else{
        blog_content_text.style.fontStyle='normal';
    }
   }else if (value=='@'){ 
   blog_content_text.textContent += '@';
   }
   
}
let number=1;
let ul_2=false;
let ul_ol_2=false;
ul_.addEventListener('click',()=>{
    if(!ul_2){
        blog_content_text.textContent+="\n"+String(number)+".";
        number+=1;
        ul_ol_2=false;
        ul_2=true;
    }else{
        ul_2=false;
        number=1
    }

})

blog_content_text.addEventListener('keydown', (e) => {
    if(ul_2){
        if (e.key === 'Enter') {
        e.preventDefault();
        blog_content_text.textContent += "\n" + number + ". ";
        number++;
        console.log(blog_content_text.textContent);
        enter_ul_ol_2=false;
        ul_2=true;
    }

    }
    if(ul_ol_2){
        if (e.key === 'Enter') {
        e.preventDefault();
        // blog_content_text.textContent += "\n\u2022 ";
        blog_content_text.innerHTML += "<p contenteditable='True'>•</p>";
        console.log(blog_content_text.textContent);
        enter_ul_2=false;
        ul_ol_2=true;
        }
    }
    if(blog_content_text.textContent===''){
        if (e.key=='Backspace'){
            if (document.querySelector('.image_blog')){
                document.querySelector('.image_blog').remove();
                blog_content_text.value='';
                blog_content_text.placeholder='what do you want to share?'
            }else{
                blog_content_text.value='';
            }
        }

    }
    
    
});

ul_ol.addEventListener('click',()=>{

    if(!ul_ol_2){
        blog_content_text.innerHTML += "<p contenteditable='True'>•</p>";
        ul_ol_2=true;
        ul_2=false;

    }else{
        ul_ol_2=false;

    }
    

})

// blog_content_text.addEventListener('input',()=>{
//     blog_content_text.
// })



image_inputbox.addEventListener('click', () => {

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';

  input.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;

    const img = document.createElement('img');
    img.src = URL.createObjectURL(file);
    img.className = 'image_blog';
    img.style.Width = '50px';
    img.style.maxWidth='95%';

    blog_content_text.appendChild(img);
  });

  input.click();
});

// blog_content_text.addEventListener('input',()=>{

//     blog_content_text.addEventListener('keydown', (e) => {
//     if (e.key === 'Enter') {
//         e.preventDefault(); // stop default new line

//         const text = blog_content_text.textContent.trim();
//         if (text === '') return;

//         blog_content_text.innerHTML = `<p>${text}</p>`;
//     }
// }); 
// })