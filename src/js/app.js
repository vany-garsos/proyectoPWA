let main;
let modalPost;
let btnShowPost;
let btnCancelPost;
let addPost;
let installPrompt = null;
let installButton = document.getElementById('banner-install');


// Funciones
//cuando se cargue todo el DOM
window.addEventListener("load", async() => {
  main = document.querySelector("#main");
  modalPost = document.getElementById('modal-post-section');
  addPost = document.getElementById('btn-upload-post');
  btnShowPost = document.getElementById('btn-post-submit');
  btnCancelPost = document.getElementById('btn-post-cancel');
  
  addPost.addEventListener('click', ShowPostModal);
  btnCancelPost.addEventListener('click', hidePostModal);

  if('serviceWorker' in navigator){
    const response = await navigator.serviceWorker.register('sw.js');
    if(response){
        console.log("Service worker registrado");
    }
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.removeAttribute("hidden");
});

const ShowPostModal = () => {
    main.style.display = 'none';
    modalPost.style.display = 'block';

    setTimeout(()=>{
        modalPost.style.transform = 'translateY(0)';1
    }, 1);
}

const hidePostModal = () =>{
    main.style.display = 'block';
    modalPost.style.display = 'none';
    modalPost.style.transform = 'translateY(100vh)';
}

installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    return;
  }
  const result = await installPrompt.prompt();
  installPrompt = null;
  installButton.setAttribute("hidden", "");
});