
  
 document.getElementById('main-button').addEventListener('click', function() {
    const contactForm = document.getElementById('scroll');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.getElementById("nav-btn").addEventListener("click",function(){
    const contactform1=document.getElementById('scroll');
    if(contactform1){
        contactform1.scrollIntoView({behavior:"smooth"});
    }

  });

 document.addEventListener('DOMContentLoaded', () => {
  const links = [
    { id: 'aboutlink', targetId: 'aboutSection' },
    { id: 'destationlink', targetId: 'destinationSection' },
    { id: 'packageLink', targetId: 'packageSection' }
  ];

  links.forEach(({ id, targetId }) => {
    const link = document.getElementById(id);
    const target = document.getElementById(targetId);
    if (link && target) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });
});




