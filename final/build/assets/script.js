const moreLikeThisBtn = document.querySelector('.add-to-collection');
const moreLikeThisBtn2 = document.querySelector('.add-to-collection-2');
const moreLikeThisBtn3 = document.querySelector('.add-to-collection-3');

const realMoreLikeThisBtn = document.querySelector('.more-like-this');
const realMoreLikeThisBtn2 = document.querySelector('.more-like-this-2');
const realMoreLikeThisBtn3 = document.querySelector('.more-like-this-3');

const popup = document.querySelector('.popup');
const popupRate = document.querySelector('.popup-ratings');
const lightbox = document.querySelector('.lightbox');

const xBtn = document.querySelector('.exit-button');
const xBtn2 = document.querySelector('.exit-button-2');

const ratings = document.querySelector('.ratings-reviews');

const recurse1 = document.querySelector('.devpalmer');
const recurse2 = document.querySelector('.blankimg');
const recurse3 = document.querySelector('.shootergame');

const gameTitleText = document.querySelector('.game-title-text');

const stars = document.querySelector('#container-for-stars');
console.log(stars);


moreLikeThisBtn.addEventListener('mouseup', function (event) {
    popup.classList.add('show');
    lightbox.classList.add('show');
    gameTitleText.textContent = ('Add "re:curse" to collection');
});
moreLikeThisBtn2.addEventListener('mouseup', function (event) {
    popup.classList.add('show');
    lightbox.classList.add('show');
    gameTitleText.textContent = ('Add "re:Curse" to collection');
});
moreLikeThisBtn3.addEventListener('mouseup', function (event) {
    gameTitleText.textContent = ('Add "Re CURSE" to collection');
    popup.classList.add('show');
    lightbox.classList.add('show');
});


ratings.addEventListener('mouseup', function (event) {
    starClicked = false;
    popupRate.classList.add('show');
    lightbox.classList.add('show');
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
            star1.classList.remove('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');   
});

xBtn.addEventListener('mouseup', function (event) {
    popup.classList.remove('show');
    lightbox.classList.remove('show');
});

xBtn2.addEventListener('mouseup', function (event) {
    popupRate.classList.remove('show');
    lightbox.classList.remove('show');
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
            star1.classList.remove('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');   
});


realMoreLikeThisBtn.addEventListener ('mouseup', function (event) {
    window.open("https://itch.io/games-like/2024870/re-curse"); 
});

realMoreLikeThisBtn2.addEventListener ('mouseup', function (event) {
    window.open("https://itch.io/games-like/4190767/recurse"); 
});

realMoreLikeThisBtn3.addEventListener ('mouseup', function (event) {
    window.open("https://itch.io/games-like/3773252/recurse"); 
});

recurse1.addEventListener ('mouseup', function (event) {
    window.open("https://devpalmer.itch.io/re-curse"); 
});

recurse2.addEventListener ('mouseup', function (event) {
    window.open("https://arkye7.itch.io/recurse"); 
});

recurse3.addEventListener ('mouseup', function (event) {
    window.open("https://dakkhuza.itch.io/recurse"); 
});


// stars
let starClicked = false;
const ratingStars = document.querySelectorAll('.star');
let starId = '';

const star1 = document.querySelector('#s1');
const star2 = document.querySelector('#s2');
const star3 = document.querySelector('#s3');
const star4 = document.querySelector('#s4');
const star5 = document.querySelector('#s5');

ratingStars.forEach(function (ratingStar) {
    ratingStar.addEventListener('click', function (event) {
    starId = ratingStar.id;
    starClicked = true;
    star1.classList.add('red');
    getNumber(starId);
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
        if (starId === 's1') {
            star1.classList.add('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');         
        } else if (starId === 's2') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');       
        } else if (starId === 's3') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');  
        } else if (starId === 's4') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.remove('red');  
        } else if (starId === 's5') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.add('red');  
        } else {
        }

    return starId;
    });
});


stars.addEventListener('mouseleave', function (event) {
    if (starId !== '') {
        if (starId === 's1') {
            star1.classList.add('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');         
        } else if (starId === 's2') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');       
        } else if (starId === 's3') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');  
        } else if (starId === 's4') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.remove('red');  
        } else if (starId === 's5') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.add('red');  
        } else {
        }   
    } else {
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');          
        }
    }
)


let rating = 1;

function getNumber(starId) {
    if (starId === 's1') {
        rating = 1;
    } else if (starId === 's2') {
        rating = 2;
    } else if (starId === 's3') {
        rating = 3;
    } else if (starId === 's4') {
        rating = 4;
    } else if (starId === 's5') {
        rating = 5;
    }
}

ratingStars.forEach(function (ratingStar) {
    ratingStar.addEventListener('mouseover', function (event) {
    const hoveredStarId = ratingStar.id;
    leftRightHover(hoveredStarId);
    });
});

function leftRightHover(hoveredStarId) {
    if (starClicked == false) {
        if (hoveredStarId === 's1') {
            star1.classList.add('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');         
        } else if (hoveredStarId === 's2') {
            star1.classList.add('darkgrey');
            star2.classList.add('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');       
        } else if (hoveredStarId === 's3') {
            star1.classList.add('darkgrey');
            star2.classList.add('darkgrey');
            star3.classList.add('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
        } else if (hoveredStarId === 's4') {
            star1.classList.add('darkgrey');
            star2.classList.add('darkgrey');
            star3.classList.add('darkgrey');   
            star4.classList.add('darkgrey');   
            star5.classList.remove('darkgrey');  
        } else if (hoveredStarId === 's5') {
            star1.classList.add('darkgrey');
            star2.classList.add('darkgrey');
            star3.classList.add('darkgrey');   
            star4.classList.add('darkgrey');   
            star5.classList.add('darkgrey');  
        } else {
        }
        star1.addEventListener('mouseout', function (event) {
            star1.classList.remove('darkgrey'); 
        })
    } else {
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
        if (hoveredStarId === 's1') {
            star1.classList.add('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');         
        } else if (hoveredStarId === 's2') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');       
        } else if (hoveredStarId === 's3') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');  
        } else if (hoveredStarId === 's4') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.remove('red');  
        } else if (hoveredStarId === 's5') {
            star1.classList.add('red');
            star2.classList.add('red');
            star3.classList.add('red');   
            star4.classList.add('red');   
            star5.classList.add('red');  
        } else {
        }
    }
}

const numberOfRatings = document.querySelector('.number-of-ratings');
const ratingBtn = document.querySelector('.rating-submit-button');
const ratingsNumbers = document.querySelector('.ratings-numbers');
ratingBtn.addEventListener('click', function (event) {
    if (starClicked == true) {
        let ratingTotal = 4.82;
        ratingTotal = Number(ratingTotal) + Number(rating)/153;
        ratingTotal = Number(ratingTotal).toFixed(2);
        ratingsNumbers.textContent = (ratingTotal + ' average rating from 153 total ratings');
        numberOfRatings.textContent = ('(153)');

    popupRate.classList.remove('show');
    lightbox.classList.remove('show');
            star1.classList.remove('darkgrey');
            star2.classList.remove('darkgrey');
            star3.classList.remove('darkgrey');   
            star4.classList.remove('darkgrey');   
            star5.classList.remove('darkgrey');  
            star1.classList.remove('red');
            star2.classList.remove('red');
            star3.classList.remove('red');   
            star4.classList.remove('red');   
            star5.classList.remove('red');   
    } else {
        
    }


});