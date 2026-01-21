const url="https://api.dictionaryapi.dev/api/v2/entries/en/";
const result=document.getElementById("result");
const sound=document.getElementById("sound");
const btnSearch=document.getElementById("search-btn");

btnSearch.addEventListener("click",()=>{
    var inputWord=document.getElementById("input-word").value;
    fetch(`${url}${inputWord}`)
    .then(response=>response.json())
    .then(data=>{
        console.log(data);
        result.innerHTML=`
        <div class="word">
            <h3>${inputWord}</h3>
            <button onclick="playSound()">
            <i class="fas fa-volume-up"></i>
            </button>
        </div>
        <div class="details">
            <p>${data[0].meanings[0].partOfSpeech}</p>
            <p>${data[0].phonetic || data[0].phonetics[1].text ||data[0].phonetics[2].text }</p>
         </div>
        <p class="word-meaning">
        ${data[0].meanings[0].definitions[0].definition}
        </p>
        <p class="word-example">
       ${data[0].meanings[0].definitions[0].example ||""}     
        </p>
        </div>
        `;    
      sound.setAttribute("src",`${data[0].phonetics[0].audio || data[0].phonetics[1].audio || data[0].phonetics[2].audio}`);
        // || "" if the example is undefined, the value will be null.
        
    })
    .catch(()=>{
        result.innerHTML=`<h2 class="error">Couldn't Find The Word! </h2>`;
    });
});
function playSound(){
    sound.play();
}