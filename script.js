console.log('script.js is running');

document.addEventListener('DOMContentLoaded', () => {
// SIDENAV
const togglerEl = document.getElementById("toggler");

// SIDENAV
const sidenavOverlayEl = document.getElementById('sidenav-overlay');
const sidenavEl = document.getElementById('sidenav');
const contactBtnWrapperEl = document.getElementById('contact-button-wrapper');



togglerEl.addEventListener('click', (e) => {
  togglerEl.classList.toggle('open');
  sidenavOverlayEl.classList.toggle('open');
  sidenavEl.classList.toggle('open');
  contactBtnWrapperEl.classList.toggle('hidden');
  // document.body.style.overflow = "hidden";
})

// const F``
const sidenavItemWrapperEls = document.querySelectorAll('.item-wrapper');

sidenavItemWrapperEls.forEach(item => {
  item.addEventListener('click', () => {
    togglerEl.classList.remove('open');
    sidenavOverlayEl.classList.remove('open');
    sidenavEl.classList.remove('open');
    contactBtnWrapperEl.classList.toggle('hidden');
  })
})



// PRICING SECTION
const pricingSectionEl = document.getElementById('pricing');
const pricingWrapperEl = document.getElementById('pricing-wrapper');
const pricingInnerWrapperEl = document.getElementById('pricing-inner-wrapper');

const pricingItemEls = document.querySelectorAll('.pricing-item');

let pricingItemCurrent = 0;

const pricingSlideBtnBack = document.getElementById('pricing-slide-button-back');
const pricingSlideBtnForward = document.getElementById('pricing-slide-button-forward');


const setPricingColor = () => {
  console.log(pricingItemCurrent);
  // 
  switch(pricingItemCurrent) {
    case 0 : {
      pricingSectionEl.classList = "pricing basic";
      break;
    }

    case 1 : {
      pricingSectionEl.classList = "pricing pro";
      break;
    }

    case 2 : {
      pricingSectionEl.classList = "pricing premium";
      break;
    }
  }
}

pricingSlideBtnForward.addEventListener('click', () => {
  if(pricingItemCurrent < pricingItemEls.length - 1) {
    pricingItemCurrent++;

    pricingInnerWrapperEl.style.transform = `translateX(-${pricingItemCurrent * 100}%)`;

  }

  setPricingColor();

});

pricingSlideBtnBack.addEventListener('click', () => {
  if(pricingItemCurrent > 0) {
    pricingItemCurrent--;

    pricingInnerWrapperEl.style.transform = `translateX(-${pricingItemCurrent * 100}%)`;    
  }

  setPricingColor();
})


// CONTACT MENU

const contactBtn = document.getElementById("contact-button");
const footerEl = document.getElementById('footer');
const contactMenuEl = document.getElementById('contact-menu');


const contactInputEls = document.querySelectorAll('.contact-input');

const contactHeaderBtn = document.getElementById('contact-header-button');

let isContactPage = false;


contactBtn.addEventListener('click', () => {
  contactBtn.classList.remove('show');
  contactMenuEl.classList.add('open');
  document.body.style.overflow = "hidden";
})


contactInputEls.forEach(input => {
  input.addEventListener('focus', (e) => {
    e.target.parentElement.classList.add('focused');
  });

  input.addEventListener('focusout', (e) => {
    e.target.parentElement.classList.remove('focused');
  } )
})

contactHeaderBtn.addEventListener('click', () => {
  contactMenuEl.classList.remove('open');
  contactBtn.classList.add('show');
  document.body.style.overflow = "auto";

  
})

// window.addEventListener('scroll', () => {
//   let scrolledTo = window.scrollY + window.innerHeight;
//   let threshold = 80;
//   let isReachedBottom = document.body.scrollHeight - threshold <= scrolledTo;



//   if(isReachedBottom) {
//    footerEl.classList.add('open');
//   } else {
//     footerEl.classList.remove('open');
//   } 
// })


// SKILLS SECTION
// const skillSectionEls = document.querySelectorAll('.skill');
// const skillPanelEls = document.querySelectorAll('.skill-panel');
// const skillPanelWrapperEl = document.querySelector('.skill-panel-wrapper');
// const skillPanelCloseBtn = document.getElementById('skill-panel-close');
// const skillSectionEl = document.getElementById('skills');
// const skillOuterWrapperEls = document.querySelectorAll('.skill-outer-wrapper');


// let observer = new IntersectionObserver((entries => {
//   entries.forEach((entry) => {
//     if(entry.isIntersecting) {
//      setTimeout(() => {
//       entry.target.querySelector('.skill').classList.add('show');
//      })
     
//     } 
//   })
// }), {
//   threshold: 0.8
// });

// skillOuterWrapperEls.forEach(skill => {
//   observer.observe(skill);
// })







// let transitionFlag = false;

// let currentSkill;

// skillSectionEls.forEach(skillEl => {
//   skillEl.addEventListener('click', (e) => {
//     transitionFlag = true;

//     console.log(skillEl);

//     const activeSkillEl = document.querySelector('.skill.active');

//     if(activeSkillEl) {
//       activeSkillEl.classList.remove('active');
//     }
    
    
//     e.target.closest('.skill').classList.add('active');
    
//     currentSkill = e.target.closest('.skill').id;
  
//     let seconds = 0;

//     for(let i = 0; i < skillSectionEls.length; i++) {
//       setTimeout(() => {
//         if(i < skillSectionEls.length - 2) { 
//           skillSectionEls[i].classList.add('colored');
//         } else {
//           skillSectionEls[i].classList.add('colored');

//           skillSectionEls[i].addEventListener('transitionend', () => {
//             if(transitionFlag){
//               console.log(transitionFlag);
//               skillSectionEls.forEach((skill) => {
//                 skill.classList.add('hidden');
//               });

//               skillPanelWrapperEl.classList.add('show');


//               skillPanelEls.forEach(skillPanel => {
//                 if(skillPanel.dataset.panel === currentSkill) {
//                   skillPanel.classList.add('active');

//                   const skillPanelTitleEl = skillPanel.querySelector('.skill-panel-title');

//                   skillPanelTitleEl.animate([
//                     { transform: "translateY(0%)" }
//                   ], {
//                     duration: 500,
//                     easing: "ease-in",
//                     fill: "forwards"
//                   });

//                   const skillPanelTextEl = skillPanel.querySelector('.skill-panel-text');

//                   skillPanelTextEl.animate([
//                     { transform: "translateY(0%)" },
//                   ], {
//                     duration: 500,
//                     easing: "ease-in",
//                     fill: "forwards",
//                     delay: 500
//                   });

//                 }
//               })
//             }

//             transitionFlag = false;
            
//           })    
//         }
    
//       }, seconds);
//       seconds += 100; 
//     }  
//   })
// })

// skillPanelCloseBtn.addEventListener('click', () => {
//   currentSkill = undefined; 

//   const skillPanelActiveEl = document.querySelector('.skill-panel.active');
  
  
  
//   skillPanelActiveEl.classList.remove('active');
  
//   skillPanelWrapperEl.classList.remove('show');
//   const skillHiddenEls = document.querySelectorAll('.skill.hidden');

//   skillHiddenEls.forEach(skillEl => {
//     skillEl.classList.remove('hidden', 'colored');
//   });

// });


// PROJECTS SECTION
const projectEls = document.querySelectorAll('.project');

let projectsObserver = new IntersectionObserver((entries => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) {
      entry.target.classList.add('show');
    } 
  })
}), {
  threshold: 0.3
});

