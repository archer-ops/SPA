# Dictionary Word Finder

## Project Title

Dictionary Word Finder

## Description

The Dictionary Word Finder is a web application developed using HTML, CSS, and JavaScript. It allows users to search for English words and view their meanings, pronunciation, part of speech, example sentences, synonyms, and source information. The application uses the Free Dictionary API to retrieve word information without reloading the page.

## Objectives

The main objective of this project was to build a Single Page Application (SPA) that demonstrates how JavaScript can interact with an external API to display information dynamically.

## Features

* Search for any English word.
* Display the pronunciation of the word.
* Show the part of speech.
* Display the word definition.
* Show an example sentence if available.
* Display synonyms.
* Provide a link to the source of the definition.
* Save favourite words.
* Delete saved words.
* Switch between Light Mode and Dark Mode.
* Display an error message if the word is not found.

## Technologies Used

* HTML5
* CSS3
* JavaScript
* Free Dictionary API
* Local Storage

## Project Structure

```text
Dictionary-App/
│── index.html
│── style.css
│── script.js
│── README.md
│── images/
│     ├── background.jpg
│     └── logo.png
```

## How to Run the Project

1. Download or clone the project from GitHub.
2. Open the project folder in Visual Studio Code.
3. Make sure all files are in the correct folders.
4. Open the `index.html` file in your web browser.
5. Type an English word into the search box.
6. Click the **Search** button to view the results.

## How the Application Works

1. The user enters a word into the search box.
2. JavaScript sends a request to the Free Dictionary API.
3. The API returns information about the word.
4. The application displays the pronunciation, definition, part of speech, example, synonyms, and source link.
5. Users can save words they want to remember.
6. Saved words are stored using Local Storage so they remain available after refreshing the page.
7. Users can switch between Light Mode and Dark Mode for a better reading experience.

## Challenges Faced

While developing this project, I learned how to:

* Use the Fetch API to retrieve data from an external source.
* Work with JSON data.
* Manipulate HTML elements using JavaScript.
* Handle errors when a word cannot be found.
* Store and retrieve data using Local Storage.
* Create a responsive webpage using CSS.

## Future Improvements

In the future, I would like to add:

* Pronunciation audio.
* Search history.
* Recently searched words.
* Multiple language support.
* More theme colours.
* A button to clear all saved words.

## Testing

The application was tested by:

* Searching for valid English words.
* Searching for invalid words.
* Saving favourite words.
* Deleting saved words.
* Switching between Light Mode and Dark Mode.
* Viewing the website on different screen sizes.

## Author

**Yvonne Andanje**

Software Engineering Student

## Acknowledgements

This project uses the **Free Dictionary API** to retrieve English word definitions and related information.

## License

This project was created for educational purposes as part of a Software Engineering assignment.

