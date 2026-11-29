

//axios

const api = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    timeout: 8000,
    headers: {
        Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjZDk2YTI2OWJkYjllYmU2MjA4YzhiMTZlZDI0MmI2MCIsIm5iZiI6MTc5NTU3Njg5MS4zMDcwMDAyLCJzdWIiOiI2YjA2NTQzYmVjYjRiN2RhNjBkYjA4NDIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.NigLenS-OKTAICoWTjmSRmcXZF37ZnkdHyCzThj_ZEk",
        accept: "application/json"
    }
})


//obtener data
async function movieData(){
    const page = Math.floor(Math.random() * 25) + 1;
    
    const {data}= await api.get("/discover/movie", {
        params:{
            language: "es-MX",
            sort_by: "popularity.desc",
            include_adult: false,
            page: page
        }

    });
    
    const movie = data.results[Math.floor(Math.random() * data.results.length)];
    const {data:DataMovie} = await api.get("/movie/" + movie.id,{
        params:{
            language: "es-MX",
            append_to_response: "credits,keywords"
        }

    });

   
    const MovieNameSucio = DataMovie.title;
    const MovieName =compactadorTexto(MovieNameSucio);

    const MovieNameOriginalSucio = DataMovie.original_title;
    const MovieNameOriginal = compactadorTexto(MovieNameOriginalSucio);

    const MovieDate = DataMovie.release_date.slice(0,4);
    const MovieGenres = DataMovie.genres[0].name;
    const MovieInfoDirector = DataMovie.credits.crew.find((p) => p.job === "Director");
    const MovieDirector = MovieInfoDirector.name;
    const MovieInfoActor = DataMovie.credits.cast[0].name;
    const MovieNameClue = MovieNameSucio.slice(0, 3) + MovieNameSucio.slice(3).replace(/[^\s]/g, "*");
    const MoviePoster = "https://image.tmdb.org/t/p/w780" + DataMovie.poster_path; 
    

    const arrayMovieInfo = [MovieName, MovieDate,MovieGenres, MovieDirector, MovieInfoActor,MovieNameClue,MoviePoster,MovieNameOriginal];
     console.log(MovieName);
     console.log(MovieNameOriginal);
     console.log(MovieNameClue);
    return arrayMovieInfo
}


function compactadorTexto(text){
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/\p{M}/gu, "")
        .replace(/[\s\p{P}\p{S}]+/gu, "");
}



//cambiar pelicula
let movieInProces = [];
changeMovie();



async function changeMovie(){

    try{
        movieInProces = await movieData();
        setTimeout(()=>{
            document.querySelector(".game__img-poster").src = movieInProces[6];
        },450);
    }catch(error){
        console.error("No se pudo cargar la película:", error);
    }
    
    
}




//BUTTONS CLUES
const buttonClueOne = document.getElementById('btn-clue-one');
buttonClueOne.addEventListener("click", ()=>{
    if(movieInProces.length > 0){
        buttonClueOne.textContent = 'Fecha de Estreno:   ' +movieInProces[1];
        buttonClueOne.disabled = true;
        buttonClueOne.classList.add("btn-clues--disable");
        points -= 100;
        guessPoints();

        const btnPoints = document.querySelector('.btn-points-star');
        btnPoints.classList.add('btn-points-star--damage');
        setTimeout(()=>{
            btnPoints.classList.remove('btn-points-star--damage');
        },700)
    }
})


const buttonClueTwo = document.getElementById('btn-clue-two');
buttonClueTwo.addEventListener("click", ()=>{
    if(movieInProces.length > 0){
        buttonClueTwo.textContent = 'Genero:   ' +movieInProces[2];
        buttonClueTwo.disabled = true;
        buttonClueTwo.classList.add("btn-clues--disable");
        points -= 100;
        guessPoints();

        const btnPoints = document.querySelector('.btn-points-star');
        btnPoints.classList.add('btn-points-star--damage');
        setTimeout(()=>{
            btnPoints.classList.remove('btn-points-star--damage');
        },700)
        
    }
})


const buttonClueThree = document.getElementById('btn-clue-three');
buttonClueThree.addEventListener("click", ()=>{
    if(movieInProces.length > 0){
        buttonClueThree.textContent = 'Director:   ' +movieInProces[3];
        buttonClueThree.disabled = true;
        buttonClueThree.classList.add("btn-clues--disable");
        points -= 200;
        guessPoints();

        const btnPoints = document.querySelector('.btn-points-star');
        btnPoints.classList.add('btn-points-star--damage');
        setTimeout(()=>{
            btnPoints.classList.remove('btn-points-star--damage');
        },700)
    }
})