projectEls.forEach(projectEl => {
    projectsObserver.observe(projectEl);
});



// HERO ANIMATIONS

window.addEventListener('load', () => {
  setTimeout(() => {
    let firstNameLetterEls = document.querySelectorAll('.first-name > .letter');

    firstNameLetterEls.forEach((letter, i) => {
      letter.classList.add('show');

      const cursorElFirst = document.querySelector('.typewriter:nth-child(1)');
    
      cursorElFirst.classList.add('moved');

      if(firstNameLetterEls[firstNameLetterEls.length - 1]) {
        firstNameLetterEls[i].addEventListener('animationend', () => {
          setTimeout(() => {
            cursorElFirst.classList.add('done');

            const cursorElLast = document.querySelector('.typewriter:nth-child(2)');

            cursorElLast.classList.add('moved');
  
            let lastNameLetterEls = document.querySelectorAll('.last-name > .letter');
  
            lastNameLetterEls.forEach(letter => {
              letter.classList.add('show');

              if(lastNameLetterEls[lastNameLetterEls.length - 1]) {
                lastNameLetterEls[i].addEventListener('animationend', () => {
                  setTimeout(() => {
                    lastNameLetterEls[3].classList.add('text-delay');
                  }, 1400)

                  setTimeout(() => {
                    cursorElLast.classList.add('done');
                    
                    const letterPathEls = document.querySelectorAll('.role > path');

                    letterPathEls.forEach(letterPath => {
                      letterPath.classList.add('show');
                    })
                  }, 500);
                })
              }
            });
            // TRANSITION FROM FIRST TO LAST NAME
          }, 500);
         
        })
      }
    });
    
   
  }, 50);
  
  
});


