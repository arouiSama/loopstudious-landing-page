const headerNavContainer = document.querySelector('.header-nav-container');
const primaryNavigationToggleBtn = document.querySelector('.primary-navigation-toggle-btn');
const headerNavigation = document.querySelector('.header-navigation');
const hero = document.querySelector('.hero');
const header = document.querySelector('header');
const homeIntroImg = document.querySelector('.home-intro-img');
const homeIntroTextContainer = document.querySelector('.home-intro-text-container');
const creationsCards = document.querySelectorAll('.creations-card');
const creationsSeeAllBtn = document.querySelector('.creations-see-all-btn');
const creationsCardsHidden = document.querySelectorAll('.creations-cards-hidden');
const creationCardsContainer = document.querySelector('.creation-cards-container');


// HEADER NAVIGATION TOGGLE 
primaryNavigationToggleBtn.addEventListener('click',() => {
    const visibility = headerNavigation.getAttribute('data-visible');

    if(visibility === 'false'){
        headerNavigation.setAttribute('data-visible',true);
        headerNavContainer.classList.add('nav-expanded');
        primaryNavigationToggleBtn.classList.add('nav-expanded');
        headerNavigation.classList.add('nav-expanded')
    }else if(visibility === 'true'){
        headerNavigation.setAttribute('data-visible',false);
        headerNavContainer.classList.remove('nav-expanded');
        primaryNavigationToggleBtn.classList.remove('nav-expanded');
        headerNavigation.classList.remove('nav-expanded')
    }
})

// HEADER INTERSECTION OBSERVER TOGGLE TO DARK BACKGROUND
const heroObserverOptions = {
    rootMargin : "-100px 0px 0px 0px"
}

const heroObserver = new IntersectionObserver((entries,heroObserver) => {
    entries.forEach((entry) => {
        // console.log(entry.isIntersecting)
        if(!entry.isIntersecting){
            header.classList.add('nav-scrolled');
        }else{
            header.classList.remove('nav-scrolled');
        }
    })
},heroObserverOptions);

heroObserver.observe(hero);

// HOME SECTION SLIDE IN AND FADE IN OBSERVER
const homeSectionObserverOptions = {
    threshold:0.5,
    rootMargin:"0px 0px -30% 0px"
};

const homeSectionObserver = new IntersectionObserver((entries,homeSectionObserver) => {

    entries.forEach((entry)=>{
        if(!entry.isIntersecting){
            return;
        }else{
            entry.target.classList.add('appear');
            homeSectionObserver.unobserve(entry.target)
        }
    })

},homeSectionObserverOptions);

homeSectionObserver.observe(homeIntroImg);
homeSectionObserver.observe(homeIntroTextContainer);

// OVERLAY ON CREATIONS CARDS ON HOVER
creationCardsContainer.addEventListener('mouseover' ,(e) => {
    const card = e.target.closest('.creations-card');
    if(!card){
        return;
    }

    card.querySelector('.creations-card-overlay')?.classList.add('overlay-appear');
    card.querySelector('.creations-card-text')?.classList.add('overlay-appear')
})

creationCardsContainer.addEventListener('mouseout' ,(e) => {
    const card = e.target.closest('.creations-card');
    if(!card){
        return;
    }

    card.querySelector('.creations-card-overlay')?.classList.remove('overlay-appear');
    card.querySelector('.creations-card-text')?.classList.remove('overlay-appear')
})



// SHOW HIDDEN CREATION CARDS
creationsSeeAllBtn.addEventListener('click' ,(e) => {

    const creationsCardsHidden = document.querySelectorAll('.collapse'); // query all cards on each button click to account for new cards that are dynamically added.

    creationsCardsHidden.forEach((hiddenCard) => {
        hiddenCard.classList.toggle('creations-cards-hidden');

        if(!hiddenCard.classList.contains('creations-cards-hidden')){
            e.target.textContent = 'See Less'
        }else{
            e.target.textContent = 'See All'
        }
    })
});



// ADDING THE CREATION CARDS FROM A JSON FILE (NOTE: This is meant to mimic an API call...)
const getData = async () =>{
    const response = await fetch('data.json');
    const data = await response.json();
    return data;
}


function makeCard(cardInfoList){
    cardInfoList.forEach((card) => {

        const a = document.createElement('a');
        a.href = card.cardLink;
        a.classList.add('creations-card');
        if(card.isCardHidden){
            a.classList.add('creations-cards-hidden', 'collapse');
        };

        const picture = document.createElement('picture');
        picture.classList.add('creations-card-img');

        const source = document.createElement('source');
        source.setAttribute('media' ,'(min-width:720px)');
        source.srcset = card.cardDesktopImage;
        source.alt = card.cardImageAltText;

        const img = document.createElement('img');
        img.src = card.cardMobileImage;
        img.alt = card.cardImageAltText;

        picture.appendChild(source);
        picture.appendChild(img);

        const divTextGradient = document.createElement('div');
        divTextGradient.classList.add('creations-card-text-gradient');

        const divOverlay = document.createElement('div');
        divOverlay.classList.add('creations-card-overlay');

        const h3 = document.createElement('h3');
        h3.classList.add("creations-card-text" ,"title");
        h3.textContent = card.cardTitle;

        a.appendChild(picture);
        a.appendChild(divTextGradient);
        a.appendChild(divOverlay);
        a.appendChild(h3)

        // console.log(a)
        creationCardsContainer.appendChild(a)
    })
}

getData().then((dataList) => {
    makeCard(dataList);
});

// const creationsCardsHidden = document.querySelectorAll('.creations-cards-hidden');
// console.log(creationsCardsHidden)