function search() {
    let movieTag = document.getElementById("searchTag");
    let movie = movieTag.value;
    console.log(movie);
    let apiKey = "3021485b";
    let url = "http://www.omdbapi.com/?apikey=" +apiKey + "&t=" + movie;

    let httpRequest = new XMLHttpRequest();
    httpRequest.open("GET", url);
    httpRequest.responseType = "json";
    httpRequest.send(); 

    httpRequest.onload = function() {
        console.log(httpRequest.response);
        let posterTag = document.getElementById("poster");
        let titleTag = document.getElementById("title");
        let plotTag = document.getElementById("plot");
        let writerTag = document.getElementById("writer");
        

        posterTag.src = httpRequest.response.Poster;
        titleTag.innerHTML = httpRequest.response.Title;
        plotTag.innerHTML = httpRequest.response.Plot;
        writerTag.innerHTML = httpRequest.response.Writer;
    }

}   
// 🔑 Trigger search when pressing Enter
    document.getElementById("searchTag").addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            search();
        }
    });