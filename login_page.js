var description_p=document.querySelector('#description p');
var description_popup=document.querySelector('#desciption-popupbutton');

var description_invesc=document.querySelector('#invescible');

var description=false

var socail_share=document.querySelector('#sharebutton')
var socail_share_popup=document.querySelector('#sharepoint-popup')
var socail_share_flag=false

var educredentails = document.querySelector('[name="editcredentials_details"]');

var credential_box =document.querySelector('#credential-main');

var education_credentials=document.querySelector('#education-credentials');

var credential_box_=false;
var education_credentials_box=false;

/* employmentcrendentials button
*/

function credentail_off(){
    if(credential_box_){
        credential_box.style.display='none';
        credential_box_=false;

    }
    else{
        credential_box_=true;
        credential_box.style.display='block';
    }
    
}
/* employmentcrendentials button
*/

/*educationcredentails button*/

function educationcredentail(){
    if(!education_credentials_box){
        education_credentials.style.display='none';
        education_credentials_box=false;

    }else{
        education_credentials.style.display='block';
        education_credentials_box=true;

    }

}


/*educationcredentails button*/





/*
description popup button
*/

description_p.addEventListener('click',()=>{
    if(!description){
        description_popup.style.display='block';
        description=true;
        
    }else{
        description_popup.style.display='none';
        description=false;
    }
});
description_invesc.addEventListener('click',()=>{
    description_popup.style.display='none';
    description=false;
});

/*
 share button popup
*/

socail_share.addEventListener('click',()=>{
    if(!socail_share_flag){
        socail_share_popup.style.display='block';
        socail_share_flag=true;
    }else{
        socail_share_popup.style.display='none';
        socail_share_flag=false;
    }
}
);