const buttonClueFour = document.getElementById('btn-clue-four');
buttonClueFour.addEventListener("click", ()=>{
    if(movieInProces.length > 0){
        console.log(movieInProces[0]);
        buttonClueFour.textContent = 'Actor:   ' +movieInProces[4];
        buttonClueFour.disabled = true;
        buttonClueFour.classList.add("btn-clues--disable");
        points -= 200;
        guessPoints();

        const btnPoints = document.querySelector('.btn-points-star');
        btnPoints.classList.add('btn-points-star--damage');
        setTimeout(()=>{
            btnPoints.classList.remove('btn-points-star--damage');
        },700)
    }
})

const buttonClueFive = document.getElementById('btn-clue-five');
buttonClueFive.addEventListener("click", ()=>{
    if(movieInProces.length > 0){
        buttonClueFive.textContent = 'Titulo:   ' +movieInProces[5];
        buttonClueFive.disabled = true;
        buttonClueFive.classList.add("btn-clues--disable");
        points -= 300;
        guessPoints();

        const btnPoints = document.querySelector('.btn-points-star');
        btnPoints.classList.add('btn-points-star--damage');
        setTimeout(()=>{
            btnPoints.classList.remove('btn-points-star--damage');
        },700)
    }
})

///Resetear buttonclues

function updateClues(){
    buttonClueOne.textContent = "Pista 1   -100pt";
    buttonClueOne.disabled = false;
    buttonClueOne.classList.remove("btn-clues--disable");

    buttonClueTwo.textContent = "Pista 2   -100pt";
    buttonClueTwo.disabled = false;
    buttonClueTwo.classList.remove("btn-clues--disable");

    buttonClueThree.textContent = "Pista 3   -200pt";
    buttonClueThree.disabled = false;
    buttonClueThree.classList.remove("btn-clues--disable");

    buttonClueFour.textContent = "Pista 4   -200pt";
    buttonClueFour.disabled = false;
    buttonClueFour.classList.remove("btn-clues--disable");

    buttonClueFive.textContent = "Pista 5   -300pt";
    buttonClueFive.disabled = false;
    buttonClueFive.classList.remove("btn-clues--disable");
}




//Adivinar boton


const inputGuess = document.getElementById('guess-input');
const formGuess = document.querySelector('.game__input');

formGuess.addEventListener("submit", (event)=>{
    event.preventDefault();

    const userResponse = compactadorTexto(inputGuess.value);
    
    if(userResponse == movieInProces[0] || userResponse == movieInProces[7]){
        changeMovie();
        updateClues();

        globalpoints += points;
        pointstats();
        
        points = 1000;
        guessPoints();

        aumentadorRacha ()


    }else{
        liferest();
        life = life + 1;
        resetRacha ()

        if (life >=3){
            gameOver();
        }
    };


    formGuess.reset();
});



//vidas

let life = 0;
function liferest (){
    if (life == 1){
        buttonSkip.disabled = true;
        buttonSkip.classList.add('btn-input--disable');
    }


    const buttonLife = document.querySelector('.btn-points-life');
    const corazon = buttonLife.children[life];
    corazon.src = "assest/icons/corazon-gris.png";


    buttonLife.classList.add('btn-points-life--damage');
    setTimeout(()=>{
        buttonLife.classList.remove('btn-points-life--damage');
    },800);

    const errorImg = document.getElementById('error-img');
    errorImg.classList.add('game__img-poster-eleccion--enable');
    setTimeout(()=>{
        errorImg.classList.remove('game__img-poster-eleccion--enable');
    },800);

    
}

function lifereset(){
    const buttonLife = document.querySelector('.btn-points-life');
    const corazon1 = buttonLife.children[0];
    const corazon2 = buttonLife.children[1];
    const corazon3 = buttonLife.children[2];

    corazon1.src = "assest/icons/corazon-rojo.png";
    corazon2.src = "assest/icons/corazon-rojo.png";
    corazon3.src = "assest/icons/corazon-rojo.png";
    life = 0

    buttonSkip.disabled = false;
    buttonSkip.classList.remove('btn-input--disable');
    
}


//puntos por adivinar
let points = 1000;
function guessPoints (){
    const buttonpoints = document.querySelector('.btn-points-star');
    buttonpoints.textContent = points + "pts";

}


