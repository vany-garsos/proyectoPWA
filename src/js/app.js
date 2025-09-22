let main;
let modalPost;
let btnShowPost;
let btnCancelPost;
let addPost;

// Funciones
//cuando se cargue todo el DOM
window.addEventListener("load", () => {
  main = document.querySelector("#main");
  modalPost = document.getElementById('modal-post-section');
  addPost = document.getElementById('btn-upload-post');
  btnShowPost = document.getElementById('btn-post-submit');
  btnCancelPost = document.getElementById('btn-post-cancel');
  
  addPost.addEventListener('click', ShowPostModal);
  btnCancelPost.addEventListener('click', hidePostModal);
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
