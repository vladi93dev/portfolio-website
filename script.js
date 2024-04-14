console.log('script.js is running');

// SIDENAV
const togglerEl = document.getElementById("toggler");

// SIDENAV
const sidenavOverlayEl = document.getElementById('sidenav-overlay');
const sidenavEl = document.getElementById('sidenav');

togglerEl.addEventListener('click', (e) => {
  togglerEl.classList.toggle('open');
  sidenavOverlayEl.classList.toggle('open');
  sidenavEl.classList.toggle('open');
  // document.body.style.overflow = "hidden";
})

// SKILLS ANIMATION
const skillTransitionEls = document.querySelectorAll('.skill-transition-wrapper');

let observer = new IntersectionObserver((entries => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) {
      entry.target.querySelector('.skill').classList.add('show');
    } 
  })
}), {
  threshold: 0.8
});

skillTransitionEls.forEach(skillTransitEl => {
  observer.observe(skillTransitEl);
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
})

window.addEventListener('scroll', () => {
  let scrolledTo = window.scrollY + window.innerHeight;
  let threshold = 150;
  let isReachedBottom = document.body.scrollHeight - threshold <= scrolledTo;



  if(isReachedBottom) {
   footerEl.classList.add('open');
  } else {
    footerEl.classList.remove('open');
  } 
})


// SKILLS SECTION
const skillSectionEl = document.getElementById("skills");
const skillSectionEls = document.querySelectorAll('.skill');
const skillPanelEls = document.querySelectorAll('.skill-panel');
const skillPanelWrapperEl = document.querySelector('.skill-panel-wrapper');
const skillPanelCloseBtn = document.getElementById('skill-panel-close');

let transitionFlag = false;

let currentSkill;

let skillObserver = new IntersectionObserver((entries => {
  entries.forEach((entry) => {
    if(entry.isIntersecting) {
      entry.target.querySelectorAll('.skill').forEach(skill => {
        skill.classList.add('moved');
      })
    } 
  })
}), {
  threshold: 0.8,
  // rootMargin: "10px"
});

skillObserver.observe(skillSectionEl);

skillSectionEls.forEach(skillEl => {
  skillEl.addEventListener('click', (e) => {
    transitionFlag = true;

    const activeSkillEl = document.querySelector('.skill.active');

    if(activeSkillEl) {
      activeSkillEl.classList.remove('active');
    }
    
    
    e.target.closest('.skill').classList.add('active');
    
    currentSkill = e.target.closest('.skill').id;
  
    let seconds = 0;

    for(let i = 0; i < skillSectionEls.length; i++) {
      setTimeout(() => {
        if(i < skillSectionEls.length - 1) {
          skillSectionEls[i].classList.add('colored');
        } else {
          skillSectionEls[i].classList.add('colored');

          skillSectionEls[i].addEventListener('transitionend', () => {
            if(transitionFlag){
              skillSectionEls.forEach((skill) => {
                skill.classList.add('hidden');
                skillPanelWrapperEl.classList.add('show');

                
              });


              skillPanelEls.forEach(skillPanel => {
                if(skillPanel.dataset.panel === currentSkill) {
                  skillPanel.classList.add('active');

                  const svgPathEl = skillPanel.querySelector('svg > path');

                  svgPathEl.animate([
                    { strokeDashoffset: 0 }
                  ], {
                    duration: 2000,
                    easing: "ease-in",
                    fill: "forwards",
                    delay: 50
                  });

                  svgPathEl.animate([
                    { fill: "#FFFFFF" }
                  ], {
                    duration: 1500,
                    easing: "ease-in",
                    fill: "forwards",
                    delay: 1000
                  })


                  const skillPanelTitleEl = skillPanel.querySelector('.skill-panel-title');

                  skillPanelTitleEl.animate([
                    { transform: "translateY(0%)" }
                  ], {
                    duration: 500,
                    easing: "ease-in",
                    fill: "forwards"
                  });

                  const skillPanelTextEl = skillPanel.querySelector('.skill-panel-text');

                  skillPanelTextEl.animate([
                    { transform: "translateY(0%)" },
                  ], {
                    duration: 500,
                    easing: "ease-in",
                    fill: "forwards",
                    delay: 500
                  });

                }
              })
            }

            transitionFlag = false;
            
          })    
        }
    
      }, seconds);
      seconds += 100; 
    }  
  })
})

skillPanelCloseBtn.addEventListener('click', () => {
  currentSkill = undefined; 

  const skillPanelActiveEl = document.querySelector('.skill-panel.active');
  
  
  
  skillPanelActiveEl.classList.remove('active');
  
  skillPanelWrapperEl.classList.remove('show');
  const skillHiddenEls = document.querySelectorAll('.skill.hidden');

  skillHiddenEls.forEach(skillEl => {
    skillEl.classList.remove('hidden', 'colored');
  });

});