//puntos generales
let globalpoints = 0;
function pointstats(){
    const  buttonpoints = document.getElementById('points1');
    const buttonpoints2 = document.getElementById('points2');
    buttonpoints2.textContent = globalpoints;
    buttonpoints.textContent = globalpoints;

    const contenedorParAnimacion = document.querySelector('.btn-score-one');
    contenedorParAnimacion.classList.add('btn-score-one--enable');

    setTimeout(() => {
        contenedorParAnimacion.classList.remove('btn-score-one--enable');
    }, 500);

    const aciertoImg = document.getElementById('acierto-img');
    aciertoImg.classList.add('game__img-poster-eleccion--enable');
    setTimeout(()=>{
        aciertoImg.classList.remove('game__img-poster-eleccion--enable');
    },800);

}

function resetpointstats(){

    globalpoints = 0;
    racha = 0;
    const  buttonpoints = document.getElementById('points1');
    const buttonpoints2 = document.getElementById('points2');
    const  rachabutton = document.getElementById('racha');
    rachabutton.textContent = racha;
    buttonpoints2.textContent = globalpoints;
    buttonpoints.textContent = globalpoints;
}




//racha
let racha = 0;
let mejorRacha = 0;
function aumentadorRacha (){
    racha += 1;
    const  rachabutton = document.getElementById('racha');
    rachabutton.textContent = racha;
}

function resetRacha (){
    if (racha > mejorRacha){
        mejorRacha = racha;
    }
    racha = 0;
    const  rachabutton = document.getElementById('racha');
    rachabutton.textContent = racha;
}


// SKIP
const buttonSkip = document.getElementById('button-skip');

buttonSkip.addEventListener("click",()=>{

    buttonSkip.disabled = true;
    setTimeout(()=>{
        if(life < 2){
            buttonSkip.disabled = false;
        }
    },1000);

    changeMovie();
    updateClues();

    points= 1000;
    guessPoints();
    liferest()
    life += 1;

    
});
//Game over 



function gameOver (){
    
    const modalGameOver = document.getElementById('modal-game-over');

    const finalPoints = document.getElementById('final-points');
    const finalRacha = document.getElementById('final-racha');
    const ranking = document.getElementById('ranking');

    let rankingCalculador = 0;
    switch (true) {
        case globalpoints > 30000:
            rankingCalculador = Math.floor(Math.random() * 23) + 3; 
            break;

        case globalpoints > 10000:
            rankingCalculador = Math.floor(Math.random() * 101) + 100; 
            break;

        case globalpoints > 1000:
            rankingCalculador = Math.floor(Math.random() * 101) + 400; 
            break;

        case globalpoints > 100:
            rankingCalculador = Math.floor(Math.random() * 200) + 700; 
            break;

        case globalpoints >= 1:
            rankingCalculador = Math.floor(Math.random() * 200) + 900; 
            break;
        
        case globalpoints === 0:
            rankingCalculador = 2999;
            break;
    }
    ranking.textContent = "#" + rankingCalculador;
    finalPoints.textContent = globalpoints;
    finalRacha.textContent = mejorRacha;
    
    modalGameOver.showModal();
    
}


//volver a jugar


const ButtonTryAgain = document.querySelector('.modal__try-again');
    
    ButtonTryAgain.addEventListener("click", ()=>{
        tryAgain();
    });

function tryAgain(){
    document.getElementById('modal-game-over').close();
    changeMovie();
    updateClues();
    lifereset();
    resetpointstats();

    points = 1000;
    mejorRacha = 0
    guessPoints();

 
}



//como se juega





const openModalHowToPlay = document.getElementById('open-How-to-play');
const colsModalHowToPlay = document.getElementById('close-modal');


openModalHowToPlay.addEventListener("click",(event)=>{
    event.preventDefault()
    document.getElementById("modal-how-to-play").showModal();
});

colsModalHowToPlay.addEventListener("click",()=>{
    document.getElementById("modal-how-to-play").close();
});




//ranking responsivo

const openRanking = document.querySelector('.btn-ranking-open');

openRanking.addEventListener("click",()=>{
    const ranking = document.querySelector('.ranking');
    ranking.style.left = "0px";
    
    const botonOpen = document.querySelector('.btn-ranking-open');
    botonOpen.style.display = "none";

   
});




const closeRanking = document.querySelector('.btn-ranking-close');

closeRanking.addEventListener("click", ()=>{
    const ranking = document.querySelector('.ranking');
    ranking.style.left = "-800px";

    setTimeout(()=>{
        const botonOpen = document.querySelector('.btn-ranking-open');
        botonOpen.style.display = "block";
    },300)
    

    

});
