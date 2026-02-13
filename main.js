const APIURL =
    "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH = "https://image.tmdb.org/t/p/w1280";
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";
function showMovie(filmData){
	let innerHtml="";
	filmData.forEach(item=>{
		let path=IMGPATH+item.poster_path ;
		innerHtml+=`
		<div class="Movie_Box">
			<div class="poster">
				<div class="headerOfPoster">Title: ${item.title}</div>
				<img src="${path}" alt="Movie's Poster cann't found" class="imagePoster">
			</div>
			<div class="heart"><i class="fa-solid fa-heart Heart"></i></div>
			<div class="detail">
				<p class="detailsInWord">${item.overview}</p>
			</div>
		</div>`;
	});
	document.querySelector(".navigation").innerHTML=innerHtml;
}
async function getMovie(linkMovie){
	console.log("Hello");
	try{
		let movieElement = await fetch(linkMovie);
		let data = await movieElement.json();
		console.log(data);
		showMovie(data.results);
	}
	catch(error){
		alert("This type of data is not found.");
	}
}
let value = document.querySelector(".input_box");
value.addEventListener("keyup",function(event){
	if(event.target.value != ""){
		let searchMovieLink = SEARCHAPI+event.target.value;
		getMovie(searchMovieLink);
	}
	else{
		getMovie(APIURL);
	}
});
getMovie(APIURL);