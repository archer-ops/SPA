const form = document.getElementById("searchForm");

const input = document.getElementById("wordInput")

const result = document.getElementById("result")

const savedWords = document.getElementById("savedWords");

const theme = document.getElementById("theme")
 
let words = JSON.parse(localStorage.getItem("words")) || [];

displaySavedWords();

form.addEventListener("submit",function(event){
    event.preventDefault();
    searchWord();
})
 
async function searchWord(){
    const word = input.value.trim();
    if(word ===""){
        return;

    }
    try{

const response = await fetch(

`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`

);

if(!response.ok){

throw new Error("Word not found");

}

const data = await response.json();

const info = data[0];

const meaning = info.meanings[0];

const definition = meaning.definitions[0];

let synonyms = meaning.synonyms;

if(synonyms.length===0){

synonyms=["No synonyms available"];

}

result.innerHTML=`

<h2>${info.word}</h2>

<p><strong>Phonetic:</strong> ${info.phonetic || "Not available"}</p>

<p><strong>Part of Speech:</strong> ${meaning.partOfSpeech}</p>

<p><strong>Definition:</strong> ${definition.definition}</p>

<p><strong>Example:</strong> ${definition.example || "No example available"}</p>

<p><strong>Synonyms:</strong> ${synonyms.slice(0,5).join(", ")}</p>

<p>

<a href="${info.sourceUrls[0]}" target="_blank">

Read More

</a>

</p>

<button onclick="saveWord('${info.word}')">

Save Word

</button>

`;

}catch(error){

result.innerHTML=`

<h2>Word Not Found</h2>

<p>Please check the spelling and try again.</p>

`;

}

}

function saveWord(word){

if(!words.includes(word)){

words.push(word);

localStorage.setItem("words",JSON.stringify(words));

displaySavedWords();

}

}

function displaySavedWords(){

savedWords.innerHTML="";

for(let i=0;i<words.length;i++){

savedWords.innerHTML+=`

<li>

${words[i]}

<button onclick="deleteWord(${i})">

Delete

</button>

</li>

`;

}

}

function deleteWord(index){

words.slice(index,1);

localStorage.setItem("words",JSON.stringify(words));

displaySavedWords();



};