// EMAIL/CONTACT FORM SEND

const contactFormEl = document.getElementById('contact-form');

const contactNameInp = document.querySelector('[name="from_name"]');
const contactEmailInp = document.querySelector('[name="from_email"]');
const contactMessageInp = document.querySelector('[name="message"]');


const submitAlertEl = document.getElementById('submit-alert');
const contactSubmitLoaderEl = document.getElementById('contact-submit-loader');
const overlayEl = document.getElementById('contact-overlay');
const spinnerEl = document.getElementById('spinner');



contactFormEl.addEventListener('submit', async (e) => {
  e.preventDefault();

  if(!validateInputs()) return;

  overlayEl.classList.add('show');
  spinnerEl.classList.add('show');

  try {   
    await emailjs.sendForm('service_cx4484g', 'template_nifwv3g', contactFormEl);
    
   
    submitAlertEl.classList.add('show');

    contactSubmitLoaderEl.classList.remove('show');

    contactNameInp.value = "";
    contactEmailInp.value = "";
    contactMessageInp.value = "";
    

    setTimeout(() => {
      console.log('Message has been sent');
      submitAlertEl.classList.remove('show');
      contactMenuEl.classList.remove('open');
      overlayEl.classList.remove('show');
      contactBtn.classList.add('show');
     
      document.body.style.overflowY = "scroll";
    }, 3000);

  } catch(error) {
    console.log(error);
    console.log('Failed to send email');
  }

  spinnerEl.classList.remove('show');

  setTimeout(() => {
    submitAlertEl.classList.remove('show');
    overlayEl.classList.remove('show');
    contactMenuEl.classList.remove('open');
    contactBtn.classList.add('show');
  }, 2000);
});

const setError = (element, message) => {
  const inputControlEl = element.parentElement.parentElement;
  const errorDisplay = inputControlEl.querySelector('.input-error');

  errorDisplay.innerText = message;
  inputControlEl.classList.add('error');
  inputControlEl.classList.remove('success');


  setTimeout(() => {
    errorDisplay.innerText = "";
    inputControlEl.classList.remove("error");
  }, 3000);
}

const setSuccess = (element) => {
  const inputControlEl = element.parentElement.parentElement;
  const errorDisplay = inputControlEl.querySelector('.input-error');

  
  errorDisplay.innerText = "";
  inputControlEl.classList.add('success');
  inputControlEl.classList.remove('error');

  console.log(inputControlEl);
}

const isValidEmail = (email) => {
  const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g; 
  return re.test(String(email).toLowerCase());

}

const validateInputs = () => {
  const contactNameVal = contactNameInp.value.trim();
  const contactEmailVal = contactEmailInp.value.trim();
  const contactMessageVal = contactMessageInp.value.trim();

  let isNameValid = false;
  let isEmailValid = false;
  let isMessageValid = false;

  if(contactNameVal === "") {
    setError(contactNameInp, "Username is requried");
  } else {
    setSuccess(contactNameInp);

    isNameValid = true;
  }

  if(contactEmailVal === "") {
    setError(contactEmailInp, "Email is required");
  } else if(!isValidEmail(contactEmailVal)) {
    setError(contactEmailInp, "Provide a valid email address");
  } else {
    setSuccess(contactEmailInp);
    
    isEmailValid = true;
  }

  if(contactMessageVal === "") {
    setError(contactMessageInp, "Message field must contain text");
  } else {
    setSuccess(contactMessageInp);

    isMessageValid = true;
  }

  if(isNameValid && isEmailValid && isMessageValid) {
    return true;
  }
}



// FOOTER 

// const footerElRect = footerEl.getBoundingClientRect();
// const footerHeight = footerElRect.height;
// const mainEl = document.getElementById('main');

// mainEl.style.paddingBottom = footerHeight + "px";

// window.addEventListener('resize', () => {
//   mainEl.style.paddingBottom = footerHeight + "px";
// })









})

